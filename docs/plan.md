# Plan: menschenwissenschaft.de

Stand: 29. Dezember 2026. Grundlage: Entwürfe und Assets in `design/` und die Antworten von Michael.

**Gebaut:** Bühne in allen Formaten, 33 Textdateien zum Füllen, Textlayout. **Noch nicht gebaut:** Suche, Veröffentlichung.

## 1. Entscheidungen

| Thema | Entscheidung |
|---|---|
| Kern | Eine gemalte Bühne mit fünf Bereichen. Jeder Punkt auf der Bühne führt zu einer eigenen Textseite. |
| Technik | Astro, Texte in Markdown/MDX, TypeScript, npm |
| Hosting | GitHub Pages, aber noch keine Veröffentlichung |
| Handy | Eigenes Bühnenbild im Hochformat |
| Die Wahrheit | Zwölf Seiten zu den zwölf Weltanschauungen |
| Die Bewegung | Kommt später und steht noch nicht im Menü. Die Bilder dafür sind vorhanden. |
| Philo von Freisinn | Seite mit Unterseiten zum Korpus (Werkliste aus dem öffentlichen Katalog von Philos Leser, jedes Werk führt zum Text auf `lesen.ragxxx.com`) und zur Installation des MCP |
| MCP-Anleitung | Alle Programme mit MCP-Apps, dazu solche, für die man konvertieren kann, z. B. Kimi |
| Start der Seite | Ruhezustand, kein Bereich gewählt |
| Suche | Zum Start, ohne Server; sinnvoll erst mit Texten |
| Nicht im Umfang | Weitere Sprachen, Chat auf der Seite, Audio, Nutzerkonten, Formulare, Dunkelmodus |
| Texte | Werden noch entworfen. Erster Schritt sind Leerseiten. |

## 2. Seitenstruktur

```
/                                   Bühne im Ruhezustand
/impuls/                            Bühne, Medaillons leuchten
  /impuls/die-werke/
  /impuls/die-kernpunkte/
  /impuls/soziale-gesundheit/
  /impuls/philo-von-freisinn/       Vorstellung, Zugang zum Korpus
    /impuls/philo-von-freisinn/korpus/
    /impuls/philo-von-freisinn/installation/
  /impuls/die-philosophie-der-freiheit/
  /impuls/erneuerung-des-sozialen/
/stroemung/                         Bühne, Strom leuchtet blau
  /stroemung/parsifal/
  /stroemung/johanna-von-orleans/
  /stroemung/lessing-goethe-schiller/
  /stroemung/hegel-fichte-schelling/
  /stroemung/novalis-nietzsche/
  /stroemung/arbeiter-bewegung/
  /stroemung/open-source-kultur/
/wahrheit/                          Bühne, Tierkreis leuchtet
  /wahrheit/<weltanschauung>/       zwölfmal, siehe unten
/evangelium/                        Bühne in Gold, vier Rosen
  /evangelium/lukas/  markus/  johannes/  matthaeus/
/suche/  /impressum/  /datenschutz/  /404
```

Das sind 29 Punkte plus Korpus und Installation. Die drei hellen Kugeln oben rechts im Strom bleiben namenlos und sind nicht anklickbar.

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

Die Anordnung richtet sich nach dem Seitenverhältnis der Fläche, nicht nach dem Gerätenamen.

| Format | Bedingung | Aufbau |
|---|---|---|
| Web | alles Übrige | Menütafel rechts im Bild |
| Tablet quer | Querformat bis 1,55, ab 500 px Höhe | wie Web, eigene Komposition |
| Tablet hoch | Hochformat ab 600 px Breite | Menüleiste unten |
| Smartphone quer | Querformat unter 500 px Höhe | Menü rechts, Namen neben den Medaillons |
| Smartphone hoch | Hochformat unter 600 px Breite | Menü als festes Feld (2 × 2) unten, Namen unter den Zeichen |

