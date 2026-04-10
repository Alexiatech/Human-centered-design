
  document.addEventListener("DOMContentLoaded", () => {
    const values = document.getElementById("values");
    const connectBtn = document.getElementById("connect");
    const disconnectBtn = document.getElementById("disconnect");
    const startBtn = document.getElementById("startBtn");
    const menuItems = Array.from(document.querySelectorAll(".menu-item"));

    let currentIndex = 0;
    let moveCooldown = false;
    let lastButtonState = 1;
    let lastClickTime = 0;
    const doubleClickDelay = 400;

    let port = null;
    let reader = null;
    let keepReading = false;
    let voicesReady = false;

    function loadVoices() {
      const voices = speechSynthesis.getVoices();
      if (voices.length > 0) {
        voicesReady = true;
        console.log("Voices geladen:", voices.map(v => `${v.name} - ${v.lang}`));
      }
    }

    loadVoices();
    speechSynthesis.onvoiceschanged = loadVoices;

    function speak(text) {
      console.log("SPEAK:", text);

      if (!("speechSynthesis" in window)) return;

      if (!voicesReady) loadVoices();

      speechSynthesis.cancel();

      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = "nl-NL";
      utterance.rate = 1;
      utterance.pitch = 1;
      utterance.volume = 1;

      const voices = speechSynthesis.getVoices();
      const dutchVoice =
        voices.find(v => v.lang === "nl-NL") ||
        voices.find(v => v.lang.startsWith("nl")) ||
        null;

      if (dutchVoice) {
        utterance.voice = dutchVoice;
      }

      speechSynthesis.speak(utterance);
    }

    function setActiveItem(index, shouldSpeak = true) {
      menuItems.forEach(item => item.classList.remove("active"));
      currentIndex = (index + menuItems.length) % menuItems.length;
      menuItems[currentIndex].classList.add("active");

      if (shouldSpeak) {
        const name = menuItems[currentIndex].dataset.name;
        speak(name);
      }
    }

    function openCurrentItem() {
      const current = menuItems[currentIndex];
      const name = current.dataset.name;
      const targetId = current.dataset.target;

      current.classList.add("pressed");
      setTimeout(() => current.classList.remove("pressed"), 250);

      speak(`Je hebt ${name} geopend`);

      const target = document.getElementById(targetId);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }

    function goBackToMenu() {
      const menu = document.getElementById("menuList");
      if (menu) {
        menu.scrollIntoView({ behavior: "smooth", block: "start" });
        speak("Terug naar het hoofdmenu");
        setTimeout(() => {
          const current = menuItems[currentIndex];
          if (current) speak(current.dataset.name);
        }, 1200);
      }
    }

    function moveNext() {
      if (moveCooldown) return;
      moveCooldown = true;
      setActiveItem(currentIndex + 1, true);
      setTimeout(() => {
        moveCooldown = false;
      }, 500);
    }

    function movePrev() {
      if (moveCooldown) return;
      moveCooldown = true;
      setActiveItem(currentIndex - 1, true);
      setTimeout(() => {
        moveCooldown = false;
      }, 500);
    }

    function handleJoystickForMenu(x, y, btn) {
      const vert = y - 512;
      const horiz = x - 512;

      if (!moveCooldown) {
        if (vert > 300 || horiz > 300) {
          moveNext();
        } else if (vert < -300 || horiz < -300) {
          movePrev();
        }
      }

      if (btn === 0 && lastButtonState !== 0) {
        const now = Date.now();

        if (now - lastClickTime < doubleClickDelay) {
          goBackToMenu();
          lastClickTime = 0;
        } else {
          lastClickTime = now;

          setTimeout(() => {
            if (lastClickTime !== 0 && Date.now() - lastClickTime >= doubleClickDelay) {
              openCurrentItem();
              lastClickTime = 0;
            }
          }, doubleClickDelay);
        }
      }

      lastButtonState = btn;
    }

    window.handleJoystickForMenu = handleJoystickForMenu;

    startBtn?.addEventListener("click", () => {
      setActiveItem(0, false);
      speak("Welkom. Gebruik de joystick om door het menu te bewegen.");
      setTimeout(() => {
        if (menuItems[0]) speak(menuItems[0].dataset.name);
      }, 1800);
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight" || e.key === "ArrowDown") {
        e.preventDefault();
        moveNext();
      }

      if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
        e.preventDefault();
        movePrev();
      }

      if (e.key === "Enter") {
        e.preventDefault();
        openCurrentItem();
      }

      if (e.key === "Escape") {
        e.preventDefault();
        goBackToMenu();
      }
    });

    connectBtn.onclick = async () => {
      if (!("serial" in navigator)) {
        values.textContent = "Web Serial niet ondersteund";
        speak("Web Serial wordt niet ondersteund in deze browser");
        return;
      }

      try {
        if (port && port.readable) {
          values.textContent = "Port is al open";
          return;
        }

        port = await navigator.serial.requestPort();
        await port.open({ baudRate: 9600 });

        connectBtn.disabled = true;
        disconnectBtn.disabled = false;
        values.textContent = "Verbonden";

        speak("Joystick verbonden");
        setTimeout(() => {
          setActiveItem(0, true);
        }, 1000);

        const decoder = new TextDecoderStream();
        port.readable.pipeTo(decoder.writable);
        reader = decoder.readable.getReader();
        keepReading = true;

        let buffer = "";

        while (keepReading) {
          const { value, done } = await reader.read();
          if (done) break;

          buffer += value;
          const lines = buffer.split("\n");
          buffer = lines.pop();

          for (const line of lines) {
            const trimmed = line.trim();
            if (!trimmed) continue;

            console.log("RAW:", trimmed);

            const [x, y, btn] = trimmed.split(",").map(Number);

            console.log("PARSED:", x, y, btn);

            if (isNaN(x) || isNaN(y) || isNaN(btn)) continue;

            values.textContent = `X: ${x} | Y: ${y} | Button: ${btn === 0 ? "pressed" : "released"}`;
            handleJoystickForMenu(x, y, btn);
          }
        }
      } catch (err) {
        console.error(err);
        values.textContent = `Error: ${err.message}`;
      }
    };

    disconnectBtn.onclick = async () => {
      keepReading = false;

      if (reader) {
        try {
          await reader.cancel();
        } catch (e) {}
        reader.releaseLock();
        reader = null;
      }

      if (port) {
        try {
          await port.close();
        } catch (e) {}
        port = null;
      }

      connectBtn.disabled = false;
      disconnectBtn.disabled = true;
      values.textContent = "Disconnected";
      speak("Joystick losgekoppeld");
    };

    setActiveItem(0, false);
  });


  function setContrast(mode) {
    document.body.classList.remove("contrast-high", "contrast-soft");
  
    if (mode === "high") {
      document.body.classList.add("contrast-high");
    } else if (mode === "soft") {
      document.body.classList.add("contrast-soft");
    }
  }
  
  function setFontSize(size) {
    document.body.setAttribute("data-fontsize", size);
  }

  window.setContrast = setContrast;
window.setFontSize = setFontSize;