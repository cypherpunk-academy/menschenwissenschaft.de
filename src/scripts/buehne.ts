/**
 * Erster Klick auf einen Bereich lässt ihn leuchten, der zweite öffnet ihn.
 * Der leuchtende Bereich steht als #impuls in der Adresse. Ohne JavaScript führt das Menü direkt in die Bereiche.
 */
const szene = document.querySelector<HTMLElement>('.szene')!;
const links = [...szene.querySelectorAll<HTMLAnchorElement>('.menue a')];
const kopf = szene.querySelector('h1')!;
const SEITE = 'Die Menschenwissenschaft';

function zeige(id: string) {
  const aktiv = links.find((a) => a.dataset.bereich === id);
  szene.dataset.zustand = aktiv ? id : 'start';
  for (const a of links) {
    if (a === aktiv) a.setAttribute('aria-current', 'true');
    else a.removeAttribute('aria-current');
  }
  const name = aktiv?.querySelector('.name')?.textContent;
  kopf.textContent = name ?? SEITE;
  document.title = name ? `${name} · ${SEITE}` : SEITE;
}
const ausAdresse = () => zeige(location.hash.slice(1));

function ruhe() {
  if (szene.dataset.zustand === 'start') return;
  history.pushState(null, '', '/');
  zeige('start');
}

for (const a of links) {
  a.addEventListener('click', (ev) => {
    if (ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey) return;
    const id = a.dataset.bereich!;
    if (szene.dataset.zustand === id) return;
    ev.preventDefault();
    history.pushState(null, '', `#${id}`);
    zeige(id);
  });
}
szene.addEventListener('click', (ev) => { if (!(ev.target as Element).closest('a, .menue')) ruhe(); });
addEventListener('keydown', (ev) => { if (ev.key === 'Escape') ruhe(); });
addEventListener('popstate', ausAdresse);
addEventListener('hashchange', ausAdresse);
ausAdresse();
