// Der Computer rechts im Wagen: Zertifikate, Werkzeug, Deko, Ersatzteile fürs Lager und alte Geräte.
import { ZERTIFIKATE, WERKZEUGE, DEKO, PREISE, LOHN } from './werte.js';
import { WAREN, TEILNAMEN, GERAETENAMEN, ALTNAMEN } from './texte.js';
import { ZEICHEN } from './ablage.js';
import { kaufeAlt, altHindernis } from './altgeraete.js';
import { erstelleWuerfeltisch } from './wuerfeltisch.js';
import { hat, kaufe, kaufHindernis, geraeteVon, bestelle, bestellHindernis, vorratVon, teilPreis, yen } from './laden.js';

const BILD = { pinsel: 'werkzeug-pinsel', lampe: 'deko-lampe', lupe: 'werkzeug-lupe', loetspitze: 'hand-loetkolben', schrauber: 'werkzeug-schraubenzieher' };
// Was über der Liste steht
const ERKLAERUNG = {
  material: 'Bestellte Teile liegen sofort links in deinem Lager.',
  altgeraete: 'Gebrauchtes von Leuten aus dem Quartier. Was noch gut ist, siehst du erst beim Zerlegen. Gekauftes liegt auf deiner Ablage.'
};
const REITER = ['zertifikate', 'werkzeug', 'deko', 'material', 'altgeraete', 'wuerfeln'];

export function erstelleComputer(spiel, { zustand, setze, gebraucht, beiKauf, klinge }) {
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
        const li = el('li'), n = vorratVon(zustand(), g, teil), noetig = gebraucht(g, teil), grund = bestellHindernis(zustand(), g, teil, noetig), rechnung = !grund && zustand().geld < teilPreis(g, teil);
        li.append(el('span', 'teil', TEILNAMEN[teil]), el('span', 'anzahl', n ? `${n} im Lager` : noetig ? 'Fehlt auf der Matte' : ''), kasse(teilPreis(g, teil), grund === 'voll' ? 'Lager voll' : grund, rechnung ? 'Auf Rechnung' : 'Bestellen', `${TEILNAMEN[teil]} für ${GERAETENAMEN[g]}`, z => bestelle(z, g, teil, noetig)));
        liste.append(li);
      }
      return gruppe;
    });
  }
  function altgeraet({ nr, geraet, text, preis }) {
    const li = el('li', 'inserat'), z = el('span', 'zeichen'), worte = el('div', 'worte'), grund = altHindernis(zustand(), nr);
    z.innerHTML = `<svg viewBox="0 0 32 32" aria-hidden="true">${ZEICHEN[geraet]}</svg>`;
    worte.append(el('h3', '', ALTNAMEN[geraet]), el('p', '', text));
    li.append(z, worte, kasse(preis, grund === 'voll' ? 'Ablage voll' : grund, 'Kaufen', `${ALTNAMEN[geraet]}, ${nr}`, s => kaufeAlt(s, nr))); return li;
  }
  const zeigeKonto = () => { konto.textContent = yen(zustand().geld); };
  const wuerfeltisch = erstelleWuerfeltisch({ zustand, setze(neu) { setze(neu); zeigeKonto(); }, klinge });
  function zeichne() {
    const fokus = document.activeElement?.dataset?.was, oben = waren.scrollTop;
    zeigeKonto();
    const stelle = REITER.indexOf(offen); for (const [n, w] of [['--stelle', stelle], ['--spalte', stelle % 3], ['--zeile', Math.floor(stelle / 3)]]) reiter.style.setProperty(n, w);
    reiter.querySelectorAll('button').forEach(b => b.setAttribute('aria-selected', b.dataset.reiter === offen));
    const erklaerung = laden.querySelector('.rabatt'); erklaerung.textContent = ERKLAERUNG[offen] || ''; erklaerung.hidden = !ERKLAERUNG[offen];
    waren.dataset.art = offen;
    waren.replaceChildren(...(offen === 'zertifikate' ? ZERTIFIKATE.map(a => ware(a, true)) : offen === 'material' ? material() : offen === 'altgeraete' ? zustand().inserate.map(altgeraet) : offen === 'wuerfeln' ? [wuerfeltisch()] : (offen === 'werkzeug' ? WERKZEUGE : DEKO).map(a => ware(a))));
    waren.scrollTop = oben;
    if (fokus) ([...waren.querySelectorAll('.holen')].find(k => k.dataset.was === fokus) || laden.querySelector('.zu')).focus({ preventScroll: true });
  }
  reiter.addEventListener('click', e => { const b = e.target.closest('button'); if (b) { offen = b.dataset.reiter; waren.scrollTop = 0; zeichne(); } });
  laden.querySelector('.zu').onclick = () => laden.close();
  laden.addEventListener('click', e => { if (e.target === laden) laden.close(); }); // neben dem Bildschirm
  function oeffne(seite) { if (seite) { offen = seite; waren.scrollTop = 0; } if (!laden.open) laden.showModal(); zeichne(); }
  spiel.querySelector('#rechner').onclick = () => oeffne();
  return { oeffne };
}
