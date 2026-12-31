// Die Ablage: Plätze für Geräte, die gerade nicht auf der Matte liegen.
import { KUNDEN } from './werte.js';
import { GERAETENAMEN, ALTNAMEN } from './texte.js';
import { ablageHindernis, laeuft } from './altgeraete.js';
import { geraetebild } from './produktbild.js';

export const ABLAGEGRUND = { voll: 'Ablage voll', kunden: 'Zu viele Kunden warten' };

// So heisst ein Gerät auf dem Zettel und auf der Ablage, dazu was darüber bekannt ist.
export function beschrifte({ auftrag, reparatur, verkauf }) {
  const n = verkauf?.angebote.length;
  if (verkauf) return { name: GERAETENAMEN[reparatur.geraet], text: n ? `Steht zum Verkauf, ${n === 1 ? 'ein Angebot' : n + ' Angebote'}.` : 'Steht zum Verkauf.' };
  if (!auftrag && laeuft(reparatur)) return { name: GERAETENAMEN[reparatur.geraet], text: 'Läuft. Du kannst es am Computer verkaufen.' };
  if (!auftrag) return { name: ALTNAMEN[reparatur.geraet], text: reparatur.text };
  return { name: `${GERAETENAMEN[auftrag.geraet]} von ${KUNDEN.find(k => k.id === auftrag.kunde).name}`, text: auftrag.problem };
}

export function erstelleAblage(spiel, { zustand, matte, nimm, beiseite }) {
  const knopf = spiel.querySelector('#ablageknopf'), dialog = spiel.querySelector('#ablage'), liste = dialog.querySelector('ul');
  const el = (art, klasse, text) => { const e = document.createElement(art); if (klasse) e.className = klasse; if (text) e.textContent = text; return e; };
  function zeile(paar, wort, tu) {
    const li = el('li'), z = el('span', 'bild'), worte = el('div', 'worte'), { name, text } = beschrifte(paar);
    z.append(geraetebild(paar.reparatur.geraet));
    worte.append(el('h3', '', name), el('p', '', text)); li.append(z, worte);
    if (tu) { const b = el('button', 'holen', wort); b.type = 'button'; b.onclick = () => { dialog.close(); tu(); }; li.append(b); } else li.append(el('span', 'grund', wort));
    return li;
  }
  function zeichne() {
    const { ablage, plaetze } = zustand(), m = matte();
    knopf.querySelector('.zahl').textContent = `${ablage.length}/${plaetze}`; knopf.setAttribute('aria-label', `Ablage, ${ablage.length} von ${plaetze} Plätzen belegt`);
    if (!dialog.open) return;
    const zeilen = ablage.map((p, i) => { const grund = m && ablageHindernis(zustand(), m, i); return zeile(p, grund ? ABLAGEGRUND[grund] : m ? 'Tauschen' : 'Auf die Matte', grund ? null : () => nimm(i)); });
    if (m) { const grund = ablageHindernis(zustand(), m), li = zeile(m, grund ? ABLAGEGRUND[grund] : 'Beiseitelegen', grund ? null : beiseite); li.classList.add('aufMatte'); zeilen.unshift(li); }
    for (let i = ablage.length; i < plaetze; i++) zeilen.push(el('li', 'frei', 'Freier Platz'));
    liste.replaceChildren(...zeilen);
  }
  knopf.onclick = () => { if (!dialog.open) dialog.showModal(); zeichne(); };
  dialog.querySelector('.zu').onclick = () => dialog.close();
  dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });
  return { zeichne };
}
