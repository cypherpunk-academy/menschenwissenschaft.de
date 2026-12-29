/** Kleine Motive aus der Übersicht, mit denen sich ein Punkt in der Anwendung wiedererkennen lässt. */
import layoutJson from '../../design/assets/layout.json';
import type { Bereich, Punkt } from './bereiche';

const dateien = import.meta.glob<string>('../../design/assets/elemente/{medaillon,zeichen,kugel,rose}*.webp', {
  query: '?url', import: 'default', eager: true,
});
export function element(name: string): string {
  const u = dateien[`../../design/assets/elemente/${name}.webp`];
  if (!u) throw new Error(`Bild fehlt: design/assets/elemente/${name}.webp`);
  return u;
}
export const motiv = (bereich: Bereich['id'], p: Punkt) =>
  element(bereich === 'stroemung' ? 'kugel-gold' : p.ziel);

/** Richtung eines Tierkreiszeichens vom Mittelpunkt aus, wie im Bild (x und y von -1 bis 1) */
const ebenen = layoutJson['web-2560x1440'].ebenen as { id: string; x: number; y: number; w: number; h: number }[];
const mitte = (id: string) => {
  const e = ebenen.find((x) => x.id === id);
  if (!e) throw new Error(`Ebene „${id}“ fehlt in layout.json`);
  return [e.x + e.w / 2, e.y + e.h / 2] as const;
};
export function richtung(ziel: string) {
  const [x, y] = mitte(ziel);
  const [mx, my] = mitte('ringe');
  const l = Math.hypot(x - mx, y - my);
  return { x: (x - mx) / l, y: (y - my) / l };
}

export const zeichenname: Record<string, string> = {
  'zeichen-widder': 'Widder', 'zeichen-stier': 'Stier', 'zeichen-zwillinge': 'Zwillinge', 'zeichen-krebs': 'Krebs',
  'zeichen-loewe': 'Löwe', 'zeichen-jungfrau': 'Jungfrau', 'zeichen-waage': 'Waage', 'zeichen-skorpion': 'Skorpion',
  'zeichen-schuetze': 'Schütze', 'zeichen-steinbock': 'Steinbock', 'zeichen-wassermann': 'Wassermann', 'zeichen-fische': 'Fische',
};
