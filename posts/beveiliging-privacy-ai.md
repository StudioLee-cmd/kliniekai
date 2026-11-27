---
title: "AI en Medische Data: Hoe Zit het met Veiligheid en AVG?"
slug: beveiliging-privacy-ai
date: "2026-01-05"
excerpt: "Medische data in een AI-systeem: welke AVG-regels gelden, waar de data heen gaat, welke drie risico's je regelt en acht vragen voor je leverancier."
image: "/images/blog/beveiliging-privacy-ai.jpg"
authorSlug: "tim-van-der-lee"
tags: ["Privacy", "AVG", "Veiligheid"]
cluster: "automatisering"
updated: "2026-11-27"
---

Een patiënt belt op maandagochtend, krijgt een AI-telefonist aan de lijn en vertelt binnen een minuut over haar knieklachten, haar medicatie en haar zorgverzekeraar. Een uur later plakt een assistente een verwijsbrief in een gratis chatbot om er een samenvatting van te laten maken. Twee keer medische data in een AI-systeem, op één ochtend. De vraag die elke kliniekhouder dan stelt, is terecht: is dit veilig, en mag het onder de AVG?

Het korte antwoord: AI en medische data gaan samen, maar alleen als je weet waar de gegevens heen gaan, wie ze verwerkt en wat er daarna mee gebeurt. Veiligheid zit niet in het woord AI, maar in de afspraken, de instellingen en de gewoontes van je team. In dit artikel lees je hoe medische data door een AI-systeem reist, welke regels uit de AVG en de Europese AI-verordening gelden, welke drie risico's je in de praktijk regelt en welke acht vragen je elke leverancier stelt voordat je tekent.

**In het kort:**

- Gezondheidsgegevens zijn onder de AVG een bijzondere categorie. Voor AI gelden dezelfde regels als voor elk ander systeem, maar de data reist vaak langs meer partijen.
- Volg de data langs vijf stations: invoer, verwerking, opslag, training en logging. Bij elk station hoort één vraag aan je leverancier.
- Een verwerkersovereenkomst en een meldprocedure voor datalekken zijn verplicht, ook als het AI-systeem alleen afspraken plant. Een risicoanalyse (DPIA) is verplicht zodra de verwerking waarschijnlijk een hoog risico geeft.
- Patiënten moeten weten dat ze met een AI-systeem praten. Dat staat in de Europese AI-verordening.
- Een groot risico zit niet in het systeem dat je hebt ingekocht, maar bij medewerkers die zelf een gratis chatbot gebruiken. Een intern beleid op één A4 helpt dat voorkomen.

## Waarom een AI-toepassing een eigen privacyvraag is

Een klassiek patiëntdossier staat op één plek: in je praktijksoftware, bij één leverancier, in één datacentrum. Een AI-toepassing werkt anders. Een gesprek met een AI-telefonist gaat bijvoorbeeld van de telefoonlijn naar een spraakherkenner, van daar naar een taalmodel dat het antwoord bedenkt, en daarna naar je agenda of CRM. Dat zijn al snel 3 of 4 partijen voor één telefoontje.

Elke partij in die keten verwerkt gezondheidsgegevens zodra een patiënt een klacht noemt. Dat hoeft geen probleem te zijn, maar het betekent wel dat je per partij moet weten waar de data staat en wat ermee gebeurt. Een tweede verschil: veel AI-diensten verbeteren hun modellen met de gegevens die gebruikers invoeren. Bij een gratis consumentenversie kan dat de standaardinstelling zijn. Voor een kliniek is dat precies wat je niet wilt.

Daarom is "is AI veilig?" de verkeerde vraag. De goede vraag is: is deze toepassing, met deze leverancier en deze instellingen, veilig ingericht voor medische data? Dat kun je controleren. Wie een [workflow automatisering voor klinieken](/automatisering) laat inrichten, hoort die controle vóór de start te doen, niet achteraf.

## Waar medische data heen gaat: vijf stations

