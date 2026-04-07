# 📌 Dagverslag – Ontwikkeling Toegankelijke Website

## ✅ Wat heb ik gedaan?

### 1. Styling en layout (CSS)
- Website aangepast naar een desktop-achtige layout  
- Kleuren gebruikt: **geel en zwart** voor goed contrast  
- Boxen gemaakt met een *glassmorphism effect* (transparant + blur)  

### 2. Toegankelijkheidsfeatures
- Functie toegevoegd om **tekstgrootte aan te passen**  
- Twee contrast opties toegevoegd:
  - Hoog contrast  
  - Normaal contrast  

### 3. Popup functionaliteit
- JavaScript popup gefixt (`classList.toggle`)  
- Popup gemaakt als **sticky element** op de voorgrond  
- Sluitknop toegevoegd  
- Tekst ingekort en duidelijk gemaakt  

### 4. Toetsenbordnavigatie
- Onderzocht waarom Tab alleen vooruit werkt  
- Geleerd dat je terug kunt met **Shift + Tab**  

---

## 🎯 Wat heb ik geleerd?

- Belang van **contrast en leesbaarheid**  
- Werken met **JavaScript interacties**  
- Basis van **keyboard accessibility**  
- Combineren van design en usability  

---

## 📚 Bronnen

- MDN Web Docs – https://developer.mozilla.org/  
- W3C (WCAG richtlijnen) – https://www.w3.org/WAI/  
- CSS Tricks – https://css-tricks.com/


## Belangrijkste inzichten uit gebruikerstest (Roger)

**Datum: 31 maart**

Roger is slechtziend en ervaart veel moeite met het lezen van tekst op websites. Dit laat zien dat toegankelijkheid verder gaat dan alleen richtlijnen volgen.

Lezen kost veel energie, waardoor audio (voice-over) essentieel is. De website moet daarom goed werken met screenreaders en duidelijke, logische navigatie hebben.

Contrast speelt een grote rol. Donkere modus en sterke contrasten zoals geel en zwart zijn prettig, terwijl lichte achtergronden juist storend zijn.

Gebruikers moeten flexibel kunnen wisselen tussen kijken en luisteren. Daarnaast is het belangrijk dat de website volledig met toetsenbord te bedienen is.

Het maken en terugvinden van aantekeningen is lastig. Er is behoefte aan een eenvoudige manier om notities te koppelen aan content.

Niet elke oplossing werkt voor iedereen. Daarom moet de website meerdere opties bieden.



### Belangrijke punten

- Audio (voice-over) is belangrijker dan visueel lezen  

- Goede en logische navigatie is essentieel  

- Hoog contrast en dark mode zijn nodig  

- Website moet met toetsenbord te bedienen zijn  

- Wisselen tussen lezen en luisteren moet makkelijk zijn  

- Notities maken en terugvinden moet eenvoudiger  

- Meerdere opties nodig voor verschillende gebruikers

# 📌 Dagverslag – Ontwikkeling Toegankelijke Website (Dag 2)

## ✅ Wat heb ik gedaan?

### 1. Nieuwe interactievorm onderzoeken
- Gebruikerstest geanalyseerd (Roger)  
- Gezien dat toetsenbordgebruik lastig is  
- Besloten om een **alternatieve manier van besturen** te onderzoeken  

### 2. Arduino koppelen aan website
- Arduino aangesloten op mijn laptop  
- Onderzocht hoe hardware input gebruikt kan worden voor website interactie  
- Eerste setup gemaakt om signalen van Arduino te ontvangen  

### 3. Buttons koppelen aan website
- Fysieke knoppen (Arduino) gelinkt aan acties op de website  
- Onderzocht hoe input vertaald wordt naar JavaScript events  
- Begin gemaakt met besturing zonder toetsenbord  

### 4. Iteratie op basis van gebruikerstest
- Nieuwe versie gemaakt gebaseerd op:
  - Observatie: moeite met toetsenbord  
  - Aanname: fysieke knoppen zijn makkelijker  
- Gericht op **toegankelijkere interactie**  

---

## 🎯 Wat heb ik geleerd?

- Hoe je een **Arduino aansluit op je laptop**  
- Basis van communicatie tussen **hardware en website**  
- Dat toegankelijkheid ook gaat over **alternatieve inputmethodes**  
- Itereren op basis van **echte gebruikersfeedback**  

---

## 📚 Bronnen

- Arduino Official Documentation – https://www.arduino.cc/en/Guide  
- Arduino + JavaScript (Serial communicatie) – https://developer.mozilla.org/en-US/docs/Web/API/Serial  
- YouTube – Arduino verbinden met computer en knoppen gebruiken  
- Stack Overflow – vragen over Arduino en web koppeling  
