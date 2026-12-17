# Praktijkopdracht – Git Together
## Samenwerken aan één Unity-project met Git en GitHub

| Projectgegevens | |
|---|---|
| Opleiding | Game Development |
| Leerjaar | 1 |
| Duur | 120 minuten |
| Groepsgrootte | 4 tot 6 studenten |
| Software | Unity, Git en GitHub |
| Voorkennis | Basiskennis van Unity, C# en Git |

## 1. Introductie

Wanneer je met meerdere developers aan een Unity-project werkt, moet je ervoor zorgen dat iedereen tegelijkertijd wijzigingen kan maken zonder het werk van anderen te overschrijven. Hiervoor gebruiken jullie Git en GitHub.

Tijdens deze opdracht maken jullie samen één Unity-project. Iedere student voegt een eigen scene toe, geeft deze een persoonlijke invulling en maakt een menu met buttons waarmee je naar de scenes van teamgenoten kunt navigeren.

Jullie hoeven geen game te maken. Een eenvoudige scene met enkele objecten, een herkenbare naam en werkende navigatie is voldoende.

**Het Unity-project is het middel. Samenwerken met Git is het doel.**

## 2. Leerdoelen

Na deze opdracht kun je:

- Een Unity-project delen via GitHub en zelfstandig clonen.
- GitHub Issues gebruiken om werkzaamheden te verdelen.
- Een eigen branch aanmaken en daarop werken.
- Wijzigingen controleren, committen en pushen.
- Een pull request aanmaken en de wijzigingen van een teamgenoot beoordelen.
- Branches samenvoegen en de nieuwste versie van `main` ophalen.
- Een eenvoudig merge conflict herkennen en oplossen.
- Samenwerken met afzonderlijke Unity-scenes binnen één project.

## 3. De opdracht

Vorm een groep van 4 tot 6 studenten. Maak gezamenlijk één nieuw, leeg Unity-project aan. Iedere student werkt op een eigen computer, in een lokale kopie van dezelfde GitHub-repository.

### Eisen aan jouw scene

- Maak een eigen scene met een unieke naam, bijvoorbeeld `Scene_Alex`.
- Voeg minimaal één eigen, herkenbaar object of andere persoonlijke invulling toe, bijvoorbeeld een 3D-object, tekst, licht of een eenvoudige omgeving.
- Zorg dat jouw naam zichtbaar is in de scene.
- Maak een menu met een button voor iedere teamgenoot. Iedere button opent de bijbehorende scene.
- Zorg dat bezoekers vanuit iedere scene verder kunnen navigeren zonder de Unity Editor te gebruiken.
- Gebruik uitsluitend eenvoudige standaardobjecten en UI-elementen. Besteed geen tijd aan uitgebreide vormgeving, gameplay of animaties.

Bij een team van vier studenten bevat iedere scene dus drie navigatiebuttons; bij zes studenten zijn dat er vijf.

### Samenwerkingsafspraken

- Iedereen gebruikt een eigen GitHub-account.
- Iedereen voert zelfstandig Git-handelingen uit.
- Alle projectbestanden worden uitsluitend via GitHub uitgewisseld, niet via ZIP-bestanden, Discord of USB-sticks.
- Na de initiële setup werkt niemand rechtstreeks op `main`.
- Iedere student bewerkt alleen de eigen scene en eigen assets, tenzij anders afgesproken.
- Gedeelde projectinstellingen worden uitsluitend door de aangewezen integratiebeheerder aangepast.

## 4. Stap 1 – Repository opzetten (20 minuten)

Kies één student die een leeg Unity-project aanmaakt en op GitHub plaatst. Deze student is ook de integratiebeheerder, maar maakt net als de anderen een eigen scene, branch en pull request.

Zorg ervoor dat:

- Alle teamleden toegang hebben tot dezelfde repository.
- Iedereen dezelfde Unity-versie gebruikt.
- Een geschikte Unity `.gitignore` aanwezig is voordat de eerste commit wordt gemaakt.
- `Assets`, `Packages` en `ProjectSettings` in versiebeheer staan.
- Unity `.meta`-bestanden worden meegenomen.
- Gegenereerde mappen zoals `Library` en `Temp` niet worden gecommit.
- Asset Serialization op Force Text staat en `.meta`-bestanden zichtbaar zijn voor Git.