- **Zwischengrößen:** Ist das Fenster höher oder breiter als das Bild, füllt der Himmel die Fläche und die übrigen Motive laufen weich aus.
- **Berührungsflächen:** mindestens 44 × 44 px.
- **Kein Hover als Voraussetzung:** Alle Namen sind immer sichtbar.
- **Höhe:** `100svh` statt `100vh`, dazu `safe-area-inset`.

Geprüft in Chrome: 360×640, 390×700, 844×390, 820×1180, 1180×820, 1440×900, 2100×900. Noch offen: echte Geräte. Zielbrowser: Safari auf iOS und macOS, Chrome, Firefox, Edge, jeweils die letzten zwei Versionen.

## 4. Die Bühne

### Prinzip

Grundlage ist die Lieferung in `design/assets`: einzelne Ebenen und eine `layout.json` mit allen Positionen für sechs Formate. Die Seite liest beides direkt. Eine neue Lieferung mit denselben Namen wirkt nach dem nächsten Bauen ohne weitere Änderung.

- Jede Ebene steht nur einmal im HTML. Die Position je Format kommt aus CSS Media Queries, erzeugt in `src/data/buehne.ts`.
- **Schrift ist immer HTML.** Die gelieferten Schrift-SVGs für Titel, Schilder, Menü und Medaillons werden nicht gebraucht. Sie wiegen zusammen über 2 MB und sind nicht vorlesbar.
- Fehlt ein Bild, eine Ebene oder eine Textdatei, bricht der Build mit einer klaren Meldung ab.

### Verhalten

1. `/`, `/impuls/`, `/stroemung/`, `/wahrheit/` und `/evangelium/` sind echte HTML-Seiten. Ohne JavaScript funktioniert alles als normale Navigation.
2. Mit JavaScript blendet ein Klick im Menü um und setzt die Adresse. Die Zurück-Taste funktioniert.
3. Ein zweiter Klick auf den aktiven Bereich führt zurück in den Ruhezustand.
4. Überblendung 600 ms, bei `prefers-reduced-motion` sofort.

## 5. Assets

Vorhanden und verwendet: Himmel, Strom, Rauch und Menschen je Format, Tierkreis, Medaillons, Logos, Kugeln, Lichter, Rosen, Blume, Ringe, Figuren, Special Elite.

Noch offen:

| Asset | Wofür |
|---|---|
| Vorschaubild 1200 × 630 mit Titel | geteilte Links |
| Favicon-Motiv, bei 16 px erkennbar | Browser-Tab |
| Kopfstreifen je Bereich, 3:1 | Textseiten; bis dahin Ausschnitte der Bühne |
| Kleinere Fassungen für das Handy | Der Ruhezustand lädt dort rund 920 KB Bilder, siehe Ziele |

## 6. Designsystem

### Haltung

Gemaltes Papier, Gold als Zeichen für „aktiv“, Tintenblau für Schrift. Die Bühne darf reich sein, die Textseiten sind ruhig: Der Text ist dort die Hauptsache.

### Farben

Aus den Entwürfen gemessen, Kontraste berechnet:

| Token | Wert | Verwendung | Kontrast |
|---|---|---|---|
| `--papier` | `#f3eadf` | Grundfläche | |
| `--papier-warm` | `#fae1b8` | Tafel, Schilder | |
| `--pfirsich` | `#fadbbc` | Flächen, Zitate | |
| `--flieder` | `#dcd1d9` | Trennflächen | |
| `--tinte` | `#1b3468` | Titel, Links, Menü | 10,2 auf Papier, 6,7 auf Gold |
| `--text` | `#2b2320` | Fließtext | 12,9 auf Papier |
| `--gold` | `#e5bb56` | aktiver Zustand, Fläche | nur als Fläche |
| `--gold-rand` | `#bf9746` | Zierrahmen | 2,3, nie für Schrift |
| `--gold-tief` | `#7d5a1c` | kleine Goldschrift, Fokusrahmen | 4,9 auf Papier warm |

