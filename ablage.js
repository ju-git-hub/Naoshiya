// Die Ablage: drei Plätze für Geräte, die gerade nicht auf der Matte liegen.
import { KUNDEN, ABLAGE_PLAETZE } from './werte.js';
import { GERAETENAMEN, ALTNAMEN } from './texte.js';
import { platzFrei } from './altgeraete.js';

export const ZEICHEN = {
  loeten: '<path d="M5 27l5-3 13-13 4 4-13 13-6 2zM19 15l4 4M9 9c-2-2 2-3 0-5M14 8c-2-2 2-3 0-5"/>',
  handy: '<rect x="9" y="3" width="14" height="26" rx="3"/><path d="M14 25.500h4"/>',
  tablet: '<rect x="7" y="3" width="18" height="26" rx="3"/><path d="M14 25.500h4"/>',
  konsole: '<rect x="3" y="9" width="26" height="14" rx="3"/><path d="M7 14h11M7 18h6"/><circle cx="24" cy="16" r="2"/>',
  pc: '<rect x="9" y="3" width="14" height="26" rx="2"/><path d="M13 8h6M13 12h6"/><circle cx="16" cy="22" r="3"/>',
  laptop: '<rect x="6" y="6" width="20" height="14" rx="2"/><path d="M3 25h26l-3-5H6z"/>',
  kopfhoerer: '<path d="M6 20v-4a10 10 0 0 1 20 0v4"/><rect x="4" y="18" width="6" height="9" rx="3"/><rect x="22" y="18" width="6" height="9" rx="3"/>',
  kassettenspieler: '<rect x="7" y="3" width="18" height="26" rx="3"/><rect x="10" y="7" width="12" height="9" rx="1.500"/><circle cx="14" cy="11.500" r="1.500"/><circle cx="18.500" cy="11.500" r="1.500"/><path d="M11 22h2M15 22h2M19 22h2"/>',
  kamera: '<path d="M4 10h6l2-3h8l2 3h6v15H4z"/><circle cx="16" cy="17" r="5"/>'
};
// So heisst ein Gerät auf dem Zettel und auf der Ablage, dazu was darüber bekannt ist.
export function beschrifte({ auftrag, reparatur }) {
  if (!auftrag) return { name: ALTNAMEN[reparatur.geraet], text: reparatur.text };
  return { name: `${GERAETENAMEN[auftrag.geraet]} von ${KUNDEN.find(k => k.id === auftrag.kunde).name}`, text: auftrag.problem };
}

export function erstelleAblage(spiel, { zustand, matte, nimm, beiseite }) {
  const knopf = spiel.querySelector('#ablageknopf'), dialog = spiel.querySelector('#ablage'), liste = dialog.querySelector('ul');
  const el = (art, klasse, text) => { const e = document.createElement(art); if (klasse) e.className = klasse; if (text) e.textContent = text; return e; };
  function zeile(paar, wort, tu) {
    const li = el('li'), z = el('span', 'zeichen'), worte = el('div', 'worte'), { name, text } = beschrifte(paar);
    z.innerHTML = `<svg viewBox="0 0 32 32" aria-hidden="true">${ZEICHEN[paar.reparatur.geraet]}</svg>`;
    worte.append(el('h3', '', name), el('p', '', text)); li.append(z, worte);
    if (tu) { const b = el('button', 'holen', wort); b.type = 'button'; b.onclick = () => { dialog.close(); tu(); }; li.append(b); } else li.append(el('span', 'grund', wort));
    return li;
  }
  function zeichne() {
    const { ablage } = zustand(), m = matte();
    knopf.querySelector('.zahl').textContent = `${ablage.length}/${ABLAGE_PLAETZE}`; knopf.setAttribute('aria-label', `Ablage, ${ablage.length} von ${ABLAGE_PLAETZE} Plätzen belegt`);
    if (!dialog.open) return;
    const zeilen = ablage.map((p, i) => zeile(p, m ? 'Tauschen' : 'Auf die Matte', () => nimm(i)));
    if (m) { const li = zeile(m, platzFrei(zustand()) ? 'Beiseitelegen' : 'Ablage voll', platzFrei(zustand()) ? beiseite : null); li.classList.add('aufMatte'); zeilen.unshift(li); }
    for (let i = ablage.length; i < ABLAGE_PLAETZE; i++) zeilen.push(el('li', 'frei', 'Freier Platz'));
    liste.replaceChildren(...zeilen);
  }
  knopf.onclick = () => { if (!dialog.open) dialog.showModal(); zeichne(); };
  dialog.querySelector('.zu').onclick = () => dialog.close();
  dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });
  return { zeichne };
}
