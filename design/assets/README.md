# Assets Menschenwissenschaft

Alle Motive der 6 Designseiten als einzelne, transparente Ebenen. `vorschau.html` im Browser öffnen: Format und Zustand wählen oder direkt auf das Menü klicken.

## Ordner

| Ordner | Inhalt |
|---|---|
| `formate/<format>/` | Himmel, Strom, Rauch und Menschen, für jedes Format eigens komponiert (WebP). `komplett-*.webp` sind fertige Hintergründe ohne Titel, Logos, Schilder und Menü, z. B. als Fallback |
| `elemente/` | Bewegliche Einzelteile, in allen Formaten dieselben Dateien: Tierkreiszeichen (kräftig und `-hell`), Medaillons, Logos, Kugeln, Lichter, Rose, Blume, Ringe, Figuren |
| `ui/` | Menü (Rahmen, Markierung, Texte getrennt), Titel, Schilder und Medaillon-Schriften als SVG |
| `schrift/` | Special Elite (Apache-Lizenz 2.0) für echten HTML-Text |
| `master/` | Verlustfreie PNGs in Originalgröße 2576 x 1438 zur Weiterbearbeitung |
| `layout.json` | Position, Größe, Reihenfolge und Zustände jeder Ebene je Format |

## Formate

| Format | Pixel | Menü |
|---|---|---|
| Web groß | 2560 x 1440 | rechts |
| Web normal | 1920 x 1080 | rechts |
| Tablet quer | 2360 x 1640 | rechts |
| Tablet hoch | 1640 x 2360 | Leiste unten |
| Smartphone quer | 2532 x 1170 | rechts |
| Smartphone hoch | 1170 x 2532 | Feld unten |

## layout.json

Die Reihenfolge in `ebenen` ist die Stapelfolge (hinten zuerst). `x`, `y`, `w`, `h` sind Pixel bezogen auf `breite` x `hoehe`. `zustaende` nennt die Seiten, auf denen die Ebene sichtbar ist: `start`, `impuls`, `stroemung`, `bewegung`, `wahrheit`, `evangelium`. `gruppe` fasst zusammen, was sich gemeinsam bewegen soll. `glas` markiert den Menürahmen (Hintergrund per `backdrop-filter` weichzeichnen), `klick` und `flaeche` die Menüpunkte.

Goldschein und Schatten sind nicht in die Bilder eingerechnet, sondern CSS (`drop-shadow`), damit sie sich mitbewegen und animieren lassen. Beispiele stehen in `vorschau.html`.

`vorschau-daten.js` ist eine Kopie von `layout.json`, damit die Vorschau ohne Webserver läuft. Nach Änderungen an `layout.json` beide angleichen.
