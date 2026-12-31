// Die Ablage: drei Plätze für Geräte, die gerade nicht auf der Matte liegen.
import { KUNDEN, ABLAGE_PLAETZE } from './werte.js';
import { GERAETENAMEN, ALTNAMEN } from './texte.js';
import { platzFrei } from './altgeraete.js';
import { geraetebild } from './produktbild.js';

// So heisst ein Gerät auf dem Zettel und auf der Ablage, dazu was darüber bekannt ist.
export function beschrifte({ auftrag, reparatur }) {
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