Iedere student clonet zelfstandig de repository en opent het project. Ook de integratiebeheerder gebruikt een lokale werkkopie van de gedeelde repository (de oorspronkelijke lokale repository mag daarvoor worden gebruikt).

**Controlepunt:** Iedereen kan hetzelfde Unity-project openen.

## 5. Stap 2 – Taken verdelen (10 minuten)

Maak voor iedere student een GitHub Issue aan met de eigen scenenaam en de geplande persoonlijke toevoeging. Wijs de issue toe aan die student.

Spreek vooraf alle exacte scenenamen af, zodat iedereen de juiste namen kan gebruiken voor de navigatiebuttons.

| Student | Scene | Branch |
|---|---|---|
| Student 1 | `Scene_Alex` | `feature/scene-alex` |
| Student 2 | `Scene_Sam` | `feature/scene-sam` |
| Student 3 | `Scene_Noa` | `feature/scene-noa` |
| Student 4 | `Scene_Jamie` | `feature/scene-jamie` |
| Student 5 (optioneel) | `Scene_Robin` | `feature/scene-robin` |
| Student 6 (optioneel) | `Scene_Charlie` | `feature/scene-charlie` |

Gebruik jullie eigen namen. Maak bijvoorbeeld een map `Assets/Scenes` voor alle scenes en een unieke submap onder `Assets/Students` voor iedere student. Plaats eigen scripts en overige assets in die submap. De integratiebeheerder kan de gezamenlijke hoofdmappen al tijdens de setup aanmaken.

**Controlepunt:** Iedereen heeft een eigen issue, een afgesproken scenenaam en duidelijke afspraken over bestanden.

## 6. Stap 3 – Eigen branch, scene en menu (25 minuten)

Iedere student voert zelfstandig de volgende stappen uit:

1. Haal de nieuwste versie van `main` op.
2. Maak vanuit `main` een eigen feature branch aan.
3. Maak en bewaar jouw eigen scene in `Assets/Scenes`.
4. Voeg je naam en een eenvoudige persoonlijke invulling toe.
5. Maak een Canvas met een menu en buttons voor alle teamgenoten.
6. Koppel iedere button aan de afgesproken scenenaam.
7. Sla je wijzigingen op en controleer welke bestanden zijn gewijzigd.
8. Maak een of meerdere betekenisvolle commits en push je branch naar GitHub.

### Hulp bij scene-navigatie

Gebruik een C#-script met `SceneManager.LoadScene`. Om dubbele scriptklassen te voorkomen gebruikt iedere student een unieke klassenaam en overeenkomstige bestandsnaam, bijvoorbeeld `SceneNavigationAlex.cs`. Vervang `Alex` door je eigen unieke naam.

```csharp
using UnityEngine;
using UnityEngine.SceneManagement;

public class SceneNavigationAlex : MonoBehaviour
{
    public void OpenScene(string sceneName)
    {
        SceneManager.LoadScene(sceneName);
    }
}
```

Voeg het script toe aan een GameObject in jouw scene. Selecteer bij iedere Button onder **On Click()** dit GameObject, kies de methode `OpenScene(string)` en vul de exacte scenenaam van de teamgenoot in, zonder `.unity`.

Controleer of de scene een Canvas, EventSystem en werkende camera bevat. Test alvast of het menu zichtbaar is. De navigatie naar andere scenes kan pas volledig worden getest nadat die scenes zijn gemergd en geregistreerd.

**Belangrijk:** Voeg jouw scene nog niet toe aan de gezamenlijke Build Settings of Scene List. Dat doet de integratiebeheerder nadat alle scenes zijn samengevoegd.

### Voorbeelden van commit messages

| Onduidelijk | Duidelijk |
|---|---|
| update | Add personal scene for Alex |
| menu | Add navigation buttons for teammate scenes |
| klaar | Connect scene navigation buttons |

