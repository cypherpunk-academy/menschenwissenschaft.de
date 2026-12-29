/**
 * Die Bereiche und ihre Punkte auf der Bühne, in Lesereihenfolge.
 *
 * `slug`  Datei unter src/content/<bereich>/ und Adresse der Textseite
 * `ziel`  Ebene in design/assets/layout.json, auf der der Punkt liegt
 * `ebene` Schild-Ebene in layout.json, von der die Position des Namens stammt
 * `bogen` Winkel der gebogenen Schrift um ein Medaillon (0 = Mitte, positiv = nach rechts)
 */
export interface Punkt {
  slug: string;
  schild: string;
  ziel: string;
  ebene?: string;
  bogen?: { seite: 'oben' | 'unten'; winkel: number };
  unterseiten?: { slug: string; schild: string }[];
}

export interface Bereich {
  id: 'impuls' | 'stroemung' | 'bewegung' | 'wahrheit' | 'evangelium';
  name: string;
  /** ohne Artikel, für die Leisten der Anwendung */
  kurz: string;
  punkte: Punkt[];
}

export const bereiche: Bereich[] = [
  {
    id: 'impuls',
    name: 'Der Impuls',
    kurz: 'Impuls',
    punkte: [
      { slug: 'die-werke', schild: 'Die Werke', ziel: 'medaillon-werke', bogen: { seite: 'oben', winkel: -8 } },
      { slug: 'die-kernpunkte', schild: 'Die Kernpunkte', ziel: 'medaillon-kernpunkte', bogen: { seite: 'oben', winkel: 0 } },
      { slug: 'soziale-gesundheit', schild: 'Soziale Gesundheit', ziel: 'medaillon-gesundheit', bogen: { seite: 'oben', winkel: 8 } },
      { slug: 'philo-von-freisinn', schild: 'Philo von Freisinn', ziel: 'medaillon-philo', bogen: { seite: 'unten', winkel: -28 },
        unterseiten: [{ slug: 'korpus', schild: 'Das Korpus' }, { slug: 'installation', schild: 'Philo installieren' }] },
      { slug: 'die-philosophie-der-freiheit', schild: 'Die Philosophie der Freiheit', ziel: 'medaillon-freiheit', bogen: { seite: 'unten', winkel: 0 } },
      { slug: 'erneuerung-des-sozialen', schild: 'Erneuerung des Sozialen', ziel: 'medaillon-erneuerung', bogen: { seite: 'unten', winkel: 34 } },
    ],
  },
  {
    id: 'stroemung',
    name: 'Die Strömung',
    kurz: 'Strömung',
    punkte: [
      { slug: 'parsifal', schild: 'Parsifal', ziel: 'kugel-01', ebene: 'schild-parsifal' },
      { slug: 'johanna-von-orleans', schild: 'Johanna von Orléans', ziel: 'kugel-02', ebene: 'schild-johanna' },
      { slug: 'lessing-goethe-schiller', schild: 'Lessing, Goethe und Schiller', ziel: 'kugel-03', ebene: 'schild-klassik' },
      { slug: 'hegel-fichte-schelling', schild: 'Hegel, Fichte, Schelling', ziel: 'kugel-04', ebene: 'schild-idealismus' },
      { slug: 'novalis-nietzsche', schild: 'Novalis und Nietzsche', ziel: 'kugel-05', ebene: 'schild-novalis-nietzsche' },
      { slug: 'arbeiter-bewegung', schild: 'Die Arbeiter-Bewegung', ziel: 'kugel-06', ebene: 'schild-arbeiter-bewegung' },
      { slug: 'open-source-kultur', schild: 'Die Open-Source-Kultur', ziel: 'kugel-07', ebene: 'schild-open-source' },
    ],
  },
  {
    id: 'bewegung',
    name: 'Die Bewegung',
    kurz: 'Bewegung',
    punkte: [], // noch keine Inhalte
  },
  {
    id: 'wahrheit',
    name: 'Die Wahrheit',
    kurz: 'Wahrheit',
    punkte: [
      { slug: 'idealismus', schild: 'Idealismus', ziel: 'zeichen-widder' },
      { slug: 'rationalismus', schild: 'Rationalismus', ziel: 'zeichen-stier' },
      { slug: 'mathematismus', schild: 'Mathematismus', ziel: 'zeichen-zwillinge' },
      { slug: 'materialismus', schild: 'Materialismus', ziel: 'zeichen-krebs' },
      { slug: 'sensualismus', schild: 'Sensualismus', ziel: 'zeichen-loewe' },
      { slug: 'phaenomenalismus', schild: 'Phänomenalismus', ziel: 'zeichen-jungfrau' },
      { slug: 'realismus', schild: 'Realismus', ziel: 'zeichen-waage' },
      { slug: 'dynamismus', schild: 'Dynamismus', ziel: 'zeichen-skorpion' },
      { slug: 'monadismus', schild: 'Monadismus', ziel: 'zeichen-schuetze' },
      { slug: 'spiritualismus', schild: 'Spiritualismus', ziel: 'zeichen-steinbock' },
      { slug: 'pneumatismus', schild: 'Pneumatismus', ziel: 'zeichen-wassermann' },
      { slug: 'psychismus', schild: 'Psychismus', ziel: 'zeichen-fische' },
    ],
  },
  {
    id: 'evangelium',
    name: 'Das Evangelium',
    kurz: 'Evangelium',
    punkte: [
      { slug: 'matthaeus', schild: 'nach Matthäus', ziel: 'zeichen-wassermann', ebene: 'schild-matthaeus' },
      { slug: 'markus', schild: 'nach Markus', ziel: 'zeichen-loewe', ebene: 'schild-markus' },
      { slug: 'lukas', schild: 'nach Lukas', ziel: 'zeichen-stier', ebene: 'schild-lukas' },
      { slug: 'johannes', schild: 'nach Johannes', ziel: 'zeichen-skorpion', ebene: 'schild-johannes' },
    ],
  },
];
