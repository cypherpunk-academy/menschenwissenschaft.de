/**
 * Übersetzt design/assets/layout.json in Bilder und CSS-Positionen.
 * Jede Ebene steht nur einmal im HTML; die Positionen je Format kommen aus Media Queries.
 */
import layoutJson from '../../design/assets/layout.json';
import { bereiche, type Punkt } from './bereiche';

interface Ebene {
  id: string; src: string; x: number; y: number; w: number; h: number;
  zustaende: string[]; gruppe: string;
}
interface Layout { breite: number; hoehe: number; ebenen: Ebene[] }
const layout = layoutJson as unknown as Record<string, Layout>;

const dateien = import.meta.glob<string>('../../design/assets/{formate,elemente}/**/*.webp', {
  query: '?url', import: 'default', eager: true,
});
const url = (src: string) => {
  const u = dateien[`../../design/assets/${src}`];
  if (!u) throw new Error(`Bild fehlt: design/assets/${src}`);
  return u;
};

const WEB = 'web-2560x1440';
/** Spezifische Formate zuerst; was auf keins passt, bekommt das Web-Format. `hoehe` schneidet leeren Bildrand ab. */
export const formate = [
  { id: 'smartphone-hoch-1170x2532', media: '(max-aspect-ratio: 1/1) and (max-width: 599px)', hoehe: 1965 },
  { id: 'tablet-hoch-1640x2360', media: '(max-aspect-ratio: 1/1) and (min-width: 600px)' },
  { id: 'smartphone-quer-2532x1170', media: '(min-aspect-ratio: 1/1) and (max-height: 499px)' },
  { id: 'tablet-quer-2360x1640', media: '(min-aspect-ratio: 1/1) and (max-aspect-ratio: 155/100) and (min-height: 500px)' },
] as { id: string; media: string; hoehe?: number }[];

/** In HTML nachgebaut oder für einen Bereich, der noch nicht existiert. */
const alsHtml = new Set(['menue', 'schilder', 'titel', 'himmel']);
const aktiv = new Set<string>(['start', ...bereiche.map((b) => b.id)]);

function bild(e: Ebene) {
  const jeFormat = e.src.startsWith('formate/');
  return {
    id: e.id,
    gruppe: e.gruppe,
    zustaende: e.zustaende.filter((z) => aktiv.has(z)),
    src: url(e.src),
    srcset: jeFormat ? `${url(e.src.replace(WEB, 'web-1920x1080'))} 1920w, ${url(e.src)} 2560w` : undefined,
    quellen: jeFormat ? formate.map((f) => ({ media: f.media, srcset: url(e.src.replace(WEB, f.id)) })) : [],
  };
}

const web = layout[WEB]!;
export const himmel = web.ebenen.filter((e) => e.gruppe === 'himmel').map(bild);
export const ebenen = web.ebenen
  .filter((e) => !alsHtml.has(e.gruppe) && !e.id.startsWith('schrift-'))
  .map(bild)
  .filter((e) => e.zustaende.length > 0);

const r = (n: number) => Math.round(n * 1000) / 1000;