![Waar medische data heen gaat: vijf stations](/images/blog/beveiliging-privacy-ai-2.jpg)

Volg één gegeven door het systeem, bijvoorbeeld de zin "ik heb sinds twee weken last van mijn onderrug". Die zin passeert vijf stations. Per station stel je één vraag.

| Station | Wat er gebeurt | Jouw vraag |
|---|---|---|
| Invoer | Patiënt typt of spreekt | Wat vragen we echt uit? |
| Verwerking | Model maakt een antwoord | Waar staat die server? |
| Opslag | Gesprek wordt bewaard | Hoe lang, en waar? |
| Training | Data verbetert het model | Staat dit uit? |
| Logging | Wie keek wanneer mee | Wie heeft toegang? |

**Invoer** is het station waar je zelf de meeste invloed hebt. Neem de onderrugzin hierboven: voor het plannen van een afspraak is "rugklachten" genoeg. Een AI-chatbot die een afspraak plant, hoeft geen klachtenbeschrijving van drie alinea's te vragen. Hoe minder je uitvraagt, hoe minder je hoeft te beschermen.

**Verwerking en opslag** bepalen of de data binnen de Europese Unie blijft. Een voorbeeld: de leverancier zit in Nederland, maar de spraakherkenning draait in de Verenigde Staten. Vraag dus niet alleen waar de hoofdleverancier zit, maar ook waar de onderaannemers draaien, zoals de spraakherkenning en het taalmodel.

**Training** is het station dat bij AI nieuw is. Vraag schriftelijk of je gegevens worden gebruikt om modellen te verbeteren, en of dat contractueel is uitgesloten.

**Logging** gaat over toegang. Wie bij de leverancier kan gesprekken teruglezen, en wordt dat vastgelegd?

## Wat de wet zegt: vijf regels die altijd gelden

De regels voor AI en medische data staan niet in één wet, maar in twee: de AVG en de Europese AI-verordening. Voor een kliniek komen ze neer op vijf punten.

1. **Gezondheidsgegevens zijn bijzondere persoonsgegevens.** Artikel 9 van de AVG verbiedt de verwerking ervan, tenzij een uitzondering geldt, zoals de zorgverlening zelf of uitdrukkelijke toestemming. Een chatbot die afspraken plant voor je behandelaars valt onder je zorgproces; een chatbot die gesprekken gebruikt voor marketing niet.
2. **Een verwerkersovereenkomst met elke partij.** Artikel 28 van de AVG eist een overeenkomst met elke verwerker die namens jou gegevens verwerkt. Bij AI geldt dat ook voor de onderaannemers in de keten.
3. **Een risicoanalyse vooraf.** Als een verwerking waarschijnlijk een hoog risico oplevert, bijvoorbeeld bij nieuwe technologie of grootschalige verwerking van gezondheidsgegevens, vraagt artikel 35 van de AVG om een gegevensbeschermingseffectbeoordeling, kortweg DPIA. Voor een AI-telefonist die elk gesprek opneemt, is dat de logische eerste stap.
4. **Een datalek meld je binnen 72 uur.** Artikel 33 van de AVG geeft je 72 uur na ontdekking om een datalek bij de toezichthouder te melden. Spreek met je leverancier af hoe snel hij jou informeert, anders is die termijn verstreken voordat je het weet.
5. **Patiënten weten dat ze met AI praten.** Artikel 50 van de Europese AI-verordening bepaalt dat mensen worden geïnformeerd dat ze interageren met een AI-systeem. Een AI-telefonist stelt zich dus voor als digitale assistent, niet als "Sanne van de balie".

Een bredere checklist voor de AVG in je hele kliniek vind je in ons artikel over [de negen AVG-punten voor klinieken](/blog/avg-gdpr-klinieken-9-punten-2026). Hier gaat het om wat AI daar specifiek aan toevoegt.

## De drie risico's die in de praktijk misgaan

