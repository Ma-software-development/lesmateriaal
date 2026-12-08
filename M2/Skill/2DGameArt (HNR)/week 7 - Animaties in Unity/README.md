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
![alt text](image.png)

2. Maak de tags `Ground`, `Projectile` en `Boss` aan via **Project Settings > Tags and Layers**.
![alt text](../gfx/0615.png)

3. Geef de tags aan de juiste objecten: `Ground` op de tilemap van de grond (Week 6), `Boss` op het boss GameObject,  `Projectile` op de projectielen en `Player` op het player gameobject. De scripts gebruiken deze tags bij botsingen.
![alt text](../gfx/0617.png)

4. Voeg `Player.cs` toe aan het player GameObject en `Boss.cs` aan het boss GameObject.

![alt text](../gfx/0618.png)

5. Vul de velden in de **Inspector** in:
   - **Player**: `Projectile` (de player-prefab uit Stap 6), `Lives` (5), `Move Speed` (5) en `Jump Force` (250).
   - **Boss**: `Projectile` (de boss-prefab uit Stap 6), `Life` (10), `Waypoints` (lege GameObjects die de patrouille bepalen) en `Player` (het Transform van de player).
6. De scripts zoeken de Animator, Rigidbody2D en SpriteRenderer op via `GetComponent`. Deze componenten moeten dus op hetzelfde GameObject staan als het script (zie Stap 5).


---

## Stap 5 – Player en boss animaties koppelen

1. Zet de player in de scene: de model prefab uit de importer (Stap 1) of je eigen GameObject. Voeg de componenten toe die de scripts nodig hebben: **Animator**, **SpriteRenderer**, **Rigidbody2D** en een **Collider 2D**.

![alt text](../gfx/0619.png)

2. Sleep de controller `Player` in het veld **Controller** van de Animator.

![alt text](../gfx/0621.png)

3. Doe hetzelfde voor de boss met de controller `Boss`. De boss heeft ook een **Rigidbody2D** en een **Circle Collider 2D** nodig: `Boss.cs` verwijdert de Rigidbody2D en schakelt de Circle Collider 2D uit als de Die-animatie klaar is.

Eventueel kun je ook meerdere colliders op een gameobject plaatsen.

![alt text](../gfx/0620.png)

4. Druk op **Play** en controleer per character:
   - Wisselt `Walk` correct met `Idle` als de player loopt?
   - Wordt `Jump` afgespeeld en daarna `Fall` als de player van de grond af is?
   - Wordt `Shoot` afgespeeld bij Spatie?
   - Wordt `Die` afgespeeld als de lives op 0 komen?








---

## Stap 6 – Projectielen implementeren

Je maakt twee projectiel-prefabs: één voor de player en één voor de boss. Het verschil zit in het veld **Origin** van `Projectile.cs`.

1. Sleep de model prefab van het projectiel (`Fireball.ase`, uit Stap 1) in de **Scene** view. De importer koppelt de animatie al aan de prefab. Zorg dat de clip loopt (**Loop Time** aan).
2. Voeg een **Circle Collider 2D** toe en zet **Is Trigger** aan. Een Rigidbody2D is niet nodig: `Player` en `Boss` hebben die al, en een trigger-botsing werkt zolang één van de twee een Rigidbody2D heeft.
3. Voeg `Projectile.cs` toe. Zet **Speed** op bijvoorbeeld `5` en **Origin** op `player` (voor de player-prefab) of `boss` (voor de boss-prefab).
4. Zet de tag op `Projectile`.
5. Sleep elk projectiel naar `Assets/Prefabs` en verwijder het object uit de scene.
6. Koppel de prefabs: de player-prefab in het veld **Projectile** van `Player.cs`, de boss-prefab in het veld **Projectile** van `Boss.cs`.

Het schieten start in code: `Shoot()` in `Unit.cs` maakt het projectiel aan net boven het character en geeft de richting door. De player schiet bij Spatie en de boss schiet als de player binnen bereik is. Je hebt dus geen Animation Events nodig. `Projectile.cs` verwijdert het projectiel zelf als het buiten beeld is.

---

## Stap 7 – Bossfight testen

1. Zet de player en de boss op het level dat je in [Week 6](../week%206%20-%20tile%20map%20in%20Unity/README.md) hebt gebouwd.
2. Druk op **Play** en test de bossfight:
   - Lopen, springen en schieten van de player.
   - Patrouilleren en schieten van de boss.
   - Raken van de boss door player-projectielen, en van de player door boss-projectielen.
   - Sterven van de player en de boss (`Die`).
3. Werkt iets niet? Controleer dan het volgende:
   - Staan de triggernamen exact gelijk aan de `AnimationState`-enum (hoofdlettergevoelig, dus `Idle` en niet `idle`)?
   - Zijn alle parameters van het type **Trigger**?
   - Heet de Die-clip nog `ani_die_player_Clip` respectievelijk `Boss_die_Clip`?
   - Heeft de tilemap de tag `Ground` en het projectiel de tag `Projectile`?
   - Staat **Is Trigger** van het projectiel aan en heeft het de juiste **Origin**?
   - Zijn de **Projectile**-velden bij Player en Boss ingevuld?
   - Staat de Animator op hetzelfde GameObject als het script?
   - Staat de **Pixels Per Unit** van alle sprites gelijk?

---

## Tips

- Kijk bij problemen in de **Console**. Unity meldt daar als een trigger niet bestaat.
- Vergelijk je Animator met de referentie-repo: welke transities zijn er, en welke gaan automatisch?
- Zet de **Order in Layer** van je projectielen hoger dan die van de props, zodat ze zichtbaar blijven.
- Test je bossfight vaak met **Play** in plaats van pas aan het einde van de week.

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
