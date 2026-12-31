// Der Computer rechts im Wagen: Zertifikate, Werkzeug, Deko, Ersatzteile fürs Lager und alte Geräte.
import { ZERTIFIKATE, WERKZEUGE, DEKO, PREISE, LOHN, KREDITE } from './werte.js';
import { WERKZEUGFORMEN } from './werkzeugformen.js';
import { kreditHindernis, nimmKredit, gesamt, rateVon, abloesung, loeseAb } from './kredit.js';
import { WAREN, TEILNAMEN, GERAETENAMEN, ALTNAMEN, INSERATART } from './texte.js';
import { geraetebild, teilbild, inseratfoto, werkzeugbild } from './produktbild.js';
import { kaufeAlt, altHindernis, fuelleInserate, marktpreis, markttrend, laeuft, inseriere, nimmAn, angeboteOffen, ablageHindernis, platzPreis, kaufePlatz } from './altgeraete.js';
import { beschrifte, ABLAGEGRUND } from './ablage.js';
import { erstelleWuerfeltisch } from './wuerfeltisch.js';
import { hat, kaufe, kaufHindernis, geraeteVon, bestelle, bestellHindernis, vorratVon, teilPreis, yen } from './laden.js';

const BILD = { loeten: 'werkzeug-loetkolben', pinsel: 'werkzeug-pinsel', lampe: 'deko-lampe', lupe: 'werkzeug-lupe', loetspitze: 'hand-loetkolben', schrauber: 'werkzeug-schraubenzieher' };
// Was über der Liste steht
const ERKLAERUNG = {
  material: 'Bestellte Teile liegen sofort links in deinem Lager.',
  kredit: 'Das Geld kommt sofort. Danach geht nach jedem Kunden eine Rate von deinem Lohn weg, bis alles zurückgezahlt ist.',
  altgeraete: 'Gebrauchtes von Leuten aus dem Quartier. Angebot und Preise ändern sich nach jedem Kunden. Geräte kommen auf deine Ablage, Ersatzteile ins Lager.'
};
const REITER = ['zertifikate', 'werkzeug', 'deko', 'material', 'altgeraete', 'kredit', 'wuerfeln'];

