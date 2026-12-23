---
title: "Chatbot voor een praktijk met meerdere behandelaars"
slug: chatbot-routing-per-behandelaar-kliniek
date: "2026-12-23"
excerpt: "Chatbot-routing per behandelaar: welke 4 vragen de bot stelt, welke regels je per behandelaar vastlegt en wat hij doet als de gevraagde behandelaar vol zit."
image: "/images/blog/chatbot-routing-per-behandelaar-kliniek.jpg"
authorSlug: "tim-van-der-lee"
tags: ["Chatbot", "Planning"]
cluster: "chatbot"
---

## In het kort

- **Met meerdere behandelaars is "een afspraak maken" geen enkele vraag meer.** De chatbot moet eerst weten bij wie iemand hoort: welke behandeling, welke voorkeur, en of hij al eerder bij iemand is geweest.
- **Chatbot-routing per behandelaar werkt met 4 vragen in een vaste volgorde.** Behandeling, eerder behandeld, voorkeur, dan pas de agenda.
- **Leg per behandelaar vast wat hij doet.** Welke behandelingen, of hij nieuwe patiënten aanneemt, op welke dagen en hoe lang een eerste afspraak duurt.
- **Zit de gevraagde behandelaar vol, dan biedt de bot 3 uitwegen:** een collega met dezelfde behandeling, de eerste vrije plek bij de gewenste behandelaar of een plek op de wachtlijst.
- **De bot kiest nooit op medische gronden.** Twijfelt hij welke behandelaar past, dan gaat de vraag naar de balie.

Een fysiopraktijk met 6 behandelaars, een tandartspraktijk met 2 tandartsen en een mondhygiënist, een cosmetische kliniek met een arts en 3 verpleegkundigen: allemaal hebben ze één chatwidget op de website. Wie daar om 21.00 uur een afspraak vraagt, krijgt van een eenvoudige bot de eerste vrije plek in de agenda, ongeacht bij wie. De volgende ochtend zet de balie die afspraak weer om, met een telefoontje erbij.

Dat gebeurt omdat de bot de routing niet kent: hij weet niet dat de mondhygiënist geen kronen plaatst, dat meneer De Vries altijd bij dezelfde fysiotherapeut komt en dat de arts op dinsdag geen nieuwe patiënten ziet. Chatbot-routing per behandelaar lost dat op. De bot stelt een paar korte vragen en zet de afspraak meteen bij de juiste persoon.

Je leest welke vragen de bot stelt, welke regels per behandelaar je vastlegt, wat er gebeurt als iemand vol zit en hoe je het geheel test voordat het live gaat.

## Waarom één chatwidget bij meerdere behandelaars misgaat

Een eenvoudige chatbot heeft één agenda en één lijst met antwoorden. Bij een praktijk met één behandelaar is dat genoeg. Vanaf 2 behandelaars ontstaan 3 problemen:

1. **Verkeerde behandelaar:** de patiënt komt bij iemand die de behandeling niet doet of niet de juiste specialisatie heeft.
2. **Gebroken behandelrelatie:** een patiënt die al 2 jaar bij dezelfde behandelaar komt, wordt bij een collega gezet.
3. **Verkeerde duur:** een eerste afspraak duurt bij de ene behandelaar 30 minuten en bij de andere 60, en de bot plant overal hetzelfde blok.

### Voorbeeld: wat een verkeerde boeking de balie kost

Stel dat je bot 40 afspraken per maand plant en dat 8 daarvan bij de verkeerde behandelaar terechtkomen. Elke correctie kost een telefoontje van 5 minuten en een nieuwe bevestiging. Daarbij komt de kans dat de patiënt afhaakt omdat hij twee keer gebeld wordt over dezelfde afspraak. Die 8 correcties zijn werk dat een goed ingerichte [ai chatbot voor klinieken](/chatbot) voorkomt.

## De 4 vragen die de bot stelt

De volgorde maakt het verschil. De bot vraagt eerst wat iemand wil, dan bij wie, en pas daarna wanneer.

### 1. Voor welke behandeling of klacht kom je?

De bot biedt een korte keuzelijst met de behandelingen van je praktijk, met een optie "weet ik niet". Bij een fysiopraktijk bijvoorbeeld: rug en nek, sportblessure, bekken, hand en pols. Bij een cosmetische kliniek: huid, injectables, laser, consult. De bot vraagt niet door naar klachten. Hij gebruikt het antwoord alleen om te bepalen welke behandelaars in aanmerking komen.

