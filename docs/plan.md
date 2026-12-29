# Plan: menschenwissenschaft.de

Stand: 29. Dezember 2026. Grundlage: Entwürfe und Assets in `design/` und die Antworten von Michael.

**Grundgedanke:** Das gemalte Bild ist nur der Eingang, die Übersicht. Dahinter liegt eine klar gestaltete Webanwendung mit fünf Bereichen. Wer drin ist, kann zum Bild zurück, muss es aber nie.

**Gebaut:** Übersicht in allen Formaten, Rahmen der Anwendung, Startseiten der fünf Bereiche, 38 Textdateien zum Füllen. **Noch nicht gebaut:** Suche, interaktive Ansichten, Veröffentlichung.

## 1. Entscheidungen

| Thema | Entscheidung |
|---|---|
| Kern | Eine Webanwendung mit fünf Bereichen: Impuls, Strömung, Bewegung, Wahrheit, Evangelium |
| Eingang | Die gemalte Bühne zeigt die fünf Bereiche und ihre Punkte. Jeder Punkt führt in die Anwendung. |
| Rückweg | Möglich über das Logo, nie nötig: Jede Seite ist aus der Anwendung heraus erreichbar |
| Verhältnis zu MCP-Apps | Die fünf Bereiche entsprechen fünf geplanten MCP-Apps. Philo (Impuls) ist fertig, Johanna (Strömung) im Bau, siehe Abschnitt 2 |
| Farben | Aus dem Bild abgeleitet, in der Anwendung ruhig eingesetzt |
| Schriften | Special Elite für Überschriften und Menüpunkte, für alles andere die Schriften der früheren ragapp |
| Technik | Astro, Texte in Markdown/MDX, TypeScript, npm; React nur für interaktive Ansichten (Vorschlag) |
| Hosting | GitHub Pages, aber noch keine Veröffentlichung |
| Handy | Eigenes Bühnenbild im Hochformat |
| Die Wahrheit | Zwölf Seiten zu den zwölf Weltanschauungen |
| Die Bewegung | Steht wie alle Bereiche im Menü. Es gibt nur noch keine Inhalte: Die Menge leuchtet farbig, die Startseite sagt, dass der Bereich vorbereitet wird. |
| Philo von Freisinn | Seite mit Unterseiten zum Korpus (Werkliste aus dem öffentlichen Katalog von Philos Leser, jedes Werk führt zum Text auf `lesen.ragxxx.com`) und zur Installation des MCP |
| MCP-Anleitung | Alle Programme mit MCP-Apps, dazu solche, für die man konvertieren kann, z. B. Kimi |
| Start der Übersicht | Ruhezustand, kein Bereich gewählt |
| Suche | Zum Start, ohne Server; sinnvoll erst mit Texten |
| Nicht im Umfang | Weitere Sprachen, Chat auf der Seite, Audio, Nutzerkonten, Formulare, Dunkelmodus |
| Texte | Werden noch entworfen. Erster Schritt sind Leerseiten. |

## 2. Architektur

### Zwei Ebenen

| | Übersicht | Anwendung |
|---|---|---|
| Adresse | nur `/` | alles andere |
| Aufgabe | Eindruck, Orientierung, Einstieg | lesen, suchen, arbeiten |
| Gestaltung | gemaltes Bild, Goldtafel | klare Flächen, Text, wenig Schmuck |
| Navigation | Menütafel und Punkte im Bild | feste Navigation mit allen Bereichen |
| Bilder | rund 1 MB | höchstens ein kleines Motiv je Seite |

Regeln:

1. **Kein Zwang zurück.** Von jeder Seite sind alle Bereiche, alle Punkte des aktuellen Bereichs, Suche und Philo direkt erreichbar.
2. **Kein Zwang hindurch.** Links von außen und Suchtreffer führen direkt in die Anwendung, ohne das Bild zu laden.
3. **Rückweg immer am selben Ort.** Das Logo oben links führt zur Übersicht. Sie öffnet sich mit dem Bereich, aus dem man kommt.
4. **Gleiche Namen, gleiche Farben, gleiche Motive** auf beiden Ebenen, damit man sich wiedererkennt.

### Adressen