Jeder Bereich bekommt einen Akzent für Linien und Kopfstreifen, nicht für Fließtext:

| Impuls | Strömung | Bewegung | Wahrheit | Evangelium |
|---|---|---|---|---|
| `#e66835` | `#3263ac` | `#6b4a5d` | `#887cc1` | `#fbda88` |

Die zwölf Zeichenfarben (z. B. Krebs `#ffc042`, Stier `#887cc1`, Schütze `#80bac9`) werden beim Bau aus den fertigen Assets übernommen.

### Schrift

| Rolle | Schrift | Größe |
|---|---|---|
| Titel, Menü, Schilder | **Special Elite** (die Schrift der Entwürfe, Apache-Lizenz 2.0) | 14 bis 64 px, fließend mit `clamp()` |
| Fließtext | **Source Serif 4** (Vorschlag, freie Lizenz) | 18 px am Handy, 20 px ab Tablet, Zeilenhöhe 1,6 |

Special Elite ist für lange Texte zu unruhig, daher die zweite Schrift. Ihr fehlt nur das große ẞ. Beide Schriften liegen als WOFF2 auf der eigenen Seite, ohne Abruf bei Google.

### Maße

- Abstände: 4, 8, 12, 16, 24, 32, 48, 64, 96 px
- Textbreite: höchstens 66 Zeichen
- Radien: 8 px für Karten, 24 px für die Tafel, voll rund für Schilder
- Schatten: ein weicher Goldschatten für schwebende Flächen, sonst keine
- Bewegung: 200 ms für Bedienung, 600 ms für Bühnenwechsel

### Bausteine

| Baustein | Aufgabe |
|---|---|
| `Buehne` | Bild, Überblendung, Moduswahl |
| `Punkt` | Link mit Schild; Varianten Kugel, Medaillon, Zeichen, Rose |
| `Menue` | Goldtafel, Leiste oder festes Feld, je nach Format |
| `Kopfstreifen` | Motiv des Bereichs über dem Text, führt zurück zur Bühne |
| `Textkoerper` | Typografie für Absätze, Listen, Zwischentitel |
| `Zitat`, `Quellen` | Zitat mit Beleg, nummerierte Quellenliste |
| `Nachbarn` | Vorheriger und nächster Punkt im selben Bereich |
| `Suchfeld`, `Fusszeile` | Suche, Impressum, Datenschutz |

### Textseite

Kopfstreifen, Bereichsname, Titel, optional Einleitung, Text, Quellen, Nachbarn, Fußzeile. Das Menü ist oben als schmale Leiste erreichbar, am Handy unten wie auf der Bühne. Bei „Wahrheit“ zeigt ein kleiner Tierkreis, wo man steht.

## 7. Dateistruktur

```
menschenwissenschaft.de/
├── design/                       Entwürfe
│   └── assets/                   Ebenen, layout.json, Schrift (wird direkt verwendet)
├── docs/plan.md
├── scripts/korpus.mjs            Werkliste aus Philos Leser übernehmen
├── src/
│   ├── components/               Buehne, Korpus
│   ├── content/                  impuls/ stroemung/ wahrheit/ evangelium/ seiten/
│   ├── data/
│   │   ├── bereiche.ts           Menü, Punkte, Namen
│   │   ├── buehne.ts             layout.json → Bilder und Positionen
│   │   └── korpus.json           erzeugt
│   ├── layouts/                  Basis, Text
│   ├── pages/                    index, [bereich]/index, [...pfad]
│   ├── scripts/buehne.ts         Umschalten, Adresse
│   ├── styles/                   tokens, basis, buehne, text
│   └── content.config.ts         Schema der Textköpfe
├── astro.config.mjs
└── package.json
```