### 2. Ben je al eerder bij ons behandeld?

Zo ja, dan vraagt de bot de naam en geboortedatum en zoekt hij de patiënt op. Staat er een vaste behandelaar bij, dan stelt hij die als eerste voor: "Je bent eerder bij Sanne geweest. Wil je weer bij haar?"

### 3. Heb je een voorkeur voor een behandelaar?

Sommige patiënten willen een man of een vrouw, iemand die Engels spreekt of iemand die een vriendin heeft aangeraden. De bot vraagt het kort en laat "geen voorkeur" de standaard zijn.

### 4. Welke dag en welk dagdeel passen?

Pas nu kijkt de bot in de agenda, alleen bij de behandelaars die na vraag 1 tot en met 3 overblijven. Hij noemt 2 of 3 plekken en zet de gekozen plek vast.

Voorbeeld van een gesprek:

- Patiënt: "Ik wil een afspraak voor mijn knie, ik ben geblesseerd geraakt bij het hardlopen."
- Bot: "Dan plan ik je bij een van onze sportfysiotherapeuten. Ben je eerder bij ons geweest?"
- Patiënt: "Nee."
- Bot: "Heb je een voorkeur voor een behandelaar?"
- Patiënt: "Nee, als het maar 's avonds kan."
- Bot: "Tom heeft donderdag om 18.30 uur plek en Lisa dinsdag om 19.00 uur. Welke past?"

## De regels per behandelaar vastleggen

De bot kan alleen goed routeren als jij per behandelaar vastlegt wat hij doet. Gebruik daarvoor een tabel per persoon. Een simpele opzet:

| Regel | Voorbeeld Sanne |
|---|---|
| Behandelingen | Rug, nek, bekken |
| Nieuwe patiënten | Ja, ma t/m do |
| Eerste afspraak | 45 minuten |
| Talen | Nederlands, Engels |
| Niet via de bot | Kinderen onder 12 |

Herhaal dit voor elke behandelaar. Bij een praktijk met 6 behandelaars kost dat de praktijkmanager een middag. Leg de tabel vast in je [crm voor klinieken](/crm), zodat de bot en de balie met dezelfde gegevens werken.

### Wat je vaak vergeet

- **Vakanties en cursusdagen:** blokkeer ze in de agenda, anders biedt de bot plekken aan die niet bestaan.
- **Behandelaars in opleiding:** bepaal of zij nieuwe patiënten via de bot krijgen of alleen via de balie.
- **Vaste patiënten die doorstromen:** een patiënt die van behandelaar wil wisselen, regel je liever via een mens. Laat de bot zeggen: "Wil je van behandelaar wisselen? Dan belt de balie je terug."

Hoe je de bot met de juiste informatie vult, lees je in [4 manieren om je chatbot te trainen](/blog/chatbot-trainen-kliniek-data-4-manieren).

## Als de gevraagde behandelaar vol zit

![Als de gevraagde behandelaar vol zit](/images/blog/chatbot-routing-per-behandelaar-kliniek-2.jpg)

Dit is het moment waarop patiënten afhaken. Iemand wil bij Sanne, Sanne heeft de komende 3 weken niets, en de bot zegt "geen plek beschikbaar". De patiënt sluit het venster.

Laat de bot in plaats daarvan 3 uitwegen aanbieden, in deze volgorde:

1. **Een collega met dezelfde behandeling:** "Sanne zit vol tot 12 januari. Lisa doet ook rugklachten en heeft woensdag plek."
2. **De eerste vrije plek bij de gewenste behandelaar:** "Of wil je wachten tot Sanne weer plek heeft? Dat is 12 januari om 10.00 uur."
3. **De wachtlijst:** "Ik zet je op de lijst voor als er bij Sanne eerder iets vrijkomt."

Bij een vaste patiënt draai je de volgorde om. Wie al in behandeling is, wil meestal bij dezelfde behandelaar blijven. Biedt de bot dan eerst de eerste plek bij die behandelaar aan, en pas daarna een collega.

### Rekenvoorbeeld: wat de wachtlijst opvangt

Stel dat 10 patiënten per maand een behandelaar vragen die vol zit. Zonder uitwegen kan een deel van hen afhaken. Met de 3 uitwegen kiezen bijvoorbeeld 4 voor een collega, 3 voor de eerste plek bij hun behandelaar en 3 voor de wachtlijst. Als er bij annuleringen voor 2 van die 3 alsnog eerder plek komt, heb je alle 10 patiënten binnengehouden.

