# Week 8 Les 7: – Geluid, afwerking en een build maken

## Doel

Deze week maak je de bossfight af en lever je 'm op als een echt spel. Je zoekt en implementeert geluiden, polijst de laatste details van level, art en balans, en maakt tot slot een Unity-build zodat jullie game ook buiten de editor gespeeld kan worden.

---

## Stap 1 – Geluiden zoeken op freesound.org

1. Ga naar [freesound.org](https://freesound.org) en maak een (gratis) account aan; dit heb je nodig om geluiden te downloaden.
![hadouken](../gfx/0801.png)
2. Zoek geluiden voor minimaal:
   - Schieten (player en boss).
   - Geraakt worden (player en boss).
   - Sterven (player en boss).
   - Eventueel achtergrondmuziek.
3. Let op de licentie (Creative Commons) van elk geluid. Sommige licenties vereisen attributie (naamsvermelding van de maker in je oplevering).
4. Download de geluiden als `.wav`- of `.mp3`-bestand.

---

## Stap 2 – Geluiden importeren in Unity

1. Sleep de gedownloade audiobestanden in de map `Assets/Audio`.
2. Selecteer een audiobestand en controleer in de **Inspector**:
   - **Force To Mono**: aan voor geluidseffecten, uit voor stereo-achtergrondmuziek.
   - **Load Type**: `Decompress On Load` voor korte geluidseffecten, `Streaming` voor langere muziek.
3. Klik op **Apply**.

---

## Stap 3 – AudioSource toevoegen

1. Voeg een **Audio Source** component toe aan het player- en het boss-GameObject (**Add Component > Audio > Audio Source**).
2. Zet **Play On Awake** uit op deze Audio Sources, zodat het geluid niet meteen bij het starten van de scene afspeelt.
3. Maak eventueel een los GameObject `Music` aan met een eigen Audio Source voor achtergrondmuziek. Zet daar **Loop** aan en **Play On Awake** aan.

---

## Stap 4 – Geluiden afspelen vanuit de scripts

1. Open `Unit.cs`, `Player.cs` of `Boss.cs`, afhankelijk van waar het geluid bij hoort (schieten gebeurt in `Shoot()` van `Unit.cs`; geraakt worden en sterven in de scripts waar `Life`/`Lives` wordt aangepast).
2. Haal de Audio Source op met `GetComponent<AudioSource>()`, net zoals de Animator al wordt opgehaald, en sla deze op in een variabele.
3. Voeg per geluid een `public AudioClip`-veld toe (bijvoorbeeld `shootClip`, `hitClip`, `dieClip`) zodat je dit per character kunt instellen in de Inspector.
4. Speel het geluid af met `audioSource.PlayOneShot(clip)` op het moment dat de actie plaatsvindt (bijvoorbeeld in `Shoot()`, of zodra `Life`/`Lives` op 0 komt).
5. Sleep in de **Inspector** de juiste **Audio Clip** in elk veld bij zowel player als boss.

---

## Stap 5 – Afwerking van level, art en balans

1. Loop samen door de hele scene en herstel losse eindjes: foutjes in de tilemap, verkeerd geplaatste props, verkeerde **Order in Layer**.
2. Controleer de balans van de bossfight: is de boss te makkelijk of te moeilijk te verslaan? Pas `Life`, `Move Speed` of de `Waypoints` aan tot het goed aanvoelt.
3. Voeg kleine feedback toe die de game prettiger maakt om te spelen, bijvoorbeeld:
   - Een korte flash of schudbeweging van de camera bij een treffer.
   - Een duidelijke "Game Over"- of "Victory"-tekst (**UI > Text**) zodra de player of de boss sterft.
4. Speel de game samen met je tweetal een paar keer helemaal door, van begin tot eind, en noteer wat er nog niet lekker voelt.

---

## Stap 6 – Build Settings instellen

1. Ga naar **File > Build Settings** (in nieuwere Unity-versies: **File > Build Profiles**).
2. Klik op **Add Open Scenes** om je level-scene toe te voegen aan de lijst **Scenes In Build**.
3. Controleer dat alleen de scene(s) die je wilt opleveren zijn aangevinkt.
4. Kies het **Platform** dat bij jullie besturingssysteem past (bijv. Windows, Mac of Linux) en klik op **Switch Platform** als dat nog niet het actieve platform is.

---

## Stap 7 – Player Settings controleren

1. Klik in het **Build Settings**-venster op **Player Settings** (of ga naar **Edit > Project Settings > Player**).
2. Vul bij **Company Name** en **Product Name** jullie teamnaam en de naam van de game in.
3. Stel eventueel een **Icon** in voor jullie build.
4. Controleer bij **Resolution and Presentation** de **Default Screen Width/Height** en of de **Fullscreen Mode** logisch staat voor een testbuild (bijv. `Windowed`).

---

## Stap 8 – Build maken en testen

1. Klik in **Build Settings** op **Build** (of **Build And Run** om de build meteen te starten).
2. Kies een lege map om de build in op te slaan, bijvoorbeeld `Builds/Windows`. Builds horen niet in versiebeheer: zet deze map buiten je Git-repository of voeg hem toe aan `.gitignore`.
3. Wacht tot Unity klaar is met bouwen en start de build op door het `.exe`-bestand (of het platform-equivalent) te openen.
4. Test de volledige bossfight in de build: lopen, springen, schieten, geluid, sterven en de Game Over/Victory-tekst. Een build gedraagt zich soms anders dan de editor (bijvoorbeeld ontbrekende assets of foutmeldingen), dus test dit zorgvuldig.

---

## Debuggen
<details>
Werkt er iets niet? Herken hieronder het probleem dat je ziet en controleer de bijbehorende oplossing.

- **Probleem:** je hoort geen geluid, ook niet in de editor. **Oplossing:** controleer of er een **Audio Listener** in de scene staat (standaard op de Main Camera) en of het volume van je systeem/Unity niet op 0 staat.
- **Probleem:** een geluid speelt steeds opnieuw of blijft hangen. **Oplossing:** controleer of **Loop** alleen aanstaat bij achtergrondmuziek en niet bij geluidseffecten, en of je `PlayOneShot()` gebruikt in plaats van `Play()` voor geluidseffecten die kunnen overlappen.
- **Probleem:** je krijgt een `NullReferenceException` zodra een geluid wordt afgespeeld. **Oplossing:** controleer of het `AudioClip`-veld in de Inspector is ingevuld en of de **Audio Source** op hetzelfde GameObject staat als het script.
- **Probleem:** **Build** staat grijs/uitgeschakeld in Build Settings. **Oplossing:** controleer of je bij **Scenes In Build** minstens één scene hebt toegevoegd en aangevinkt.
- **Probleem:** de build start niet op, of sluit direct af. **Oplossing:** kijk in het `Player.log`-bestand (via **Help > Open Editor/Player Log**... of in de buildmap) naar foutmeldingen, en controleer of alle benodigde assets (sprites, scripts) daadwerkelijk in het project en de scene zitten.
- **Probleem:** de build werkt anders dan in de editor (bijv. ontbrekende sprites of kleuren). **Oplossing:** controleer of alle gebruikte scenes zijn toegevoegd aan **Scenes In Build**, en of er geen scripts zijn die alleen in de Unity-editor werken (`#if UNITY_EDITOR`).

</details>

---

## Tips

- Houd geluidseffecten kort en duidelijk; lange of harde geluiden vallen al snel vervelend.
- Gebruik voor elk geluid dezelfde aanpak (`AudioClip`-veld + `PlayOneShot`) zodat de code overzichtelijk blijft.
- Vermeld de bron en licentie van elk gebruikt geluid in je oplevering als de licentie dat vereist.
- Maak een build tussendoor al een keer, niet pas aan het einde: zo weet je op tijd of er problemen zijn met bijvoorbeeld ontbrekende scenes of assets.
- Vraag een klasgenoot jullie build te laten testen op zijn/haar eigen laptop; dat is de beste manier om te zien of de build ook buiten jullie eigen Unity-project werkt.

---

## Opdracht

Maak in tweetallen:

1. Minimaal drie geluidseffecten (schieten, geraakt worden, sterven) geïmplementeerd voor zowel player als boss.
2. Minstens één afwerkingsaanpassing, bijvoorbeeld hit-feedback, een Game Over/Victory-tekst, of een balansaanpassing van de boss.
3. Een werkende standalone build van jullie bossfight-game.

---

## Oplevering

1. Een gezipte build (map) van jullie Unity-project, met daarin het uitvoerbare bestand en de bijbehorende databestanden.
2. Een korte video of gif van de werkende build, inclusief geluid.

Lever de build (als zip) en de video of gif in op **Simulise**.