```
/                                   Übersicht (Bild)
/#impuls  /#stroemung  …            Übersicht, Bereich leuchtet
──────────────────────────────────  ab hier Anwendung
/impuls/                            Startseite des Bereichs
  /impuls/die-werke/
  /impuls/die-kernpunkte/
  /impuls/soziale-gesundheit/
  /impuls/philo-von-freisinn/       Vorstellung, Zugang zum Korpus
    /impuls/philo-von-freisinn/korpus/
    /impuls/philo-von-freisinn/installation/
  /impuls/die-philosophie-der-freiheit/
  /impuls/erneuerung-des-sozialen/
/stroemung/                         Startseite des Bereichs
  /stroemung/parsifal/
  /stroemung/johanna-von-orleans/
  /stroemung/lessing-goethe-schiller/
  /stroemung/hegel-fichte-schelling/
  /stroemung/novalis-nietzsche/
  /stroemung/arbeiter-bewegung/
  /stroemung/open-source-kultur/
/bewegung/                          Startseite des Bereichs, noch ohne Punkte
/wahrheit/                          Startseite des Bereichs
  /wahrheit/<weltanschauung>/       zwölfmal, siehe unten
/evangelium/                        Startseite des Bereichs
  /evangelium/lukas/  markus/  johannes/  matthaeus/
/suche/  /impressum/  /datenschutz/  /404
```

Das sind 29 Punkte plus Korpus und Installation. Die drei hellen Kugeln oben rechts im Strom bleiben namenlos und sind nicht anklickbar.

### Die fünf Bereiche

Alle Bereiche teilen denselben Rahmen. Nur die Startseite des Bereichs ordnet ihre Punkte so an, wie es zum Inhalt passt:

| Bereich | Startseite (Vorschlag) | MCP-App |
|---|---|---|
| Impuls | sechs Karten, Philo und Korpus hervorgehoben | **Philo von Freisinn**, fertig |
| Strömung | senkrechte Zeitleiste mit sieben Stationen | **Johanna von Mittendurch**, im Bau |
| Bewegung | vorerst nur ein Hinweis, Anordnung folgt mit den Inhalten | offen |
| Wahrheit | Kreis der zwölf Weltanschauungen, am Handy eine Liste | offen |
| Evangelium | vier Felder nebeneinander, am Handy untereinander | offen |

Johannas Grundlage (`ragkeep/assistants/johanna-von-mittendurch`) ist derselbe Weg wie die Zeitleiste: von Parsifal über Lessing, Goethe, Schiller, Fichte, Hegel, Schelling und Novalis zur Arbeiterbewegung und zur Open-Source-Kultur. Ihre Texte über Gedankenfehler haben auf der Webseite noch keinen Platz.

### Webseite und MCP-Apps

Eine MCP-App ist eine HTML-Ansicht, die ein Programm wie Claude im Gespräch anzeigt. Damit nicht alles zweimal gebaut wird:

- **Ansicht und Rahmen sind getrennt.** Eine Ansicht (z. B. Zeitleiste, Kreis, Leser) kennt weder Navigation noch Adresse. Auf der Webseite steckt sie im Rahmen der Anwendung, in Claude steht sie allein.
- **Daten kommen über eine Schnittstelle.** Auf der Webseite aus den Textdateien oder der öffentlichen Philo-API, in der MCP-App über den MCP-Server. Philos Leser (`ragrun/web`) macht es schon so.
- **Gemeinsames Aussehen.** Farben, Schriften und Maße stehen in einer Datei (`tokens.css`), die beide verwenden.
- **Texte bleiben ohne JavaScript lesbar.** Nur echte Werkzeuge werden interaktive Ansichten.

Die MCP-Server selbst bleiben in ragrun. Dieses Projekt liefert höchstens die Ansichten.

### Die zwölf Weltanschauungen

| Zeichen | Weltanschauung | Zeichen | Weltanschauung |
|---|---|---|---|
| Widder | Idealismus | Waage | Realismus |
| Stier | Rationalismus | Skorpion | Dynamismus |
| Zwillinge | Mathematismus | Schütze | Monadismus |
| Krebs | Materialismus | Steinbock | Spiritualismus |
| Löwe | Sensualismus | Wassermann | Pneumatismus |
| Jungfrau | Phänomenalismus | Fische | Psychismus |

