# menschenwissenschaft.de

Webanwendung mit fünf Bereichen, das gemalte Bild auf `/` ist der Eingang (Astro). Der Plan steht in `docs/plan.md`.

```bash
npm install
npm run dev      # http://localhost:4321, lädt bei Änderungen neu
npm run build    # prüft alles und baut nach dist/
npm run build:kommt-bald  # nur die öffentliche Kommt-bald-Seite
npm run preview           # gebaute Seite lokal ansehen
```

Lokal liegt die Kommt-bald-Seite unter `/kommt-bald/`. Der öffentliche Bau nimmt nur diese Seite, Impressum, Datenschutz und 404.

## Einen Text schreiben

Jede Seite ist eine Datei unter `src/content/<bereich>/`, zum Beispiel `src/content/wahrheit/idealismus.md`. Unter den Kopf kommt der Text in Markdown:

```yaml
---
titel: Idealismus
status: entwurf        # leer | entwurf | fertig
beschreibung: Ein bis zwei Sätze für Suchmaschinen.   # optional
quellen:                                              # optional
  - text: Der menschliche und der kosmische Gedanke, Vortrag 3
    url: https://…
---
```

Die Einleitung auf der Startseite eines Bereichs steht in `src/content/<bereich>/index.md`. Solange sie leer ist, zeigt die Seite nur die Punkte.

Zitate (`> …`) und Werktitel (`<cite>…</cite>`) erscheinen in der Schrift für Originaltexte.

Bei `status: leer` steht auf der Seite „Dieser Text wird noch geschrieben.“

## Wo was liegt

| Was | Wo |
|---|---|
| Texte | `src/content/` |
| Menü, Punkte und ihre Namen | `src/data/bereiche.ts` |
| Bilder und Positionen | `design/assets/` mit `layout.json`, wird direkt verwendet |
| Rahmen der Anwendung | `src/layouts/Anwendung.astro`, `src/components/rahmen/`, `src/styles/anwendung.css` |
| Startseiten der Bereiche | `src/components/bereich/`, `src/styles/bereich.css` |
| Farben und Schriften | `src/styles/tokens.css` |
| Werkliste des Korpus | `npm run korpus` (holt den Katalog von lesen.ragxxx.com) |
