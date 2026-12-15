# Week 7 Les 6: – Animaties implementeren in Unity

## Doel

Deze week zet je de animaties die je in [Week 5](../week%205%20-%20Animaties%20tekenen/README.md) hebt getekend om in je Unity-project. Je bouwt een Animator Controller per character, koppelt die aan de aangeleverde scripts en laat je player en boss lopen, schieten en in het geval van de speler ook springen etc.. Aan het einde van de week heb je de basis van een werkende bossfight.

---

## Stap 1 – Aseprite-bestanden importeren

Je hebt je animaties in LibreSprite gemaakt, dus je importeert de `.ase`-bestanden direct in Unity. Je hoeft ze niet meer handmatig te slicen.

1. Controleer of het package **Aseprite Importer** in je project staat (**Window > Package Manager**, zoek op *Aseprite Importer*). Staat het er niet in, installeer het dan.
2. Sleep de `.ase`-bestanden van de player, de boss en de projectielen (uit Week 5) in de map `Assets/Sprites`. Maak per animatie een eigen bestand, zoals in de referentie (bijvoorbeeld `ani_idle_player.ase`, `Boss_idle.ase` en `Fireball.ase`).
3. Selecteer elk bestand en zet in de **Inspector**:
   - **Import Mode**: `Animated Sprite`
   - **Pixels Per Unit**: zelfde waarde op alle sprites (32 pixels per unit, dat is 1 unit per tile)
   - **Animation Clip**: aan, zodat de importer de animaties maakt
4. Klik op **Apply**.
![alt text](../gfx/0601.png)
---

## Stap 2 – Animaties controleren

1. De importer maakt per `.ase`-bestand een Animation Clip met de bestandsnaam plus `_Clip`, bijvoorbeeld `ani_die_player_Clip`. Controleer in de **Project** view of alle clips er staan.

![clip names](../gfx/0602.png)

2. Zet de namen van de death animatie clips in het veld `Death Clip` van je Player en Boss scripts 

![alt text](../gfx/0603.png)


De scripts zoeken standaard op `Ani_die_player_Clip` (player) en `Boss_die_Clip` (boss) om te zien of de Die-animatie klaar is. De animatie wordt dan op het laatste frame stilgezet door het script. Als jouw clip een andere naam heeft moet je deze naam dus updaten!





---

## Stap 3 – Animator Controller opzetten

De importer maakt ook een Animator Controller, maar die is alleen-lezen. Daarom maak je zelf een nieuwe controller voor de player en de boss.

1. Maak in `Assets/Animations/Player` een nieuwe controller: rechtsklik > **Create > Animation > Animator Controller** en noem hem `Player`.

![alt text](../gfx/0604.png)

Zo ziet die er uit in je project view:

![alt text](../gfx/0708.png)

2. Dubbelklik op de animator controller `Player` om deze in het **Animator** window te openen (**Window > Animation > Animator**).

![alt text](../gfx/0605.png)

3. Sleep de clips van de player vanuit de **Project** view in de Animator. Unity maakt per clip automatisch een state aan. Kies per state de clip met de passende naam, bijvoorbeeld `ani_idle_player` voor de state `Idle`.

![alt text](../gfx/0606.png)

4. Hernoem elke state naar de trigger die erbij hoort. Rechtsklik op de state > **Rename** (of selecteer de state en druk op **F2**): `Idle`, `Walk`, `Jump`, `Shoot`, `Fall` en `Die`. Zet `Idle` op **Default State** (rechtsklik > **Set as Layer Default State**).

![alt text](../gfx/0607.png)

5. Voeg de **parameters** toe in het tabblad **Parameters** (klik op **+** > **Trigger**). De namen moeten exact gelijk zijn aan de `AnimationState`-enum in `Unit.cs` (hoofdlettergevoelig): `Idle`, `Walk`, `Jump`, `Shoot`, `Fall` en `Die`.

![alt text](../gfx/0608.png)
![alt text](../gfx/0609.png)

6. Maak de transities: rechtsklik op een state > **Make Transition** en klik op de doelstate. 

![alt text](../gfx/0610.png)
![alt text](../gfx/0611.png)

Selecteer de transitie en voeg bij **Conditions** met **+** de trigger toe.