Quelle: [Der menschliche und der kosmische Gedanke, Vortrag 3, Berlin, 22. Januar 1914, Abs. 21](https://api.ragxxx.com/passage/596189ec-6573-4ec9-8fc0-40d611106472). Dort steht „Mathematizismus“, auf der Seite gilt „Mathematismus“.

### Unfertige Texte

Jeder Text hat im Kopf einen `status`: `leer`, `entwurf` oder `fertig`. Solange nichts veröffentlicht ist, sind alle Seiten erreichbar, leere zeigen einen Hinweis. Vor der Veröffentlichung wird entschieden, wie sich unfertige Texte online verhalten. Vorschlag: Name sichtbar, aber nicht anklickbar.

## 3. Zielgeräte

### Übersicht

Die Anordnung richtet sich nach dem Seitenverhältnis der Fläche, nicht nach dem Gerätenamen.

| Format | Bedingung | Aufbau |
|---|---|---|
| Web | alles Übrige | Menütafel rechts im Bild |
| Tablet quer | Querformat bis 1,55, ab 500 px Höhe | wie Web, eigene Komposition |
| Tablet hoch | Hochformat ab 600 px Breite | Menüleiste unten |
| Smartphone quer | Querformat unter 500 px Höhe | Menü rechts, Namen neben den Medaillons |
| Smartphone hoch | Hochformat unter 600 px Breite | Menü als festes Feld unten (drei oben, zwei darunter), Namen unter den Zeichen |

Ist das Fenster höher oder breiter als das Bild, füllt der Himmel die Fläche und die übrigen Motive laufen weich aus.

### Anwendung

Hier zählt nur die Breite:

| Breite | Bereiche | Punkte des Bereichs | Inhalt |
|---|---|---|---|
| unter 600 px | Leiste unten, fünf Plätze mit Motiv und Kurzname | Auswahl unter dem Titel, aufklappbar | eine Spalte |
| 600 bis 1023 px | Leiste oben | Auswahl unter dem Titel, aufklappbar | eine Spalte, zentriert |
| ab 1024 px | Leiste oben | feste Spalte links, 240 px | Textspalte |
| ab 1440 px | Leiste oben | feste Spalte links | Textspalte, rechts Platz für Inhalt der Seite und Quellen |

Ist das Fenster unter 500 px hoch (Handy quer), steht die Bereichsleiste oben und scrollt mit weg.

### Für beide

- **Berührungsflächen:** mindestens 44 × 44 px.
- **Kein Hover als Voraussetzung:** Alle Namen sind immer sichtbar.
- **Höhe:** `100svh` statt `100vh`, dazu `safe-area-inset`.

Die Übersicht ist in Chrome geprüft: 360×640, 390×700, 844×390, 820×1180, 1180×820, 1440×900, 2100×900. Noch offen: echte Geräte. Zielbrowser: Safari auf iOS und macOS, Chrome, Firefox, Edge, jeweils die letzten zwei Versionen.

## 4. Die Übersicht (Bühne)

### Prinzip

Grundlage ist die Lieferung in `design/assets`: einzelne Ebenen und eine `layout.json` mit allen Positionen für sechs Formate. Die Seite liest beides direkt. Eine neue Lieferung mit denselben Namen wirkt nach dem nächsten Bauen ohne weitere Änderung.

- Jede Ebene steht nur einmal im HTML. Die Position je Format kommt aus CSS Media Queries, erzeugt in `src/data/buehne.ts`.
- **Schrift ist immer HTML.** Die gelieferten Schrift-SVGs für Titel, Schilder, Menü und Medaillons werden nicht gebraucht. Sie wiegen zusammen über 2 MB und sind nicht vorlesbar.
- Fehlt ein Bild, eine Ebene oder eine Textdatei, bricht der Build mit einer klaren Meldung ab.

### Verhalten

1. **Erster Klick** auf einen Bereich im Menü: Er leuchtet auf, seine Punkte erscheinen. Der Menüeintrag zeigt nun „öffnen →“.
2. **Zweiter Klick** auf denselben Eintrag: Die Startseite des Bereichs in der Anwendung öffnet sich.
3. **Klick auf einen Punkt:** Seine Seite in der Anwendung öffnet sich.
4. **Klick auf den Hintergrund oder Escape:** zurück in den Ruhezustand.
5. Der leuchtende Bereich steht als `#impuls` in der Adresse. Zurück-Taste und Rückkehr aus der Anwendung stellen ihn wieder her.
6. Ohne JavaScript führt das Menü direkt zu den Startseiten der Bereiche.
7. Überblendung 600 ms, bei `prefers-reduced-motion` sofort. Von der Übersicht in die Anwendung blendet die Seite kurz über (200 ms).

## 5. Die Anwendung

### Rahmen

```
┌──────────────────────────────────────────────────────────────┐
│ ◉ Menschenwissenschaft   Impuls Strömung Wahrheit …     🔍   │  Kopfleiste
├───────────────┬──────────────────────────────────────────────┤
│ Der Impuls    │  Impuls › Die Kernpunkte                     │
│               │                                              │
│ Die Werke     │  Die Kernpunkte                              │
│ ▌Kernpunkte   │                                              │
│ Soziale Ges.  │  Text …                                      │
│ Philo         │                                              │
│ …             │  Quellen                                     │
│               │  ← Die Werke        Soziale Gesundheit →     │
├───────────────┴──────────────────────────────────────────────┤
│ Impressum  Datenschutz                                       │
└──────────────────────────────────────────────────────────────┘
```

- **Kopfleiste:** 56 px hoch, bleibt beim Scrollen stehen. Links das Logo (zur Übersicht), dann die Bereiche, rechts die Suche. Der aktive Bereich trägt einen Strich in seiner Akzentfarbe.
- **Seitenspalte:** alle Punkte des Bereichs, der aktuelle ist markiert.
- **Inhalt:** Brotkrumen, Titel, Text, Quellen, Nachbarn.
- **Kein Malgrund hinter Text.** Ein Motiv des Punktes (Medaillon, Kugel, Zeichen, Rose) darf klein neben dem Titel stehen.

### Seitentypen

| Typ | Verwendung |
|---|---|
| Bereichsstart | Einleitung und Anordnung der Punkte, siehe Abschnitt 2 |
| Textseite | alle Punkte, Korpus, Installation, Impressum |
| Ansicht | interaktives Werkzeug, volle Breite neben der Seitenspalte |
| Suche | Eingabe und Treffer, nach Bereich gefiltert |

### Zustände

Für jede Ansicht werden vier Zustände gestaltet: lädt, leer, Fehler, fertig. Leere Texte zeigen einen kurzen Hinweis und die Nachbarn, nie eine Sackgasse.

## 6. Assets

Vorhanden und verwendet: Himmel, Strom, Rauch und Menschen je Format, Tierkreis, Medaillons, Logos, Kugeln, Lichter, Rosen, Blume, Ringe, Figuren, Special Elite.

Noch offen:

| Asset | Wofür |
|---|---|
| Vorschaubild 1200 × 630 mit Titel | geteilte Links |
| Favicon-Motiv, bei 16 px erkennbar | Browser-Tab |
| Kleines Logo, bei 32 px erkennbar | Kopfleiste, Rückweg zur Übersicht |
| Fünf Bereichsmotive, einfarbig, bei 24 px erkennbar | untere Leiste am Handy |
| Kleinere Fassungen für das Handy | Die Übersicht lädt dort im Ruhezustand rund 920 KB Bilder, siehe Ziele |

Kopfstreifen für Textseiten werden nicht mehr gebraucht.

## 7. Designsystem

### Haltung

Die Übersicht darf reich sein, die Anwendung ist klar. Aus dem Bild kommen Papier, Tintenblau, Gold und die fünf Akzente. Nicht übernommen werden Malstruktur, Verläufe, Glas und Goldschatten.

### Farben

Aus den Entwürfen gemessen oder davon abgeleitet, Kontraste berechnet.

**Grundfarben**

| Token | Wert | Verwendung | Kontrast |
|---|---|---|---|
| `--papier` | `#f3eadf` | Grund der Anwendung | |
| `--papier-hell` | `#fbf6ee` | Karten, Kopfleiste, Eingabefelder (neu) | |
| `--papier-warm` | `#fae1b8` | Tafel und Schilder der Übersicht, Hover | |
| `--pfirsich` | `#fadbbc` | Flächen, Zitate | |
| `--flieder` | `#dcd1d9` | Trennflächen | |
| `--linie` | `#d9cbb8` | feine Trennlinien, nie einziges Merkmal (neu) | 1,3 |
| `--tinte` | `#1b3468` | Überschriften, Links, Menü | 10,2 auf Papier, 6,7 auf Gold |
| `--text` | `#2b2320` | Fließtext | 12,9 auf Papier |
| `--text-leise` | `#6b5d55` | Nebenangaben (neu) | 5,3 auf Papier |
| `--gold` | `#e5bb56` | aktiver Zustand, Hauptknopf | nur als Fläche |
| `--gold-rand` | `#bf9746` | Zierrahmen der Übersicht | 2,3, nie für Schrift |
| `--gold-tief` | `#7d5a1c` | kleine Goldschrift, Fokusrahmen | 5,3 auf Papier |
| `--fehler` | `#a3271c` | Fehlermeldungen (neu) | 6,2 auf Papier |
| `--erfolg` | `#3d6a3a` | Bestätigungen (neu) | 5,3 auf Papier |

**Bereiche.** Jede Seite setzt `data-bereich`, daraus folgen `--akzent` und `--akzent-zart`. Der Akzent ist Strich, Markierung und Motivfarbe, nie Schriftfarbe. Auf der zarten Fläche steht Schrift in Tinte oder Text.

| Bereich | `--akzent` | `--akzent-zart` | Tinte auf zart |
|---|---|---|---|
| Impuls | `#e66835` | `#f1d3c0` | 8,5 |
| Strömung | `#3263ac` | `#d0d2d6` | 8,0 |
| Bewegung | `#6b4a5d` | `#dbcdc8` | 7,8 |
| Wahrheit | `#887cc1` | `#e0d6da` | 8,5 |
| Evangelium | `#fbda88` | `#f4e7cf` | 9,9 |

Das Gelb des Evangeliums ist auf Papier kaum zu sehen (Kontrast 1,1), das Orange des Impulses liegt mit 2,8 knapp unter der Grenze von 3. Aktive Einträge sind deshalb immer zusätzlich durch `--akzent-zart` und einen Strich in Tinte erkennbar.

Die zwölf Zeichenfarben (z. B. Krebs `#ffc042`, Stier `#887cc1`, Schütze `#80bac9`) kommen aus den fertigen Assets.

### Schrift

Die ragapp hatte vier Schriften mit festen Rollen. Special Elite übernimmt die Rolle von Cinzel (Überschriften), die anderen drei bleiben, wie sie waren:

| Rolle | Schrift | Größe | In ragapp |
|---|---|---|---|
| Überschriften, Menüpunkte, Schilder | **Special Elite** | 14 bis 64 px | Cinzel |
| Originaltexte: Zitate, Leser, Werktitel | **Cormorant Garamond**, auch kursiv | 20 bis 24 px, Zeilenhöhe 1,5 | ebenso |
| Eigene Texte, Texte von Philo, Eingaben | **Lora**, auch kursiv und fett | 17 px am Handy, 18 px ab Tablet, Zeilenhöhe 1,6 | ebenso |
| Kleine Beschriftungen: Brotkrumen, Knöpfe, Datum, Ort, Filter | **Marcellus** | 13 bis 16 px | ebenso |

- So ist auf einen Blick erkennbar, was Original ist (Cormorant Garamond) und was darüber geschrieben wurde (Lora).
- Cormorant Garamond wirkt klein und steht deshalb nie unter 20 px. Für Bedienelemente wird sie nicht verwendet.
- Marcellus und Special Elite haben nur einen Schnitt. Hervorhebung geschieht dort über Farbe und Fläche, nie über künstliches Fett.
- Source Serif 4 entfällt.
- Alle vier liegen als WOFF2 auf der eigenen Seite, ohne Abruf bei Google. Vorgeladen werden nur Special Elite und Lora.

### Maße

- Abstände: 4, 8, 12, 16, 24, 32, 48, 64, 96 px
- Textbreite: höchstens 66 Zeichen
- Radien: 8 px für Karten, Knöpfe und Felder; 24 px und voll rund nur auf der Übersicht
- Schatten: in der Anwendung keine, Flächen trennen sich durch Farbe und Linie
- Bewegung: 200 ms für Bedienung, 600 ms für den Wechsel auf der Übersicht

### Bausteine

| Ebene | Baustein | Aufgabe |
|---|---|---|
| Übersicht | `Buehne`, `Punkt`, `Tafel` | Bild, Links mit Schild, Goldmenü |
| Rahmen | `Kopfleiste`, `Bereichsleiste`, `Seitenspalte`, `Brotkrumen`, `Fusszeile` | Navigation der Anwendung |
| Anordnung | `Karte`, `Zeitleiste`, `Kreis`, `Liste` | Startseiten der Bereiche |
| Text | `Textkoerper`, `Zitat`, `Quellen`, `Nachbarn` | Lesen |
| Bedienung | `Knopf`, `Feld`, `Auswahl`, `Reiter`, `Meldung` | Suche und Ansichten |

Jeder Baustein hat die Zustände normal, Hover, Fokus, aktiv und gesperrt. Eine interne Seite `/muster/` zeigt alle, sie wird nicht veröffentlicht.

## 8. Dateistruktur

Mit `+` markiert ist, was noch kommt.

```
menschenwissenschaft.de/
├── design/                       Entwürfe
│   └── assets/                   Ebenen, layout.json, Schrift (wird direkt verwendet)
├── docs/plan.md
├── public/favicon.svg
├── scripts/korpus.mjs            Werkliste aus Philos Leser übernehmen
├── src/
│   ├── components/
│   │   ├── uebersicht/           Buehne
│   │   ├── rahmen/               Kopfleiste, Punktliste, Marke, Zeichen, Pfeil
│   │   ├── bereich/              Medaillons, Zeitleiste, Kreis, Evangelien
│   │   └── Korpus.astro
│   ├── ansichten/              + interaktive Ansichten, auch als MCP-App nutzbar
│   ├── content/                  impuls/ stroemung/ bewegung/ wahrheit/ evangelium/ seiten/
│   ├── data/
│   │   ├── bereiche.ts           Menü, Punkte, Unterseiten, Namen
│   │   ├── buehne.ts             layout.json → Bilder und Positionen
│   │   ├── motive.ts             kleines Motiv je Punkt
│   │   └── korpus.json           erzeugt
│   ├── layouts/                  Basis, Anwendung, Text
│   ├── pages/                    index, [bereich]/index, [...pfad], 404, suche (+), muster (+)
│   ├── scripts/buehne.ts         Umschalten, Adresse
│   ├── styles/                   tokens, basis, uebersicht, anwendung, bereich, text
│   └── content.config.ts         Schema der Textköpfe
├── astro.config.mjs
└── package.json
```

Trennung: `content/` enthält, was du schreibst, `bereiche.ts`, was wie heißt, `layout.json`, wo es im Bild liegt, `tokens.css`, wie es aussieht. Übersicht und Anwendung teilen nur `tokens.css`, `basis.css` und `bereiche.ts`. Das Schreiben erklärt die `README.md`.

## 9. Technik

- **CSS:** eigenes CSS mit Tokens, kein Framework. Es gibt wenige, sehr eigene Bausteine.
- **Seiten:** Jede Seite ist fertiges HTML mit eigener Adresse. Eine reine Ein-Seiten-App wäre schlechter auffindbar und ohne JavaScript leer.
- **JavaScript:** ein kleines Skript für die Übersicht und die Suche auf ihrer Seite. Interaktive Ansichten werden als Astro-Inseln mit React geladen, nur dort, wo sie gebraucht werden. React deshalb, weil Philos Leser und seine MCP-App schon damit gebaut sind.
- **Seitenwechsel:** normale Links, dazu sanfte Übergänge des Browsers (View Transitions), wo er sie kann.
- **Bilder:** WebP aus `design/assets`. `<picture>` wählt das Format, sodass nur eines geladen wird.
- **Suche:** Pagefind. Der Index entsteht beim Build und läuft im Browser.
- **Sitemap, Canonical, Open Graph:** automatisch aus den Textköpfen.
- **Philo:** Zunächst führen Links zum Leser auf `lesen.ragxxx.com`. Sollen Texte später innerhalb der Anwendung erscheinen, ruft eine Ansicht die öffentliche Philo-API ab. Dafür muss ragrun die Domain freigeben (CORS), und die Datenschutzerklärung muss den Dienst nennen.

### Ziele

| Ziel | Wert |
|---|---|
| Bilder der Übersicht im Ruhezustand | höchstens 500 KB am Handy (derzeit rund 920 KB) |
| Bilder einer Textseite | höchstens 50 KB |
| JavaScript auf Übersicht und Textseiten | höchstens 15 KB komprimiert |
| Größtes Element sichtbar (LCP, mobil) | unter 2,5 s |
| Layoutverschiebung (CLS) | unter 0,05 |
| Barrierefreiheit | WCAG 2.2 AA |

### Barrierefreiheit

- Die Punkte sind eine Liste echter Links in sinnvoller Reihenfolge, der Strom z. B. chronologisch.
- Alle Menüs sind mit Tastatur bedienbar, der aktive Eintrag trägt `aria-current`.
- Die Anwendung beginnt mit einem Sprunglink „Zum Inhalt“.
- Der Bereichswechsel auf der Übersicht wird Screenreadern angesagt.
- Die Bildebenen sind für Screenreader ausgeblendet, die Namen der Punkte stehen als Text da.
- Bei 200 % Zoom bleibt alles bedienbar; Übersicht und Anwendung wechseln dann in den passenden Aufbau.

### Veröffentlichung

- `pruefen.yml` bei jedem Pull Request: Typen, Build, Links, Playwright mit Bildschirmfotos aller Prüfgrößen, axe.
- `veroeffentlichen.yml` bei Push auf `main`: Build und Auslieferung über die offizielle Pages-Action.
- Vor der Domain-Umstellung liegt die Seite unter einem Unterpfad von `github.io`. Alle Links nutzen deshalb den `base`-Wert aus der Konfiguration.
- GitHub Pages erlaubt keine eigenen HTTP-Header. Für diese Seite ist das unkritisch.

## 10. Recht und Transparenz

- Impressum und Datenschutzerklärung vor dem Start. Die Datenschutzerklärung nennt GitHub als Hoster, der Zugriffsdaten verarbeitet.
- Keine Cookies, keine Statistik, keine fremden Einbettungen, daher voraussichtlich kein Cookie-Banner.
- Philo von Freisinn erscheint mit fotorealistischem Porträt. Die Seite sagt deutlich, dass Philo eine KI ist.
- Rechte an Buchumschlägen (Medaillon „Die Werke“) und an längeren Zitaten klären.

## 11. Etappen

| Etappe | Inhalt | Stand |
|---|---|---|
| **1 Leerseiten** | Gerüst, Übersicht in allen Formaten, alle Textdateien, einfaches Textlayout | gebaut |
| **2 Anwendung** | Rahmen, Designsystem, Schriften, Startseiten der Bereiche, neues Verhalten der Übersicht | gebaut, wartet auf deine Durchsicht |
| **3 Texte** | laufend; Typografie an den ersten zwei echten Texten feinstellen | offen |
| **4 Philo** | Installationsanleitung je Programm, mit jedem Programm durchgespielt | offen |
| **5 Ansichten** | je Bereich, abgestimmt mit der jeweiligen MCP-App | offen, braucht deren Beschreibung |
| **6 Feinschliff** | sanfte Bewegung der Ebenen, kleinere Handy-Bilder, Vorschaubild, Favicon | offen |
| **7 Start** | Suche, Impressum, Datenschutz, automatische Tests, GitHub Pages, Domain | offen |

### Abweichungen beim Bau von Etappe 2

- An der Stelle der Suche steht in der Kopfleiste vorerst nur Philo. Die Suche kommt mit Etappe 7, vorher gäbe es nichts zu finden.
- Logo, Favicon und die fünf Zeichen der Handy-Leiste sind einfache, selbst gezeichnete Platzhalter, bis Assets da sind.
- Die Seite `/muster/` und die Bausteine für Bedienung entstehen mit der ersten interaktiven Ansicht. Bisher verwendet sie keine Seite.
- Überschriften der Anwendung haben feste Größen je Gerätebreite statt fließender.
- Geprüft wird mit dem Skill Impeccable, installiert in `.claude/`. Sein einziger Einwand, der cremefarbene Grund, ist als bewusste Ausnahme eingetragen: Er stammt aus dem Bild.

## 12. Offene Fragen

1. Bekommt Johanna von Mittendurch in der Strömung eine eigene Seite, wie Philo im Impuls? Und wer gehört später zu Bewegung, Wahrheit und Evangelium?
2. Sollen die Korpustexte auf `lesen.ragxxx.com` bleiben oder später innerhalb der Anwendung erscheinen? Vorschlag: erst verlinken, dann als erste Ansicht übernehmen.
3. Wie bekommt man ein Konto für das MCP (`https://philo.menschenwissenschaft.de/mcp`)?
