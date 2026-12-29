/** Wechselt den Bereich ohne neues Laden. Ohne JavaScript sind die Menüpunkte normale Links. */
const szene = document.querySelector<HTMLElement>('.szene')!;
const links = [...szene.querySelectorAll<HTMLAnchorElement>('.menue a')];
const kopf = szene.querySelector('h1')!;
const SEITE = 'Die Menschenwissenschaft';

function zeige(id: string) {
  szene.dataset.zustand = id;
  let name = SEITE;
  for (const a of links) {
    const an = a.dataset.bereich === id;
    if (an) { a.setAttribute('aria-current', 'page'); name = a.textContent!; }
    else a.removeAttribute('aria-current');
  }
  kopf.textContent = name;
  document.title = name === SEITE ? SEITE : `${name} · ${SEITE}`;
}

for (const a of links) {
  a.addEventListener('click', (ev) => {
    if (ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey) return;
    ev.preventDefault();
    // Ein zweiter Klick auf den aktiven Bereich führt zurück in den Ruhezustand
    const id = szene.dataset.zustand === a.dataset.bereich ? 'start' : a.dataset.bereich!;
    history.pushState(null, '', id === 'start' ? '/' : `/${id}/`);
    zeige(id);
  });
}
addEventListener('popstate', () => zeige(location.pathname.split('/')[1] || 'start'));