function regeln(id: string, hoehe?: number): string {
  const L = layout[id]!;
  const B = L.breite;
  const H = hoehe ?? L.hoehe;
  const hol = (name: string) => {
    const e = L.ebenen.find((x) => x.id === name);
    if (!e) throw new Error(`Ebene „${name}“ fehlt in layout.json (${id})`);
    return e;
  };
  const x = (n: number) => `${r((n / B) * 100)}%`;
  const y = (n: number) => `${r((n / H) * 100)}%`;
  const cqw = (n: number) => `${r((n / B) * 100)}cqw`;
  const box = (e: { x: number; y: number; w: number; h: number }) =>
    `left:${x(e.x)};top:${y(e.y)};width:${x(e.w)};height:${y(e.h)}`;
  const css: string[] = [];

  css.push(`.szene{--verhaeltnis:${r(B / H)}}`);
  for (const e of ebenen) css.push(`#e-${e.id}{${box(hol(e.id))}}`);

  const titel = hol('titel');
  css.push(`.titel{left:${x(titel.x)};top:${y(titel.y)};width:${x(titel.w)};font-size:${cqw(titel.w * 0.151)}}`);
  const m = hol('menue-rahmen');
  css.push(`.menue{--links:${x(m.x)};--mitte:${y(m.y + m.h / 2)};--breite:${x(m.w)};--schrift:calc(var(--bw) * ${r(m.w / B * 0.088)})}`);

  const hoch = B < H;
  const flach = id.startsWith('smartphone-quer');
  const ring = hol('ringe');
  const mitteX = ring.x + ring.w / 2;
  for (const b of bereiche) for (const p of b.punkte) css.push(...punkt(b.id, p));

  function punkt(bereich: string, p: Punkt): string[] {
    const z = hol(p.ziel);
    const zx = z.x + z.w / 2;
    const zy = z.y + z.h / 2;
    const sel = `#p-${bereich}-${p.slug}`;
    const aus = [`${sel} .ziel{left:${x(zx)};top:${y(zy)};width:${x(z.w)};height:${y(z.h)}}`];
    let sx: number, sy: number, anker: 'links' | 'rechts' | 'mitte' | 'unter' | 'ueber';
    if (p.ebene) {
      const s = hol(p.ebene);
      sy = s.y + s.h / 2;
      if (s.x >= zx) { anker = 'links'; sx = s.x; }
      else if (s.x + s.w <= zx) { anker = 'rechts'; sx = s.x + s.w; }
      else { anker = 'mitte'; sx = s.x + s.w / 2; }
      aus.push(`${sel} .schild{font-size:max(12px,${cqw(s.h * 0.5)})}`);
    } else if (hoch || (p.bogen && !flach)) {
      // Name unter dem Zeichen; der Krebs ganz oben trägt ihn darüber, weil die Nachbarn sonst anstoßen
      const oben = p.ziel === 'zeichen-krebs';
      anker = oben ? 'ueber' : 'unter'; sx = zx; sy = oben ? z.y : z.y + z.h * (p.ziel === 'zeichen-steinbock' ? 1.15 : 1);
    } else {
      // Querformat: Name außen neben dem Zeichen, oben und unten gesondert
      const d = z.w / 2 + B * 0.004;
      sy = zy;
      if (Math.abs(zx - mitteX) < z.w / 2) {
        const oben = zy < ring.y + ring.h / 2;
        if (oben) { anker = p.bogen ? 'ueber' : 'mitte'; sx = zx; sy = p.bogen ? z.y : z.y - H * 0.012; }
        else if (p.bogen) { anker = 'unter'; sx = zx; sy = z.y + z.h; }
        else { anker = 'links'; sx = zx + d * 0.8; sy = z.y + z.h * 0.86; }
      } else if (zx < mitteX) { anker = 'rechts'; sx = zx - d; }
      else { anker = 'links'; sx = zx + d; }
      aus.push(`${sel} .schild{font-size:max(12px,${cqw(B * 0.0098)})}`);
    }
    const v = { links: '0,-50%', rechts: '-100%,-50%', mitte: '-50%,-50%', unter: '-50%,2px', ueber: '-50%,calc(-100% - 2px)' }[anker];
    aus.push(`${sel} .schild{left:${x(sx)};top:${y(sy)};transform:translate(${v})}`);
    return aus;
  }
  return css.join('');
}

/** Wo das Fenster höher oder breiter ist als das Bild, läuft der gemalte Rand weich aus. */
function raender(id: string, media: string): string {
  const { breite, hoehe } = layout[id]!;
  const v = `${breite}/${hoehe}`;
  const maske = (m: string) => `.bilder{mask-image:linear-gradient(${m})}`;
  return `@media ${media}(max-aspect-ratio:${v}){.szene{align-items:end}${maske('transparent,#000 7%')}}` +
    `@media ${media}(min-aspect-ratio:${v}){${maske('90deg,transparent,#000 4%,#000 96%,transparent')}}`;
}

const zustandsregeln = [...aktiv]
  .map((z) => `[data-zustand=${z}] .z-${z}`)
  .join(',') + '{opacity:1;visibility:visible}';

export const buehnenCss =
  regeln(WEB) + raender(WEB, '') +
  formate.map((f) =>
    `@media ${f.media}{.bilder{mask-image:none}${regeln(f.id, f.hoehe)}}` + (f.hoehe ? '' : raender(f.id, `${f.media} and `)),
  ).join('') + zustandsregeln;