Trennung: `content/` enthält, was du schreibst, `bereiche.ts`, was wie heißt, `layout.json`, wo es liegt, `tokens.css`, wie es aussieht. Das Schreiben erklärt die `README.md`.

## 8. Technik

- **CSS:** eigenes CSS mit Tokens, kein Framework. Es gibt wenige, sehr eigene Bausteine.
- **JavaScript:** ein kleines Skript für die Bühne, sonst nur die Suche auf ihrer Seite. Kein React.
- **Bilder:** WebP aus `design/assets`. `<picture>` wählt das Format, sodass nur eines geladen wird.
- **Suche:** Pagefind. Der Index entsteht beim Build und läuft im Browser.
- **Sitemap, Canonical, Open Graph:** automatisch aus den Textköpfen.
- **Philo:** Links zum Korpus und Installationsanleitung sind statischer Text. Die Seite selbst ruft keinen Philo-Dienst auf.

### Ziele

| Ziel | Wert |
|---|---|
| Bilder im Ruhezustand | höchstens 500 KB am Handy (derzeit rund 920 KB) |
| JavaScript auf der Bühne | höchstens 15 KB komprimiert |
| Größtes Element sichtbar (LCP, mobil) | unter 2,5 s |
| Layoutverschiebung (CLS) | unter 0,05 |
| Barrierefreiheit | WCAG 2.2 AA |

### Barrierefreiheit

- Die Punkte sind eine Liste echter Links in sinnvoller Reihenfolge, der Strom z. B. chronologisch.
- Das Menü ist mit Tastatur bedienbar, der aktive Bereich trägt `aria-current`.
- Der Bereichswechsel wird Screenreadern angesagt.
- Die Bildebenen sind für Screenreader ausgeblendet, die Namen der Punkte stehen als Text da.
- Bei 200 % Zoom bleibt alles bedienbar; die Bühne wechselt dann in den passenden Modus.

### Veröffentlichung

- `pruefen.yml` bei jedem Pull Request: Typen, Build, Links, Playwright mit Bildschirmfotos aller Prüfgrößen, axe.
- `veroeffentlichen.yml` bei Push auf `main`: Build und Auslieferung über die offizielle Pages-Action.
- Vor der Domain-Umstellung liegt die Seite unter einem Unterpfad von `github.io`. Alle Links nutzen deshalb den `base`-Wert aus der Konfiguration.
- GitHub Pages erlaubt keine eigenen HTTP-Header. Für diese Seite ist das unkritisch.

## 9. Recht und Transparenz

- Impressum und Datenschutzerklärung vor dem Start. Die Datenschutzerklärung nennt GitHub als Hoster, der Zugriffsdaten verarbeitet.
- Keine Cookies, keine Statistik, keine fremden Einbettungen, daher voraussichtlich kein Cookie-Banner.
- Philo von Freisinn erscheint mit fotorealistischem Porträt. Die Seite sagt deutlich, dass Philo eine KI ist.
- Rechte an Buchumschlägen (Medaillon „Die Werke“) und an längeren Zitaten klären.

## 10. Etappen

| Etappe | Inhalt | Stand |
|---|---|---|
| **1 Leerseiten** | Gerüst, Bühne in allen Formaten, alle Textdateien, Textlayout | gebaut, wartet auf deine Durchsicht |
| **2 Texte** | laufend; Typografie an den ersten zwei echten Texten feinstellen | offen |
| **3 Philo** | Installationsanleitung je Programm, mit jedem Programm durchgespielt | offen |
| **4 Feinschliff** | sanfte Bewegung der Ebenen, kleinere Handy-Bilder, Vorschaubild, Favicon | offen |
| **5 Start** | Suche, Impressum, Datenschutz, automatische Tests, GitHub Pages, Domain | offen |

## 11. Offene Fragen

1. Wie bekommt man ein Konto für das MCP (`https://philo.menschenwissenschaft.de/mcp`)?
