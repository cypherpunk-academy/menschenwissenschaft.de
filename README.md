# menschenwissenschaft.de

Webseite mit gemalter Bühne (Astro). Der Plan steht in `docs/plan.md`.

```bash
npm install
npm run dev      # http://localhost:4321, lädt bei Änderungen neu
npm run build    # prüft alles und baut nach dist/
```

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

Bei `status: leer` steht auf der Seite „Dieser Text wird noch geschrieben.“

## Wo was liegt

| Was | Wo |
|---|---|
| Texte | `src/content/` |
| Menü, Punkte und ihre Namen | `src/data/bereiche.ts` |
| Bilder und Positionen | `design/assets/` mit `layout.json`, wird direkt verwendet |
| Farben und Schriften | `src/styles/tokens.css` |
| Werkliste des Korpus | `npm run korpus` (holt den Katalog von lesen.ragxxx.com) |