Hiermee zorg je dus voor het mogelijk maken van een overgang tussen 2 animaties.

`ChangeState()` in `Unit.cs` activeert de trigger van de nieuwe state, dus elke transitie luistert naar een trigger.

Zet ook het vinkje `Has Exit Time` uit. Als deze aan staat gaat de animatie vanzelf naar de volgende state als deze klaar is. (Zonder Trigger dus)

![triggers](../gfx/0612.png)

Gebruik de onderstaande lijsten als referentie:

**Player**
- `Idle` → `Walk` (`Walk`), `Jump` (`Jump`), `Shoot` (`Shoot`), `Die` (`Die`)
- `Walk` → `Idle` (`Idle`), `Jump` (`Jump`), `Shoot` (`Shoot`), `Fall` (`Fall`), `Die` (`Die`)
- `Jump` → `Fall` (Exit Time aan), `Shoot` (`Shoot`), `Die` (`Die`)
- `Fall` → `Idle` (`Idle`), `Walk` (`Walk`), `Shoot` (`Shoot`), `Die` (`Die`)
- `Shoot` → `Idle` (Exit Time aan), `Die` (`Die`)

Dit is het resultaat:

![alt text](../gfx/0613.png)


7. Doe hetzelfde voor de boss in `Assets/Animations/Boss`: maak een controller `Boss`, voeg de triggers `Idle`, `Walk`, `Shoot` en `Die` toe, en maak de states en transities hieronder.

**Boss**
- `Idle` → `Walk` (`Walk`), `Shoot` (`Shoot`), `Die` (`Die`)
- `Walk` → `Idle` (`Idle`), `Shoot` (`Shoot`), `Die` (`Die`)
- `Shoot` → `Idle` (Exit Time aan), `Die` (`Die`)

Dit is het resultaat:

![alt text](../gfx/0614.png)


Een automatische transitie heeft **Has Exit Time** aan en geen conditie. Bij de trigger-transities staat **Has Exit Time** meestal uit. 

---

## Stap 4 – Scripts koppelen