**Controlepunt:** Iedere student heeft een eigen scene, menu, branch en minimaal één betekenisvolle commit op GitHub.

## 7. Stap 4 – Pull requests, reviews en merges (25 minuten)

Iedere student maakt een pull request van de eigen feature branch naar `main`. Koppel de pull request aan je GitHub Issue, bijvoorbeeld met `Closes #3`.

Beschrijf in de pull request:

- Welke scene en bestanden je hebt toegevoegd.
- Welke persoonlijke toevoeging en navigatie je hebt gemaakt.
- Wat je al hebt getest en wat pas na integratie kan worden getest.

Beoordeel vervolgens de pull request van een teamgenoot. Controleer of alleen de afgesproken bestanden zijn gewijzigd, de scene en bijbehorende `.meta`-bestanden aanwezig zijn en de scenenamen in het menu kloppen. Geef minimaal één concrete, inhoudelijke reviewopmerking.

Na goedkeuring worden de pull requests één voor één gemergd. Controleer na iedere merge of er conflicten zijn. Haal daarna de nieuwste versie van `main` op.

### Gezamenlijke scene-integratie

De integratiebeheerder:

1. Haalt de nieuwste `main` op nadat alle persoonlijke scenes zijn gemergd.
2. Maakt een nieuwe branch `integration/register-scenes`.
3. Registreert alle persoonlijke scenes in de Build Settings (oudere Unity-versies) of de Scene List onder Build Profiles (Unity 6). Gebruik de gedeelde, actieve scenelijst en zorg dat alle scenes ingeschakeld zijn.
4. Kiest één persoonlijke scene als startscene en zet deze bovenaan de lijst.
5. Commit en pusht de gewijzigde projectinstellingen.
6. Maakt een pull request aan die door een teamgenoot wordt beoordeeld en vervolgens gemergd.

**Controlepunt:** Alle persoonlijke scenes en de gezamenlijke scene-instellingen staan op `main`. Iedereen heeft een eigen pull request gemaakt en een review uitgevoerd.

## 8. Stap 5 – Merge Conflict Challenge (20 minuten)

Normaal proberen jullie conflicten te voorkomen door afzonderlijke scenes te bewerken. Nu gaan jullie bewust een eenvoudig conflict veroorzaken, zodat jullie leren hoe Git hiermee omgaat.

Werk in tweetallen of, bij een oneven groepsgrootte, in een drietal.

1. Maak vanuit de actuele `main` een oefenbranch, bijvoorbeeld `challenge/a-base`.
2. Maak daarin een uniek oefenbestand `GitChallenge-A.txt` met de tekst `Favorite color: Blue`.
3. Commit en push deze oefenbranch.
4. Maak vanuit dezelfde commit twee verschillende branches, bijvoorbeeld `challenge/a-one` en `challenge/a-two`.
5. Verander op beide branches dezelfde regel, maar kies twee verschillende kleuren.
6. Commit en push beide wijzigingen.
7. Merge de ene oefenbranch in de andere.
8. Bekijk het ontstane merge conflict en overleg welke tekst behouden moet blijven.
9. Los het conflict op, voltooi de merge en push het resultaat.

Iedere student neemt actief deel en moet kunnen uitleggen waarom het conflict ontstond. Bewaar de oefenbranches als bewijs. Merge deze niet naar `main`.

**Controlepunt:** Jullie hebben bewust een merge conflict veroorzaakt en opgelost zonder het Unity-project te beschadigen.

## 9. Stap 6 – Gezamenlijke eindcontrole (10 minuten)

Iedere student schakelt terug naar `main` en haalt de nieuwste wijzigingen op. Open het gezamenlijke Unity-project en test in Play Mode.

Controleer:

- [ ] Iedereen beschikt over dezelfde actuele versie van het project.
- [ ] Alle 4 tot 6 persoonlijke scenes zijn aanwezig.
- [ ] Iedere scene toont een herkenbare persoonlijke toevoeging en de naam van de maker.
- [ ] Iedere scene bevat een menu met buttons naar alle andere persoonlijke scenes.
- [ ] Alle scenes zijn geregistreerd in de gezamenlijke scenelijst.
- [ ] Alle navigatiebuttons werken, ook na meerdere scene-overgangen.
- [ ] Er zijn geen blokkerende compileer- of runtimefouten.
- [ ] Alle afgesproken pull requests zijn gemergd.

