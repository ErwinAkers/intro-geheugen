# Intro Geheugen

Een muziek-introquiz voor 2 tot 8 spelers met hits uit 1960 t/m 2010.

- Je hoort de eerste **3 seconden** van een nummer (3 punten). Daarna kun je twee keer **5 seconden verlengen**: tot 8 seconden (2 punten) en tot 13 seconden (1 punt).
- **Jaartal raden** (aan of uit): zodra het nummer geraden is, mag iedereen het jaar raden. Precies goed is +1, en hooguit twee jaar ernaast is +½. Op één apparaat noemt iedereen hardop een jaar en vult de spelleider het in, en met telefoons typt ieder het zelf in.
- **Buzzer**: wie het eerst buzzt, mag antwoorden, en de spelleider beoordeelt het antwoord. Titel én artiest goed levert alle punten op. Heeft iemand alleen de titel of alleen de artiest, dan krijgt die de helft en mogen de anderen buzzen voor het ontbrekende deel en de andere helft.
- **Meerkeuze**: kiezen uit vier nummers. Op één apparaat gaat dat om de beurt, en met telefoons kiest iedereen tegelijk.
- Nummers komen uit de **ingebouwde lijst** (3117 hits uit de jaren 60 t/m 2010, waarvan 278 van Nederlandse artiesten, met een filter "Alleen Nederlandse artiesten"), je **eigen lijst** (doorzoek de hele Apple-catalogus) of een **Apple Music-playlist**.
- De app onthoudt welke nummers al gespeeld zijn. Een volgend spel kiest eerst nummers die nog niet aan bod zijn geweest; pas als de selectie op is, komen de langst geleden gespeelde nummers terug. Met "Gespeelde nummers vergeten" (bij de selectie of via Reset) begin je opnieuw.

## Spelen op afstand (ieder op een eigen telefoon)

1. Zet de app online (zie hieronder) en open hem op het apparaat met de speakers, bijvoorbeeld een laptop aan de tv.
2. Kies bij Spelers **Ieder op eigen telefoon**. Je ziet een code van vier letters en een QR-code.
3. Spelers scannen de QR-code of openen de app en tikken op **Meedoen met een code**. Ze zien direct hun naam verschijnen.
4. Start het spel. De muziek speelt alleen op het hoofdapparaat. Op de telefoons staan een grote buzzknop, de vier antwoorden of het invulveld voor het jaartal.

Valt een telefoon even weg (scherm op slot, slecht bereik), dan verbindt hij vanzelf opnieuw met dezelfde naam en score. Herlaad je het hoofdscherm, dan blijft de code hetzelfde en melden de telefoons zich vanzelf weer aan.

Spelers kunnen meedoen via **wifi én mobiel internet (4G/5G)**. Ze hoeven niet op hetzelfde netwerk te zitten. De berichten (aanmelden, buzzen, antwoorden, jaartallen) lopen via een gratis openbare doorgeefserver (MQTT: eerst broker.emqx.io, en als die niet werkt broker.hivemq.com). Je hebt geen account of eigen server nodig. De muziek gaat niet via die server, want die speelt alleen op het hoofdapparaat.

Let op: een openbare doorgeefserver is niet afgeschermd. Iemand die de code van je kamer kent, zou de berichten in principe kunnen meelezen. Er gaan alleen spelersnamen en antwoorden over, geen andere gegevens.

## Zonder of met Apple Music

| | Zonder koppeling | Met Apple Music |
|---|---|---|
| Wat je hoort | Een fragment van 30 seconden dat Apple kiest, meestal **niet** het begin | Het nummer vanaf het **allereerste begin** |
| Nodig | Alleen internet | Apple Music-abonnement + MusicKit-token |
| Eigen lijst zoeken | Ja, via de iTunes-zoekdienst | Ja, in de Apple Music-catalogus |
| Playlist gebruiken | Nee | Ja |

## Online zetten (nodig voor Apple Music en voor iPhone/iPad)

1. Ga naar **app.netlify.com/drop** en maak een gratis account aan.
2. Sleep de hele map `intro-quiz` naar die pagina.
3. Je krijgt een webadres, bijvoorbeeld `https://intro-geheugen.netlify.app`.
4. Open dat adres in Safari. Kies **Deel → Zet op beginscherm** om de app als icoontje op je iPhone of iPad te zetten.

## Apple Music koppelen

Hiervoor heb je een **Apple Developer-account** nodig (developer.apple.com, kost $99 per jaar). Daarmee mag de app de Apple Music-catalogus gebruiken. Dit doe je maar één keer.

1. Log in op developer.apple.com en ga naar **Certificates, Identifiers & Profiles**.
2. Ga naar **Identifiers**, klik op **+**, kies **Media IDs** en maak er een aan, bijvoorbeeld `media.nl.introgeheugen`. Zet het vinkje bij **MusicKit** aan.
3. Ga naar **Keys**, klik op **+**, geef de sleutel een naam, vink **Media Services (MusicKit, ShazamKit, Apple Music Feed)** aan en kies je Media ID.
4. Download het bestand `AuthKey_XXXXXXXXXX.p8`. Dit kan maar één keer, dus bewaar het goed. Noteer ook de **Key ID**.
5. Je **Team ID** staat rechtsboven op de pagina **Membership**.
6. Maak het token op een computer met [Node.js](https://nodejs.org) (versie 18 of nieuwer):

   ```
   node tools/maak-token.mjs AuthKey_XXXXXXXXXX.p8 KEY_ID TEAM_ID https://intro-geheugen.netlify.app
   ```

   Vul bij het laatste deel je eigen webadres in. Dan werkt het token alleen op jouw site.
7. Open de app, klap **Apple Music koppelen** open, plak het token en klik op **Verbind met Apple Music**. Log in met je Apple ID.

Het token blijft 6 maanden geldig. Daarna maak je met stap 6 een nieuw token. Deel het `.p8`-bestand nooit met anderen.

## Bestanden

- `index.html`: de complete app
- `tools/maak-token.mjs`: maakt het MusicKit-token