Een risico met AI in een kliniek hoeft niet uit een gehackt systeem te komen. Het ontstaat ook door gewone gewoontes die niemand heeft geregeld.

### Medewerkers die zelf een gratis chatbot gebruiken

Denk aan een assistente die een verwijsbrief samenvat, een behandelaar die een lastige mail laat herschrijven, een praktijkmanager die een klachtbrief laat beantwoorden. Het gebeurt met goede bedoelingen en het scheelt werk. Maar een gratis consumentenchatbot heeft geen verwerkersovereenkomst met jouw kliniek, en de ingevoerde tekst kan worden gebruikt om het model te verbeteren. Dit risico is lastig, juist omdat het onzichtbaar is.

### Te veel gegevens in de intake

Een chatbot of telefonist die doorvraagt naar klachten, medicatie en voorgeschiedenis voelt grondig, maar verzamelt gegevens die voor het plannen van een afspraak niet nodig zijn. Denk aan de regel: vraag alleen wat de balie zelf ook zou vragen. De rest bespreekt de behandelaar in het consult.

### Opnames en transcripties die blijven staan

Een AI-telefonist maakt van elk gesprek een opname en een uitgeschreven tekst. Zonder bewaartermijn staan die er na een jaar nog. Leg vast hoe lang ze bewaard worden, bijvoorbeeld 30 dagen voor kwaliteitscontrole, en wat er daarna gebeurt.

## Acht vragen voor elke AI-leverancier

Leg deze vragen schriftelijk voor, vóór je tekent. Een leverancier die ze niet helder kan beantwoorden, is voor medische data niet geschikt.

1. Welke partijen verwerken de gegevens, inclusief onderaannemers voor spraak en taalmodel?
2. Staan alle servers binnen de Europese Unie, en is dat contractueel vastgelegd?
3. Worden onze gegevens gebruikt om modellen te trainen of te verbeteren? Kan dat uit?
4. Hoe lang worden gesprekken, opnames en transcripties bewaard, en kunnen wij dat instellen?
5. Wie bij de leverancier heeft toegang tot gesprekken, en wordt die toegang gelogd?
6. Binnen hoeveel uur informeert de leverancier ons bij een datalek?
7. Is er een verwerkersovereenkomst die alle onderaannemers dekt?
8. Hoe maakt het systeem aan patiënten duidelijk dat ze met AI praten?

Voor de vragen over beveiligingsnormen van je praktijksoftware zelf, zoals NEN 7510, hebben we een aparte lijst: [de leveranciersvragen bij NEN 7510](/blog/nen-7510-praktijksoftware-leveranciersvragen). Vraag bij een norm altijd om het certificaat zelf, niet om een zin op de website.

## Voorbeeld: een AI-telefonist veilig inrichten

Stel: een fysiopraktijk met 6 behandelaars wil een AI-telefonist voor de drukke maandagochtend. Zo ziet een zorgvuldige inrichting eruit, in vijf stappen.

1. **Doel afbakenen.** De telefonist plant, verzet en annuleert afspraken en beantwoordt vragen over openingstijden en parkeren. Medische vragen gaan naar een terugbelverzoek voor de behandelaar.
2. **Uitvraag beperken.** Naam, geboortedatum, telefoonnummer en één korte zin over de reden van de afspraak. Geen medicatie, geen voorgeschiedenis.
3. **Afspraken vastleggen.** Verwerkersovereenkomst met de leverancier, servers binnen de EU, training uitgeschakeld, opnames 30 dagen bewaard.
4. **Transparant beginnen.** De telefonist opent met: "Je spreekt met de digitale assistent van de praktijk. Ik kan een afspraak voor je plannen."
5. **Risicoanalyse en melding.** Een korte DPIA op 2 pagina's en een afspraak dat de leverancier binnen 24 uur meldt als er iets misgaat.

