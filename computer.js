// Der Computer rechts im Wagen: Zertifikate, Werkzeug, Deko und Ersatzteile auf Vorrat.
import { ZERTIFIKATE, WERKZEUGE, DEKO, PREISE, LOHN } from './werte.js';
import { WAREN, TEILNAMEN, GERAETENAMEN } from './texte.js';
import { erstelleWuerfeltisch } from './wuerfeltisch.js';
import { hat, kaufe, kaufHindernis, geraeteVon, bestelle, bestellHindernis, vorratVon, vorratPreis, yen } from './laden.js';

const BILD = { pinsel: 'werkzeug-pinsel', lampe: 'deko-lampe', lupe: 'werkzeug-lupe', loetspitze: 'hand-loetkolben', schrauber: 'werkzeug-schraubenzieher' };
const ZEICHEN = {
  loeten: '<path d="M5 27l5-3 13-13 4 4-13 13-6 2zM19 15l4 4M9 9c-2-2 2-3 0-5M14 8c-2-2 2-3 0-5"/>',
  tablet: '<rect x="7" y="3" width="18" height="26" rx="3"/><path d="M14 25.500h4"/>',
  konsole: '<rect x="3" y="9" width="26" height="14" rx="3"/><path d="M7 14h11M7 18h6"/><circle cx="24" cy="16" r="2"/>',
  pc: '<rect x="9" y="3" width="14" height="26" rx="2"/><path d="M13 8h6M13 12h6"/><circle cx="16" cy="22" r="3"/>'
};
const REITER = ['zertifikate', 'werkzeug', 'deko', 'material', 'wuerfeln'];

export function erstelleComputer(spiel, { zustand, setze, beiKauf, klinge }) {
  const laden = spiel.querySelector('#laden'), waren = laden.querySelector('.waren'), konto = laden.querySelector('.konto'), reiter = laden.querySelector('.reiter');
  let offen = 'zertifikate';

  const el = (art, klasse, text) => { const e = document.createElement(art); if (klasse) e.className = klasse; if (text) e.textContent = text; return e; };
  // Preis und Knopf. Geht der Kauf nicht, steht dort der Grund.
  function kasse(preis, grund, wort, was, tu) {
    const zeile = el('div', 'kasse'), fehlt = grund === 'geld' ? `Dir fehlen ${yen(preis - zustand().geld)}` : grund;
    zeile.append(el('span', 'preis', yen(preis)));
    if (fehlt) { zeile.append(el('span', 'grund', fehlt)); return zeile; }
    const k = el('button', 'holen', wort); k.type = 'button'; k.setAttribute('aria-label', `${was} ${wort.toLowerCase()}, ${yen(preis)}`); k.dataset.was = was;
    k.onclick = () => { setze(tu(zustand())); beiKauf(offen === 'zertifikate'); zeichne(); }; zeile.append(k); return zeile;
  }
  function ware(a, zertifikat) {
    const { name, text } = WAREN[a.id], li = el('li', zertifikat ? 'urkunde' : 'ware'), grund = kaufHindernis(zustand(), a.id), da = hat(zustand(), a.id);
    if (zertifikat) { const z = el('span', 'zeichen'); z.innerHTML = `<svg viewBox="0 0 32 32" aria-hidden="true">${ZEICHEN[a.id]}</svg>`; li.append(z); }
    else { const rahmen = el('span', 'bild'), b = new Image(); b.src = `${BILD[a.id] || 'deko-' + a.id}.webp`; b.alt = ''; b.draggable = false; rahmen.append(b); li.append(rahmen); }
    const worte = el('div', 'worte'); worte.append(el('h3', '', name), el('p', '', text));
    if (a.geraet) worte.append(el('p', 'lohn', `Lohn ${yen(LOHN[a.geraet])}`));
    li.append(worte); li.classList.toggle('da', da);
    if (da) li.append(el('span', zertifikat ? 'stempel' : 'grund', zertifikat ? 'Bestanden' : 'Gekauft'));
    else li.append(kasse(a.preis, grund === 'braucht' ? `Zuerst das Zertifikat ${WAREN[a.braucht].name}` : grund, 'Kaufen', name, z => kaufe(z, a.id)));
    return li;
  }
  function material() {
    return geraeteVon(zustand()).map(g => {
      const gruppe = el('li', 'vorrat'), liste = el('ul'); gruppe.append(el('h3', '', GERAETENAMEN[g]), liste);
      for (const teil of Object.keys(PREISE[g])) {
        const li = el('li'), n = vorratVon(zustand(), g, teil), grund = bestellHindernis(zustand(), g, teil);
        li.append(el('span', 'teil', TEILNAMEN[teil]), el('span', 'anzahl', n ? `${n} im Regal` : ''), kasse(vorratPreis(g, teil), grund === 'voll' ? 'Regal voll' : grund, 'Bestellen', `${TEILNAMEN[teil]} für ${GERAETENAMEN[g]}`, z => bestelle(z, g, teil)));
        liste.append(li);
      }
      return gruppe;
    });
  }
  const zeigeKonto = () => { konto.textContent = yen(zustand().geld); };
  const wuerfeltisch = erstelleWuerfeltisch({ zustand, setze(neu) { setze(neu); zeigeKonto(); }, klinge });
  function zeichne() {
    const fokus = document.activeElement?.dataset?.was, oben = waren.scrollTop;
    zeigeKonto();
    reiter.style.setProperty('--stelle', REITER.indexOf(offen));
    reiter.querySelectorAll('button').forEach(b => b.setAttribute('aria-selected', b.dataset.reiter === offen));
    laden.querySelector('.rabatt').hidden = offen !== 'material';
    waren.dataset.art = offen;
    waren.replaceChildren(...(offen === 'zertifikate' ? ZERTIFIKATE.map(a => ware(a, true)) : offen === 'material' ? material() : offen === 'wuerfeln' ? [wuerfeltisch()] : (offen === 'werkzeug' ? WERKZEUGE : DEKO).map(a => ware(a))));
    waren.scrollTop = oben;
    if (fokus) ([...waren.querySelectorAll('.holen')].find(k => k.dataset.was === fokus) || laden.querySelector('.zu')).focus({ preventScroll: true });
  }
  reiter.addEventListener('click', e => { const b = e.target.closest('button'); if (b) { offen = b.dataset.reiter; waren.scrollTop = 0; zeichne(); } });
  laden.querySelector('.zu').onclick = () => laden.close();
  laden.addEventListener('click', e => { if (e.target === laden) laden.close(); }); // neben dem Bildschirm
  spiel.querySelector('#rechner').onclick = () => { laden.showModal(); zeichne(); };
}