De referentie-implementatie staat op [BossFight](https://github.com/erwinhenraat/BossFight). Daar zie je hoe de scripts en de Animator samenwerken. De scripts staan in `Assets/Scripts`:

- `Unit.cs`: basisklasse met de `AnimationState`-enum, `ChangeState()` (zet de trigger) en `Shoot()` (maakt een projectiel aan). Player en Boss erven hiervan, dus `Unit.cs` moet ook in je project staan.
- `Player.cs`: besturing met de pijltjestoetsen of A/D, **W** of pijl omhoog om te springen en **Spatie** om te schieten.
- `Boss.cs`: patrouilleert tussen waypoints en schiet als de player binnen bereik is.
- `Projectile.cs`: beweegt het projectiel en verwijdert het buiten beeld.

1. Download de scripts en zet deze in je `Assets/Scripts` folder.
![alt text](../gfx/0616.png)

2. Maak de tags `Ground`, `Projectile` en `Boss` aan via **Project Settings > Tags and Layers**.
![alt text](../gfx/0615.png)

3. Geef de tags aan de juiste objecten: `Ground` op de tilemap van de grond (Week 6), `Boss` op het boss GameObject,  `Projectile` op de projectielen en `Player` op het player gameobject. De scripts gebruiken deze tags bij botsingen.
![alt text](../gfx/0617.png)

4. Voeg `Player.cs` toe aan het player GameObject en `Boss.cs` aan het boss GameObject.

5. Vul de velden in de **Inspector** in:
   - **Player**: `Projectile` (de player_projectile-prefab uit Stap 5), `Lives` (5), `Move Speed` (5) en `Jump Force` (250).
   - **Boss**: `Projectile` (de boss-projectile-prefab uit Stap 5), `Life` (10), `Waypoints` en `Player` (zie Stap 7).
6. De scripts zoeken de Animator, Rigidbody2D en SpriteRenderer op via `GetComponent`. Deze componenten moeten dus op hetzelfde GameObject staan als het script (zie Stap 6).


---

## Stap 5 – Projectielen implementeren

Je maakt twee projectiel-prefabs: één voor de player en één voor de boss. Het verschil zit in het veld **Origin** van `Projectile.cs`.

1. Sleep de Animated Sprite van het projectiel (`Fireball.ase`, uit Stap 1) vanuit de **Project** view naar de **Scene** (of **Hierarchy**) view. Dit plaatst een los GameObject met de animatie in de scene; dit is nog geen prefab, dus je bewerkt hier gewoon een gameobject in de scene.

![drag animated sprite](../gfx/0702.png)

2. Voeg een **Circle Collider 2D** toe en zet **Is Trigger** aan. Een Rigidbody2D is niet nodig: `Player` en `Boss` hebben die al, en een trigger-botsing werkt zolang één van de twee een Rigidbody2D heeft.

![alt text](../gfx/0703.png)

3. Voeg `Projectile.cs` toe. Zet **Speed** op bijvoorbeeld `5` en **Origin** op `player` (voor de player-prefab) of `boss` (voor de boss-prefab).

![origin](../gfx/0701_projectile_origin.png)

4. Zet de tag op `Projectile`.

![alt text](../gfx/0704.png)

5. Maak er nu een prefab van: sleep het GameObject vanuit de **Hierarchy** naar de map `Assets/Prefabs` in de **Project** view. Unity maakt een prefab-asset aan met alle componenten en instellingen die je net hebt toegevoegd (Collider, `Projectile.cs`, tag). Verwijder daarna het object uit de **Hierarchy**: je hebt alleen de prefab-asset nodig, niet de instance in de scene.

![alt text](../gfx/0706.png)

6. Herhaal stap 1 t/m 5 voor het tweede projectiel, zodat je twee aparte prefabs hebt: één met **Origin** `player` en één met **Origin** `boss`.

![alt text](../gfx/0707.png)

---

## Stap 6 – Player en boss objecten afwerken

1. Zet de player in de scene: de model prefab uit de importer (Stap 1) of je eigen GameObject. Voeg de componenten toe die de scripts nodig hebben: **Animator**, **SpriteRenderer**, **Rigidbody2D** en een **Collider 2D**.

Zet `Freeze Rotation Z` aan op je **Rigidbody 2D** zodat je speler niet kan omvallen!
![alt text](../gfx/0622.png)

Hier zie je een overzicht van alle noodzakelijke components:

![alt text](../gfx/0619.png)

2. Sleep de controller `Player` in het veld **Controller** van de Animator.

![alt text](../gfx/0621.png)

3. Doe hetzelfde voor de boss met de controller `Boss`. De boss heeft ook een **Rigidbody2D** en een **Circle Collider 2D** nodig: `Boss.cs` verwijdert de Rigidbody2D en schakelt de Circle Collider 2D uit als de Die-animatie klaar is.

Eventueel kun je ook meerdere colliders op een gameobject plaatsen.

![alt text](../gfx/0620.png)


4. Koppel de prefabs: de player-prefab in het veld **Projectile** van `Player.cs`, de boss-prefab in het veld **Projectile** van `Boss.cs`.

![alt text](../gfx/0618.png)



Het schieten start in code: `Shoot()` in `Unit.cs` maakt het projectiel aan net boven het character en geeft de richting door. De player schiet bij Spatie en de boss schiet als de player binnen bereik is. Je hebt dus geen Animation Events nodig. `Projectile.cs` verwijdert het projectiel zelf als het buiten beeld is.



---

## Stap 7 – Waypoints en speler-referentie voor de boss instellen

De boss patrouilleert in `Boss.cs` tussen de posities in de lijst **Waypoints** en heeft daarnaast een rechtstreekse verwijzing naar de player nodig in het veld **Player**. Beide velden zijn na Stap 4 nog leeg, dus daar zorg je nu voor.

1. Maak voor elke patrouillepositie een leeg GameObject aan: rechtsklik in de **Hierarchy** > **Create Empty**. Geef elk object een duidelijke naam, bijvoorbeeld `Waypoint 1`, `Waypoint 2`, enzovoort.
2. Versleep elk waypoint-GameObject in de **Scene** view naar de plek waar de boss moet lopen of stoppen. De boss kan niet springen dus zorg dat ze allemaal op hetzelfde platform staan.

![waypoint](../gfx/0709.png)

3. Selecteer het boss GameObject en zet in de **Inspector** bij `Boss.cs` het aantal elementen (**Size**) van de lijst **Waypoints** gelijk aan het aantal waypoints dat je hebt gemaakt.
4. Sleep elk waypoint-GameObject vanuit de **Hierarchy** naar een eigen element van de **Waypoints**-lijst. De volgorde in de lijst bepaalt ook de volgorde waarin de boss de waypoints volgt.

![waypoint list](../gfx/0710.png)

5. `GetComponent` werkt alleen op componenten van hetzelfde GameObject, en de player staat op een ander GameObject dan de boss. `Boss.cs` kan de positie van de player dus niet zelf opzoeken en heeft daarom een expliciete verwijzing nodig: sleep het player-GameObject vanuit de **Hierarchy** naar het veld **Player** van `Boss.cs`.
6. Met deze verwijzing berekent `Boss.cs` elke frame de afstand tot de player (`Vector2.Distance`) om te bepalen of de player binnen schietbereik is, en gebruikt het de richting naar de player om `Shoot()` de juiste kant op te laten mikken.

![player ref](../gfx/0711.png)

Zonder deze referentie blijft het veld **Player** op `None` staan en schiet en loopt de boss niet, ook niet als de player binnen bereik komt.



---

## Stap 8 – Bossfight testen

1. Zet de player en de boss op het level dat je in [Week 6](../week%206%20-%20tile%20map%20in%20Unity/README.md) hebt gebouwd.
2. Druk op **Play** en test de bossfight:
   - Lopen, springen en schieten van de player.
   - Patrouilleren en schieten van de boss.
   - Raken van de boss door player-projectielen, en van de player door boss-projectielen.
   - Sterven van de player en de boss (`Die`).

![result](../gfx/0701.gif)

---

## Debuggen
<details>
Werkt er iets niet? Herken hieronder het probleem dat je ziet en controleer de bijbehorende oplossing.

- **Probleem:** je hebt geen states om in de Animator te slepen. **Oplossing:** controleer of bij alle sprites **Import Mode** op `Animated Sprite` staat, **Animation Clip** aan staat, en of je op **Apply** hebt geklikt (Stap 1).
- **Probleem:** Unity meldt in de **Console** dat een trigger niet bestaat en de animatie wisselt niet. **Oplossing:** controleer of de triggernamen exact gelijk zijn aan de `AnimationState`-enum (hoofdlettergevoelig, dus `Idle` en niet `idle`).
- **Probleem:** een transitie blijft actief of wisselt steeds opnieuw. **Oplossing:** controleer of alle parameters van het type **Trigger** zijn en niet bijvoorbeeld **Bool**.
- **Probleem:** het character start bij **Play** in de verkeerde of een lege animatie. **Oplossing:** controleer of `Idle` is ingesteld als **Default State** in de Animator Controller van zowel player als boss.
- **Probleem:** de animatie wisselt vanzelf zonder trigger, of blijft juist hangen in een state omdat hij op een trigger wacht die nooit komt. **Oplossing:** controleer of **Has Exit Time** uit staat bij de trigger-transities en aan bij de automatische transities (bijvoorbeeld `Jump` → `Fall` en `Shoot` → `Idle`).
- **Probleem:** het character blijft doorlopen na Die, of staat niet stil op het laatste frame. **Oplossing:** controleer of de Die-clip nog `ani_die_player_Clip` respectievelijk `Boss_die_Clip` heet.
- **Probleem:** Unity geeft een compiler error en `Player.cs`/`Boss.cs` werken niet. **Oplossing:** controleer of `Unit.cs` ook in je project staat, naast `Player.cs` en `Boss.cs`.
- **Probleem:** de botsingschecks in de scripts (tegen de grond, tussen projectiel en character) reageren niet. **Oplossing:** controleer of de tilemap de tag `Ground` heeft, de boss de tag `Boss`, het player-GameObject de tag `Player` en het projectiel de tag `Projectile`.
- **Probleem:** je krijgt een `NullReferenceException` zodra `Shoot()` wordt aangeroepen en er verschijnt geen projectiel. **Oplossing:** controleer of de **Projectile**-velden bij Player en Boss zijn ingevuld.
- **Probleem:** je ziet bij **Play** nog een los, onbeweeglijk projectiel in de scene staan naast de echt geschoten exemplaren. **Oplossing:** controleer of de projectiel-prefabs zijn opgeslagen in `Assets/Prefabs` en of de instance uit de **Hierarchy** is verwijderd.
- **Probleem:** het projectiel duwt characters weg in plaats van erdoorheen te vliegen, of raakt (en doodt) direct zijn eigen schutter. **Oplossing:** controleer of **Is Trigger** van het projectiel aan staat en of het de juiste **Origin** heeft.
- **Probleem:** de player kan omvallen of ronddraaien door botsingen met de fysica. **Oplossing:** controleer of **Freeze Rotation Z** aan staat op de Rigidbody2D van de player.
- **Probleem:** de Animator speelt helemaal geen animaties af en het character blijft op zijn starthouding staan. **Oplossing:** controleer of bij de Animator van player en boss de juiste **Controller** (`Player` respectievelijk `Boss`) is ingesteld.
- **Probleem:** `Boss.cs` geeft een `NullReferenceException` bij de Die-animatie. **Oplossing:** controleer of de boss een **Rigidbody2D** en een **Circle Collider 2D** heeft.
- **Probleem:** je krijgt een `NullReferenceException` via `GetComponent<Animator>()`. **Oplossing:** controleer of de Animator op hetzelfde GameObject staat als het script.
- **Probleem:** de boss blijft in `Idle` staan en patrouilleert niet. **Oplossing:** controleer of de lijst **Waypoints** van de boss niet leeg is en of alle elementen gevuld zijn (zie Stap 7).
- **Probleem:** de boss schiet niet en reageert niet, ook niet als de player dichtbij komt. **Oplossing:** controleer of het veld **Player** van de boss niet op `None` staat (zie Stap 7).
- **Probleem:** characters en projectielen hebben een verschillende schaal ten opzichte van elkaar en van de tilemap. **Oplossing:** controleer of de **Pixels Per Unit** van alle sprites gelijk staat.

---

## Tips

- Kijk bij problemen in de **Console**. Unity meldt daar als een trigger niet bestaat.
- Vergelijk je Animator met de referentie-repo: welke transities zijn er, en welke gaan automatisch?
- Zet de **Order in Layer** van je projectielen hoger dan die van de props, zodat ze zichtbaar blijven.
- Test je bossfight vaak met **Play** in plaats van pas aan het einde van de week.
- Laat de Animator open staan tijdens **Play**: je ziet dan live welke state actief is en welke trigger net is afgegaan, dat maakt het debuggen van animaties een stuk makkelijker.
- Gebruik `Debug.Log()` in `Unit.cs`, `Player.cs` of `Boss.cs` om te controleren of `ChangeState()` of `Shoot()` wel op het juiste moment wordt aangeroepen.
- Test de player en de boss ook los van elkaar (bijvoorbeeld door het andere character tijdelijk uit te zetten in de Hierarchy), zo weet je zeker bij welk character het probleem zit.
- Sla je scene en prefabs regelmatig op (**Ctrl+S**), zeker voordat je iets groots aanpast aan de Animator of de scripts.
- Gebruik duidelijke, consistente namen voor clips, states en waypoints; een typefout in een naam is een van de meest voorkomende oorzaken van een niet-werkende animatie of patrouille.

</details>

---

## Opdracht

Maak in tweetallen in je Unity-project:

1. Een Animator Controller voor de player met de states `Idle`, `Walk`, `Jump`, `Fall`, `Shoot` en `Die`, en de bijbehorende transities.
2. Een Animator Controller voor de boss met de states `Idle`, `Walk`, `Shoot` en `Die`, en de bijbehorende transities.
3. Twee projectiel-prefabs: één met Origin `player` en één met Origin `boss`.
4. Een werkende bossfight: de player kan lopen, springen en schieten, de boss patrouilleert en schiet, en beide kunnen worden geraakt en sterven.

---

## Oplevering

1. Een werkende bossfight-mechanic in je Unity-project.
2. Een Animator Controller voor de player en de boss.
3. Werkende projectielen voor de player en de boss.

Lever een gif of video van je werkende bossfight in op **Simulise**.