Het resultaat: de praktijk is op maandag beter bereikbaar, en de gegevens die binnenkomen zijn niet meer dan wat de balie zelf ook noteert. Meer over de privacykant van zo'n intake lees je in ons stuk over [voice ai en de AVG bij de intake](/blog/voice-ai-kliniek-avg-privacy-intake). Hoe een [ai telefonist voor klinieken](/voice-ai) verder werkt, staat op de productpagina.

## Een intern AI-beleid op één A4

Het risico van de gratis chatbot los je niet op met een verbod alleen. Medewerkers gebruiken AI omdat het werk scheelt. Geef ze daarom een duidelijk alternatief en vier regels:

1. **Geen patiëntgegevens in gratis chatbots.** Ook geen initialen met een geboortedatum, ook geen verwijsbrief "even snel".
2. **Gebruik alleen de AI-tools die de kliniek heeft goedgekeurd.** Houd een lijst bij met de tools waarvoor een verwerkersovereenkomst is getekend.
3. **Anonimiseer bij twijfel.** Een algemene vraag, bijvoorbeeld "hoe schrijf ik een vriendelijke reactie op een klacht over wachttijd", mag in elke tool. Een vraag met een herleidbare patiënt niet.
4. **Meld een vergissing direct.** Wie per ongeluk patiëntgegevens invoerde, meldt dat binnen een uur bij de praktijkmanager. Dan kun je binnen de termijn van 72 uur beoordelen of het een datalek is.

Hang het beleid bij de balie en bespreek het één keer per jaar in het teamoverleg. Het kost een half uur en verkleint het risico van de gratis chatbot.

## Veelgestelde vragen

### Mag ik ChatGPT gebruiken met patiëntgegevens?

Niet met de gratis consumentenversie. Daar heb je geen verwerkersovereenkomst en kan je invoer worden gebruikt om het model te verbeteren. Gebruik voor patiëntgegevens alleen een zakelijke toepassing met een verwerkersovereenkomst, servers binnen de EU en training uitgeschakeld.

### Moet ik patiënten vertellen dat er AI wordt gebruikt?

Ja, als ze direct met een AI-systeem praten, zoals een chatbot of telefonist. De Europese AI-verordening verplicht dat. Zet het daarnaast in je privacyverklaring, zodat patiënten weten welke systemen hun gegevens verwerken.

### Is een DPIA verplicht voor een AI-chatbot?

Als de verwerking waarschijnlijk een hoog risico geeft wel, bijvoorbeeld bij grootschalige verwerking van gezondheidsgegevens. Een chatbot die alleen openingstijden noemt, verwerkt weinig; een chatbot die klachten uitvraagt, verwerkt gezondheidsgegevens. Bij twijfel doe je de DPIA: het is een document van een paar pagina's dat je toch nodig hebt als iemand ernaar vraagt.

### Wat als de leverancier buiten Europa zit?

Dan gelden extra eisen voor doorgifte buiten de EU. Voor medische data is het eenvoudiger en veiliger om te kiezen voor een leverancier die de verwerking contractueel binnen de EU houdt, inclusief de onderaannemers.

### Wie is verantwoordelijk als het misgaat?

Jij, als kliniek. Je bent de verwerkingsverantwoordelijke; de leverancier is verwerker. Daarom leg je de afspraken vast in de verwerkersovereenkomst, inclusief hoe snel de leverancier je informeert bij een datalek.

## Conclusie

Medische data en AI kunnen veilig samengaan, mits je de route van de data kent en de afspraken vastlegt. Volg elk gegeven langs de vijf stations, leg de acht vragen voor aan je leverancier, beperk wat je uitvraagt en geef je team een beleid op één A4. Dan gebruik je AI om de balie te ontlasten zonder de privacy van je patiënten op het spel te zetten.

Begin met de acht vragen en het beleid op één A4; die kun je deze week zelf regelen. Wil je daarnaast weten hoe je website ervoor staat? Vraag een [gratis ai scan voor klinieken](/gratis-scan) aan: je krijgt een cijfer op vindbaarheid, conversie, AI-vindbaarheid en lokale signalen, met de belangrijkste verbeterpunten.
