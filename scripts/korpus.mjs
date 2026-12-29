// Übernimmt den öffentlichen Katalog von Philos Leser nach src/data/korpus.json.
// Damit steht auf der Korpus-Seite genau das, was dort auch lesbar ist.
// Aufruf: npm run korpus
import { writeFileSync } from 'node:fs';

const API = 'https://api.ragxxx.com/web';
const LESER = 'https://lesen.ragxxx.com';

const hole = async (pfad) => {
  const r = await fetch(API + pfad);
  if (!r.ok) throw new Error(`${pfad}: ${r.status}`);
  return r.json();
};
const buch = (autor) => (w) => ({
  titel: w.title,
  autor: autor.name,
  url: `${LESER}/reihe/${encodeURIComponent(w.id)}`,
});

const { primary, secondary } = await hole('/corpus');
const slugs = [...new Set([...primary, ...secondary].map((a) => a.slug))];
const autoren = await Promise.all(slugs.map((s) => hole(`/authors/${encodeURIComponent(s)}`)));

const buecher = (grundlegend) =>
  autoren.flatMap((a) => a.works.filter((w) => w.is_primary === grundlegend).map(buch(a)));
const reihen = autoren
  .flatMap((a) => a.series)
  .sort((a, b) => a.year_from - b.year_from || a.title.localeCompare(b.title, 'de'))
  .map((r) => ({
    titel: r.title,
    zusatz: [
      r.year_from === r.year_to ? r.year_from : `${r.year_from}–${r.year_to}`,
      r.places.join(', '),
      r.lectures.length === 1 ? '1 Vortrag' : `${r.lectures.length} Vorträge`,
    ].filter(Boolean).join(' · '),
    url: `${LESER}/reihe/${encodeURIComponent(r.id)}`,
  }));

const einzeln = {};
for (const v of autoren.flatMap((a) => a.single_lectures).sort((a, b) => (a.date ?? '').localeCompare(b.date ?? '')))
  (einzeln[v.date?.slice(0, 4) ?? 'Ohne Datum'] ??= []).push({
    titel: v.title,
    zusatz: [v.place, v.date_display].filter(Boolean).join(', '),
    url: `${LESER}/lesen/${v.source_id}/${v.segment_index}`,
  });

const korpus = {
  buecher: [
    { titel: 'Grundlegende Werke', werke: buecher(true) },
    { titel: 'Weitere Bücher und Aufsätze', werke: buecher(false) },
  ],
  reihen,
  einzelvortraege: Object.entries(einzeln).map(([jahr, werke]) => ({ titel: jahr, werke })),
};
writeFileSync(new URL('../src/data/korpus.json', import.meta.url), JSON.stringify(korpus, null, 2) + '\n');
console.log(
  `Bücher: ${korpus.buecher.map((g) => g.werke.length).join(' + ')}, Reihen: ${reihen.length}, ` +
  `Einzelvorträge: ${korpus.einzelvortraege.reduce((n, g) => n + g.werke.length, 0)}`,
);