Hoe je die wachtlijst goed bijhoudt, staat in [wachtlijstbeheer voor minder no-shows](/blog/wachtlijstbeheer-kliniek-minder-no-shows).

## Waar de bot niet kiest: de medische grens

Een bot die op basis van een klacht een behandelaar kiest, lijkt al snel een medisch oordeel te geven. Daarom maak je één regel hard: de bot routeert op wat de patiënt zelf zegt en op de regels die jij hebt vastgelegd. Hij beoordeelt niet welke behandeling iemand nodig heeft.

Wat dat in de praktijk betekent:

- Kiest iemand "weet ik niet" bij vraag 1, dan plant de bot een kennismaking of zet hij een terugbelverzoek klaar voor de balie.
- Beschrijft iemand een klacht die niet in de lijst past, dan vraagt de bot niet door maar zet hij de vraag door.
- Noemt iemand spoed of pijn die erger wordt, dan geeft de bot het nummer dat jouw praktijk daarvoor gebruikt en plant hij geen gewone afspraak.

Waar de grens van digitale triage precies ligt, lees je in [de grenzen van een chatbot bij triage](/blog/digitale-triage-klinieken-chatbot-grenzen).

## Chat en telefoon dezelfde regels geven

Patiënten bellen ook. Gebruik je naast de chatbot een [ai telefonist voor klinieken](/voice-ai), geef ze dan dezelfde tabel met regels per behandelaar en dezelfde agenda. Anders plant de chat iemand bij Sanne en zet de telefoon dezelfde patiënt een dag later bij Tom.

Een praktische werkwijze: één document met de regels per behandelaar, dat de praktijkmanager elke maand op dezelfde dag nakijkt. Wijzigt er iets, zoals een nieuwe behandelaar of een vrije woensdag, dan pas je het op één plek aan.

## Testen voordat de bot live gaat

Test de routing met 12 scenario's. Laat 2 collega's de rol van patiënt spelen en schrijf op wat de bot doet.

| Scenario | Verwacht |
|---|---|
| Nieuwe patiënt, rugklacht | Rug-behandelaar |
| Vaste patiënt van Sanne | Eerst Sanne |
| Voorkeur vrouwelijke behandelaar | Alleen vrouwen |
| Sanne vol, rugklacht | Collega, plek, lijst |
| "Weet ik niet" | Kennismaking of balie |
| Kind van 8 jaar | Doorzetten naar balie |

Vul de lijst aan tot 12 met situaties uit je eigen praktijk. Pas de regels aan waar de bot afwijkt en test opnieuw. Plan na de livegang 4 weken lang elke vrijdag 15 minuten om 10 gesprekken terug te lezen.

## Veelgestelde vragen

### Vanaf hoeveel behandelaars heb je routing nodig?

Vanaf 2. Zodra niet elke behandelaar alles doet of niet iedereen even lang plant, maakt een bot zonder routing fouten.

### Moet de patiënt zijn behandelaar bij naam kennen?

Nee. De bot vraagt eerst naar de behandeling en of iemand eerder is geweest. De naam van de behandelaar is een extra keuze, geen verplichting.

### Wat als twee behandelaars dezelfde behandeling doen?

Dan biedt de bot plekken bij allebei aan, of je legt een volgorde vast. Bijvoorbeeld eerst de behandelaar met de meeste vrije plekken, zodat de drukte gelijk verdeeld wordt.

### Ziet de bot medische gegevens van de patiënt?

Dat is niet nodig. Voor routing volstaat de naam, de geboortedatum en de vaste behandelaar. Medische gegevens blijven in het dossier. Regel met de leverancier wel een verwerkersovereenkomst, want ook een afspraak bij een behandelaar zegt iets over iemands gezondheid.

### Wat kost een chatbot met routing?

Wat je per maand betaalt, staat op onze [tarievenpagina](/tarieven). Reken daarnaast op een middag werk van de praktijkmanager om de regels per behandelaar vast te leggen.

## Begin met de tabel per behandelaar

Een chatbot voor een praktijk met meerdere behandelaars staat of valt met de regels erachter. Leg per behandelaar vast wat hij doet, laat de bot 4 vragen in vaste volgorde stellen en geef hem 3 uitwegen als iemand vol zit. Wat medisch is, blijft bij de balie en de behandelaar.

Jij behandelt, wij regelen de patiëntcommunicatie. Bekijk hoe de [chatbot voor klinieken](/chatbot) van KliniekAI vragen beantwoordt en afspraken inplant.