export function erstelleComputer(spiel, { zustand, matte, setze, gebraucht, inseriereMatte, beiKauf, klinge }) {
  const laden = spiel.querySelector('#laden'), waren = laden.querySelector('.waren'), konto = laden.querySelector('.konto'), reiter = laden.querySelector('.reiter');
  let offen = 'zertifikate', nur = null, nurArt = null, verkaufen = false; // Marktplatz: nur dieses Gerät, nur diese Art, und ob ich gerade verkaufe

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
    const rahmen = el('span', 'bild'); li.append(rahmen);
    if (a.geraet) rahmen.append(geraetebild(a.geraet));
    else if (WERKZEUGFORMEN[a.id]) rahmen.append(werkzeugbild(a.id));
    else { const b = new Image(); b.src = `${BILD[a.id] || 'deko-' + a.id}.webp`; b.alt = ''; b.draggable = false; rahmen.append(b); }
    const worte = el('div', 'worte'); worte.append(el('h3', '', name), el('p', '', text));
    if (a.geraet) worte.append(el('p', 'lohn', `Lohn ${yen(LOHN[a.geraet])}`));
    li.append(worte); li.classList.toggle('da', da);
    if (da) li.append(el('span', zertifikat ? 'stempel' : 'grund', zertifikat ? 'Bestanden' : 'Gekauft'));
    else li.append(kasse(a.preis, grund === 'braucht' ? `Zuerst: ${WAREN[a.braucht].name}` : grund, 'Kaufen', name, z => fuelleInserate(kaufe(z, a.id))));
    return li;
  }
  function material() {
    return geraeteVon(zustand()).map(g => {
      const gruppe = el('li', 'vorrat'), liste = el('ul'); gruppe.append(el('h3', '', GERAETENAMEN[g]), liste);
      for (const teil of Object.keys(PREISE[g])) {
        const li = el('li'), n = vorratVon(zustand(), g, teil), noetig = gebraucht(g, teil), grund = bestellHindernis(zustand(), g, teil, noetig), rechnung = !grund && zustand().geld < teilPreis(g, teil);
        const rahmen = el('span', 'bild'); rahmen.append(teilbild(g, teil));
        li.append(rahmen, el('span', 'teil', TEILNAMEN[teil]), el('span', 'anzahl', n ? `${n} im Lager` : noetig ? 'Fehlt auf der Matte' : ''), kasse(teilPreis(g, teil), grund === 'voll' ? 'Lager voll' : grund, rechnung ? 'Auf Rechnung' : 'Bestellen', `${TEILNAMEN[teil]} für ${GERAETENAMEN[g]}`, z => bestelle(z, g, teil, noetig)));
        liste.append(li);
      }
      return gruppe;
    });
  }
  function inserat(i) {
    const li = el('li', 'inserat'), rahmen = el('span', 'foto'), worte = el('div', 'worte'), grund = altHindernis(zustand(), i.nr), titel = i.titel || ALTNAMEN[i.geraet];
    rahmen.append(inseratfoto(i)); worte.append(el('h3', '', titel), el('p', 'zustand', i.art === 'teil' ? `Neu kostet es ${yen(teilPreis(i.geraet, i.teil))}` : INSERATART[i.art]), el('p', '', i.text)); if (i.von) worte.append(el('p', 'von', i.von));
    const zeile = kasse(i.preis, { voll: 'Ablage voll', lager: 'Lager voll' }[grund] || grund, 'Kaufen', titel, s => kaufeAlt(s, i.nr));
    if (i.vorher) { const alt = el('s', 'vorher', yen(i.vorher)); alt.prepend(el('span', 'nur-vorlesen', 'vorher ')); zeile.querySelector('.preis').append(alt); }
    li.append(rahmen, worte, zeile); return li;
  }
  // Alle Inserate, die neusten zuerst, darüber die Auswahl nach Gerät.
  function marktplatz() {
    const { inserate } = zustand(), arten = geraeteVon(zustand()), offenes = angeboteOffen(zustand()); if (!arten.includes(nur)) nur = null;
    const seiten = wahl('seiten', [[false, 'Kaufen'], [true, 'Verkaufen', offenes || null]], verkaufen, v => { verkaufen = v; });
    if (verkaufen) return [seiten, ...meineGeraete()];
    const zeigt = (g, a) => inserate.filter(i => (!g || i.geraet === g) && (!a || i.art === a));
    const nachGeraet = wahl('geraete', [null, ...arten].map(g => [g, g ? GERAETENAMEN[g] : 'Alle Geräte', zeigt(g, nurArt).length]), nur, g => { nur = g; });
    const nachArt = wahl('art', [null, 'defekt', 'ganz', 'teil'].map(a => [a, a ? { defekt: 'Defekt', ganz: 'Läuft', teil: 'Ersatzteile' }[a] : 'Alles', zeigt(nur, a).length]), nurArt, a => { nurArt = a; });
    const liste = zeigt(nur, nurArt).reverse().map(inserat);
    return [seiten, nachArt, ...(arten.length > 1 ? [nachGeraet] : []), ...(nur ? [el('li', 'marktlage', `${GERAETENAMEN[nur]}: ${marktlage(nur)}`)] : []), ...(liste.length ? liste : [el('li', 'marktlage', 'Davon gibt es gerade nichts. Nach dem nächsten Kunden sieht es wieder anders aus.')])];
  }
  // Eine Reihe Knöpfe, von denen einer gewählt ist
  function wahl(name, eintraege, jetzt, setzeWahl) {
    const li = el('li', 'auswahl ' + name);
    li.append(...eintraege.map(([wert, wort, zahl]) => {
      const b = el('button', '', wort + ' '); b.type = 'button'; b.dataset.was = `${name}-${wert}`; b.setAttribute('aria-pressed', wert === jetzt);
      if (zahl != null) b.append(el('span', '', String(zahl))); b.onclick = () => { setzeWahl(wert); zeichne(); waren.scrollTop = 0; }; return b;
    })); return li;
  }
  const marktlage = g => `Laufende Geräte kosten gerade etwa ${yen(marktpreis(zustand(), g)).replace(' ', '\u00a0')}, ${{ '-1': 'weniger als zuletzt', 0: 'gleich viel wie zuletzt', 1: 'mehr als zuletzt' }[markttrend(zustand(), g)]}.`;
  // Was mir gehört, dazu die Angebote. Verkaufen geht nur, was läuft.
  function meineGeraete() {
    const z = zustand(), m = matte(), eigene = [...(m && !m.auftrag ? [[null, m]] : []), ...z.ablage.map((p, i) => [i, p]).filter(([, p]) => !p.auftrag)];
    const zeilen = eigene.map(([platz, p]) => {
      const li = el('li', 'eigen'), g = p.reparatur.geraet, rahmen = el('span', 'bild'), worte = el('div', 'worte'), ok = laeuft(p.reparatur), grund = platz === null && ablageHindernis(z, m); rahmen.append(geraetebild(g));
      worte.append(el('h3', '', beschrifte(p).name), el('p', '', !ok ? 'Läuft noch nicht. Repariere es auf der Matte und schalte es ein.' : p.verkauf && !p.verkauf.angebote.length ? 'Steht im Netz. Nach dem nächsten Kunden meldet sich jemand.' : marktlage(g)));
      li.append(rahmen, worte);
      if (ok && !p.verkauf) {
        if (grund) li.append(el('span', 'grund', ABLAGEGRUND[grund]));
        else { const k = knopf('Inserieren', `inserieren-${platz}`, s => inseriere(s, platz)); if (platz === null) k.onclick = () => { inseriereMatte(); zeichne(); }; li.append(k); }
      }
      if (p.verkauf?.angebote.length) {
        const liste = el('ul', 'angebote'); li.append(liste);
        for (const a of [...p.verkauf.angebote].sort((x, y) => y.preis - x.preis)) { const zeile = el('li'), k = knopf('Annehmen', 'angebot-' + a.nr, s => nimmAn(s, platz, a.nr)); k.setAttribute('aria-label', `${yen(a.preis)} von ${a.von} annehmen`); zeile.append(el('span', 'preis', yen(a.preis)), el('span', 'von', a.von), k); liste.append(zeile); }
      }
      return li;
    });
    if (!zeilen.length) zeilen.push(el('li', 'marktlage', 'Du hast gerade kein eigenes Gerät. Kauf ein defektes, mach es wieder ganz und verkauf es hier.'));
    const preis = platzPreis(z);
    if (preis) { const li = el('li', 'eigen platz'), worte = el('div', 'worte'); worte.append(el('h3', '', 'Mehr Platz auf der Ablage'), el('p', '', `Jetzt ${z.plaetze} Plätze, danach ${z.plaetze + 1}.`)); li.append(worte, kasse(preis, z.geld < preis ? 'geld' : null, 'Kaufen', 'Ablageplatz', kaufePlatz)); zeilen.push(li); }
    return zeilen;
  }
  // Ein Knopf, der den Zustand ändert, wie beim Kaufen
  function knopf(wort, was, tu) {
    const k = el('button', 'holen', wort); k.type = 'button'; k.dataset.was = was; k.onclick = () => { setze(tu(zustand())); beiKauf(false); zeichne(); }; return k;
  }
  function kredite() {
    const { kredit, geld, bedient } = zustand(), zeilen = [];
    if (kredit) {
      const li = el('li', 'laufend'), worte = el('div', 'worte'), balken = el('span', 'balken'), voll = el('span'), ganz = gesamt(kredit), weg = abloesung(kredit);
      voll.style.transform = `scaleX(${1 - kredit.rest / ganz})`; balken.append(voll);
      worte.append(el('h3', '', `Noch ${yen(kredit.rest)} offen`), el('p', '', `${yen(ganz - kredit.rest)} von ${yen(ganz)} sind bezahlt. Nach dem nächsten Kunden gehen ${yen(Math.min(kredit.rate, kredit.rest))} weg.`));
      const zeile = el('div', 'kasse'); zeile.append(el('p', '', `Zahlst du jetzt alles zurück, sparst du ${yen(kredit.rest - weg)} Zins.`), geld < weg ? el('span', 'grund', `Dafür fehlen dir ${yen(weg - geld)}`) : knopf(`${yen(weg)} zurückzahlen`, 'abloesen', loeseAb));
      li.append(worte, balken, zeile); zeilen.push(li);
    }
    return [...zeilen, ...KREDITE.map(k => {
      const li = el('li', 'kredit'), worte = el('div', 'worte'), grund = kreditHindernis(zustand(), k.id), noch = k.ab - bedient;
      worte.append(el('h3', '', yen(k.betrag)), el('p', '', `Du zahlst ${yen(gesamt(k))} zurück, das sind ${Math.round(k.zins * 100)} Prozent Zins.`), el('p', '', `${k.raten} Raten zu ${yen(rateVon(k))}`));
      li.append(worte, grund ? el('span', 'grund', grund === 'laeuft' ? 'Erst, wenn der laufende Kredit bezahlt ist' : noch === 1 ? 'Nach einem weiteren Kunden' : `Nach ${noch} weiteren Kunden`) : knopf('Aufnehmen', 'kredit-' + k.id, z => nimmKredit(z, k.id))); return li;
    })];
  }
  const zeigeKonto = () => { konto.textContent = yen(zustand().geld); };
  const wuerfeltisch = erstelleWuerfeltisch({ zustand, setze(neu) { setze(neu); zeigeKonto(); }, klinge });
  function zeichne() {
    const fokus = document.activeElement?.dataset?.was, oben = waren.scrollTop;
    zeigeKonto();
    const stelle = REITER.indexOf(offen); for (const [n, w] of [['--stelle', stelle], ['--spalte', stelle % 4], ['--zeile', Math.floor(stelle / 4)]]) reiter.style.setProperty(n, w);
    reiter.querySelectorAll('button').forEach(b => b.setAttribute('aria-selected', b.dataset.reiter === offen));
    const erklaerung = laden.querySelector('.rabatt'); erklaerung.textContent = ERKLAERUNG[offen] || ''; erklaerung.hidden = !ERKLAERUNG[offen];
    waren.dataset.art = offen;
    waren.replaceChildren(...(offen === 'zertifikate' ? ZERTIFIKATE.map(a => ware(a, true)) : offen === 'material' ? material() : offen === 'altgeraete' ? marktplatz() : offen === 'kredit' ? kredite() : offen === 'wuerfeln' ? [wuerfeltisch()] : (offen === 'werkzeug' ? WERKZEUGE : DEKO).map(a => ware(a))));
    waren.scrollTop = oben;
    // Auf schmalen Bildschirmen laufen die Filter seitlich weiter. Die Wahl bleibt in der Mitte.
    for (const b of waren.querySelectorAll('.auswahl [aria-pressed=true]')) { const li = b.parentElement; li.scrollLeft = b.offsetLeft - li.offsetLeft - (li.clientWidth - b.offsetWidth) / 2; }
    if (fokus) ([...waren.querySelectorAll('[data-was]')].find(k => k.dataset.was === fokus) || laden.querySelector('.zu')).focus({ preventScroll: true });
  }
  reiter.addEventListener('click', e => { const b = e.target.closest('button'); if (b) { offen = b.dataset.reiter; waren.scrollTop = 0; zeichne(); } });
  laden.querySelector('.zu').onclick = () => laden.close();
  laden.addEventListener('click', e => { if (e.target === laden) laden.close(); }); // neben dem Bildschirm
  function oeffne(seite, verkauf) { if (seite) { offen = seite; waren.scrollTop = 0; } if (verkauf) verkaufen = true; if (!laden.open) laden.showModal(); zeichne(); }
  spiel.querySelector('#rechner').onclick = () => oeffne();
  return { oeffne };
}