Test de buttons daadwerkelijk. Alleen controleren of ze zichtbaar zijn is onvoldoende. Iedere student test minimaal alle buttons in de eigen scene en gezamenlijk controleren jullie de rest.

Als een reparatie nodig is, maak dan een kleine fix-branch en gebruik opnieuw een pull request. Pas `main` niet rechtstreeks aan.

## 10. Stap 7 – Oplevering en reflectie (10 minuten)

Lever als groep de link naar jullie GitHub-repository in. Zorg dat de docent toegang heeft.

Iedere student levert daarnaast links naar de eigen issue, pull request en uitgevoerde review in. Voeg een link naar de conflict-oefenbranch toe als bewijs van deelname.

Beantwoord individueel kort de volgende vragen:

1. Welke scene en persoonlijke toevoeging heb jij gemaakt?
2. Wat is het verschil tussen committen en pushen?
3. Waarom hebben jullie op afzonderlijke branches en in afzonderlijke scenes gewerkt?
4. Wat is het doel van een pull request en review?
5. Hoe ontstaat een merge conflict en hoe kun je het oplossen?
6. Waarom heeft slechts één student de gezamenlijke scenelijst aangepast?

## 11. Individuele checklist

- [ ] Repository zelfstandig gecloned.
- [ ] GitHub Issue toegewezen gekregen.
- [ ] Eigen feature branch aangemaakt.
- [ ] Eigen Unity-scene met persoonlijke toevoeging en navigatiemenu gemaakt.
- [ ] Minimaal één betekenisvolle commit gemaakt.
- [ ] Eigen branch gepusht.
- [ ] Eigen pull request aangemaakt en laten mergen.
- [ ] Pull request van een teamgenoot inhoudelijk beoordeeld.
- [ ] Actief meegewerkt aan een merge conflict.
- [ ] Nieuwste versie van `main` opgehaald.
- [ ] Navigatiebuttons getest.
- [ ] Bewijs en reflectie ingeleverd.

## 12. Beoordeling

| Onderdeel | Weging |
|---|---:|
| Correcte inrichting van de repository | 15% |
| Individueel werken met branches, commits en push | 30% |
| Pull requests, reviews en merges | 25% |
| Merge Conflict Challenge | 15% |
| Samenwerking en individueel begrip | 10% |
| Gezamenlijk Unity-project met werkende scene-navigatie | 5% |
| **Totaal** | **100%** |

De docent beoordeelt zowel het gezamenlijke resultaat als de individuele activiteiten op GitHub. Grafische kwaliteit, originaliteit en complexiteit worden niet beoordeeld.

## 13. Lesplanning

| Tijd | Activiteit |
|---|---|
| 00–20 min | Repository opzetten en clonen |
| 20–30 min | Taken verdelen en scenenamen afspreken |
| 30–55 min | Eigen branches, scenes, menus, commits en push |
| 55–80 min | Pull requests, reviews, merges en scene-integratie |
| 80–100 min | Merge Conflict Challenge |
| 100–110 min | Gezamenlijke eindcontrole |
| 110–120 min | Oplevering en reflectie |

## 14. Git-workflow

```mermaid
flowchart TD
    A[GitHub Issue] --> B[Eigen feature branch]
    B --> C[Eigen scene en menu maken]
    C --> D[Commit en push]
    D --> E[Pull request]
    E --> F[Review door teamgenoot]
    F -->|Feedback| C
    F -->|Goedgekeurd| G[Merge naar main]
    G --> H[Integratiebranch: scenes registreren]
    H --> I[Pull request en review]
    I --> J[Merge naar main]
    J --> K[Iedereen haalt main op en test navigatie]
```

**Onthoud: een eenvoudige scene die correct via GitHub is geïntegreerd, is waardevoller dan een uitgebreide scene waarbij Git niet goed wordt gebruikt.**
