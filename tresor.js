// Das Versteck: Hinter dem Astloch in der Wand links neben dem Regal steckt ein Tresor.
import { TRESOR } from './werte.js';
import { yen } from './laden.js';

export function erstelleTresor(spiel, { nimm, oeffnet }) {
  const dialog = spiel.querySelector('#tresor'), stand = dialog.querySelector('.konto'), wahl = dialog.querySelector('.betraege');
  const zeige = geld => { stand.textContent = `Du hast ${yen(geld)}`; };
  wahl.append(...TRESOR.map(betrag => {
    const b = document.createElement('button'); b.type = 'button'; b.className = 'holen'; b.textContent = yen(betrag);
    b.setAttribute('aria-label', `${yen(betrag)} herausnehmen`); b.onclick = () => zeige(nimm(betrag)); return b;
  }));
  spiel.querySelector('#astloch').onclick = () => { zeige(nimm(0)); oeffnet(); dialog.showModal(); };
  dialog.querySelector('.zu').onclick = () => dialog.close();
  dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });
}
