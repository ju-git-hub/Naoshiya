// Regeln fürs Prüfen, Zerlegen, Ersetzen und Zusammenbauen, für alle Geräete. Ohne Bildschirm, damit testbar.
// Jede Funktion gibt einen neuen Zustand zurück, oder denselben, wenn der Schritt nicht geht.

const mit = (werkzeug, ...nach) => ({ werkzeug, nach }), schraube = (...nach) => mit('schraubenzieher', ...nach), hand = (...nach) => ({ nach });
// `teile`: Was in der Klammer steht, muss vorher weg sein. Teile mit `hand` zieht man heraus.
// `satz`: was beim Einsetzen von selbst mitkommt, also Schrauben und Klebekante.
// `ersatz`: Teile aus dem Regal. `unterwegs`: Die müssen auch heraus, wenn sie gut sind, weil sie im Weg liegen.
// `offen`: Ist dieses Teil weg, ist das Gerät offen. `schritte`: Hinweise der Reihe nach.
export const GERAETE = {
  handy: {
    teile: {
      s1: schraube(), s2: schraube(), rand: mit('plektrum', 's1', 's2'), bildschirm: mit('saugnapf', 'rand'),
      p1: schraube('bildschirm'), p2: schraube('bildschirm'), platte: hand('p1', 'p2'), stecker: hand('platte'), akku: hand('stecker'),
      b1: schraube('stecker'), ladebuchse: hand('b1'), chip: mit('loetkolben', 'stecker')
    },
    satz: { bildschirm: ['rand', 's1', 's2'], platte: ['p1', 'p2'], stecker: [], akku: [], ladebuchse: ['b1'], chip: [] },
    ersatz: ['bildschirm', 'akku', 'ladebuchse', 'chip'], unterwegs: ['bildschirm'], offen: 'bildschirm', messen: 'akku',
    schritte: { schrauben: ['s1', 's2'], rand: ['rand'], bildschirm: ['bildschirm'], platteSchrauben: ['p1', 'p2'], platte: ['platte'], stecker: ['stecker'] }
  },
  tablet: {
    teile: {
      rand: mit('plektrum'), bildschirm: mit('saugnapf', 'rand'),
      p1: schraube('bildschirm'), p2: schraube('bildschirm'), platte: hand('p1', 'p2'), flachkabel: hand('platte'), stecker: hand('platte'), akku: hand('stecker'),
      l1: schraube('bildschirm'), l2: schraube('bildschirm'), lautsprecher: hand('l1', 'l2')
    },
    satz: { bildschirm: ['rand'], platte: ['p1', 'p2'], flachkabel: [], stecker: [], akku: [], lautsprecher: ['l1', 'l2'] },
    ersatz: ['bildschirm', 'akku', 'flachkabel', 'lautsprecher'], unterwegs: ['bildschirm'], offen: 'bildschirm', messen: 'akku',
    schritte: { rand: ['rand'], bildschirm: ['bildschirm'], platteSchrauben: ['p1', 'p2'], platte: ['platte'] }
  },
  konsole: {
    teile: {
      c1: schraube(), c2: schraube(), deckel: hand('c1', 'c2'),
      v1: schraube('deckel'), v2: schraube('deckel'), luefter: hand('v1', 'v2'), k1: schraube('luefter'), k2: schraube('luefter'), kuehler: hand('k1', 'k2'),
      w1: schraube('deckel'), w2: schraube('deckel'), laufwerk: hand('w1', 'w2'), n1: schraube('deckel'), n2: schraube('deckel'), netzteil: hand('n1', 'n2')
    },
    satz: { deckel: ['c1', 'c2'], luefter: ['v1', 'v2'], kuehler: ['k1', 'k2'], laufwerk: ['w1', 'w2'], netzteil: ['n1', 'n2'] },
    ersatz: ['luefter', 'laufwerk', 'netzteil'], unterwegs: ['luefter'], offen: 'deckel', messen: 'netzteil',
    schritte: { deckelSchrauben: ['c1', 'c2'], deckel: ['deckel'] }
  },
  pc: {
    teile: {
      c1: schraube(), c2: schraube(), deckel: hand('c1', 'c2'),
      arbeitsspeicher: hand('deckel'), g1: schraube('deckel'), grafikkarte: hand('g1'), w1: schraube('deckel'), speicherlaufwerk: hand('w1'), stecker: hand('deckel'),
      h1: schraube('grafikkarte', 'arbeitsspeicher'), h2: schraube('grafikkarte', 'arbeitsspeicher'), hauptplatine: hand('h1', 'h2', 'stecker')
    },
    satz: { deckel: ['c1', 'c2'], arbeitsspeicher: [], grafikkarte: ['g1'], speicherlaufwerk: ['w1'], stecker: [], hauptplatine: ['h1', 'h2'] },
    ersatz: ['arbeitsspeicher', 'grafikkarte', 'speicherlaufwerk', 'hauptplatine'], unterwegs: ['arbeitsspeicher', 'grafikkarte'], offen: 'deckel', messen: null,
    schritte: { deckelSchrauben: ['c1', 'c2'], deckel: ['deckel'] }
  }
};
export const plan = r => GERAETE[r.geraet];
// Die Ursache «platine» sitzt beim Handy in einem einzelnen Chip.
const teilVon = ursache => ursache === 'platine' ? 'chip' : ursache;
export const kennt = (geraet, defekt) => GERAETE[geraet].ersatz.includes(defekt) || (geraet === 'konsole' && defekt === 'waermeleitpaste');

export function neueReparatur(auftrag) {
  return { geraet: auftrag.geraet, defekt: teilVon(auftrag.ursache), art: auftrag.art || null, raus: [], muell: [], neu: [], gereinigt: false, lose: false, falsch: 0 };
}
export const istWeg = (r, id) => r.raus.includes(id);
export const imMuell = (r, id) => r.muell.includes(id);
export const istZu = r => !istWeg(r, plan(r).offen);
export const istGanz = r => r.raus.length === 0;

export function loesbar(r) {
  const { teile } = plan(r);
  return Object.keys(teile).filter(id => !istWeg(r, id) && teile[id].nach.every(n => istWeg(r, n)));
}
export function loese(r, id) {
  return loesbar(r).includes(id) ? { ...r, raus: [...r.raus, id] } : r;
}
// Welches Werkzeug bringt mich diesem Teil näher? null: geht von Hand.
export function werkzeugFuer(r, id) {
  const t = plan(r).teile[id];
  if (!t || istWeg(r, id)) return null;
  const davor = t.nach.find(n => !istWeg(r, n));
  return davor ? werkzeugFuer(r, davor) : t.werkzeug || null;
}

// Einsetzen geht, wenn alles, was darunter liegt, wieder drin ist.
export function einsetzbar(r) {
  const { teile, satz } = plan(r);
  return Object.keys(satz).filter(id => {
    const alle = [id, ...satz[id]];
    if (!alle.some(x => istWeg(r, x)) || imMuell(r, id) || (id === 'chip' && r.lose)) return false;
    return Object.keys(teile).every(x => alle.includes(x) || !istWeg(r, x) || !teile[x].nach.some(n => alle.includes(n)));
  });
}
export function setzeEin(r, id) {
  if (!einsetzbar(r).includes(id)) return r;
  if (id === 'chip') return { ...r, lose: true }; // liegt nur auf, muss noch angelötet werden
  const alle = [id, ...plan(r).satz[id]];
  return { ...r, raus: r.raus.filter(x => !alle.includes(x)) };
}
export function loeteAn(r) {
  return r.lose ? { ...r, lose: false, raus: r.raus.filter(x => x !== 'chip') } : r;
}

// Ein ausgebautes altes Teil in den Mülleimer. Ein neues behält man, sonst wäre das Geld weg.
export function wirfWeg(r, id) {
  return hindernis(r, id) === 'nochDa' ? { ...r, muell: [...r.muell, id] } : r;
}
// Der Einkaufszettel: nur Teile, die ich ausgebaut oder ersetzt habe.
export function teileliste(r) {
  return plan(r).ersatz.filter(id => istWeg(r, id) || r.neu.includes(id))
    .map(id => ({ id, stand: imMuell(r, id) ? 'kaufen' : !r.neu.includes(id) ? 'ausgebaut' : istWeg(r, id) ? 'einbauen' : 'ersetzt' }));
}

// Warum ein Ersatzteil gerade nicht passt. null heisst: nehmen erlaubt.
export function hindernis(r, id) {
  if (!plan(r).ersatz.includes(id)) return 'fremd';
  if (r.neu.includes(id)) return 'schonNeu';
  if (!istWeg(r, id) || (id === 'chip' && r.lose)) return 'nochDrin';
  return imMuell(r, id) ? null : 'nochDa';
}
export function tausche(r, id) {
  if (hindernis(r, id)) return r;
  return { ...r, muell: r.muell.filter(x => x !== id), neu: [...r.neu, id], falsch: r.falsch + (id === r.defekt ? 0 : 1) };
}

// Was der Pinsel gerade erreicht: Buchse und Lüfter, dazu alte Paste auf dem Prozessor.
export function putzziele(r) {
  if (r.geraet === 'handy') return istWeg(r, 'ladebuchse') ? [] : ['ladebuchse'];
  if (r.geraet !== 'konsole' || istZu(r)) return [];
  return [...(imMuell(r, 'luefter') ? [] : ['luefter']), ...(istWeg(r, 'kuehler') ? ['waermeleitpaste'] : [])];
}
export const istSchmutzig = r => (r.art === 'staub' || r.defekt === 'waermeleitpaste') && !r.gereinigt && !r.neu.includes(r.defekt);
export const reinige = (r, id) => istSchmutzig(r) && id === r.defekt && putzziele(r).includes(id) ? { ...r, gereinigt: true } : r;
export const istRepariert = r => r.neu.includes(r.defekt) || r.gereinigt;

// Volt am Akku oder am Netzteil. Kann ein Akku nicht laden, ist er schwach, aber gesund.
export const messbar = r => !!plan(r).messen && !istZu(r) && !imMuell(r, plan(r).messen);
export function messwert(r) {
  const teil = plan(r).messen, gut = teil === 'netzteil' ? 12 : 3.9;
  if (r.neu.includes(teil)) return gut;
  return r.defekt === teil ? 0 : r.defekt === 'ladebuchse' ? 3.4 : gut;
}
// Was die Lupe an einem Teil zeigt.
const SICHTBAR = ['riss', 'flackern', 'staub', 'rost'];
export function befund(r, id) {
  if (r.neu.includes(id)) return 'neu';
  if (id !== r.defekt || r.gereinigt) return 'gut';
  return SICHTBAR.includes(r.art) ? r.art : 'defekt';
}
// Was beim Einschalten passiert. null: noch nicht zusammengebaut. Fehlt ein Teil hier, entscheidet die Art.
const WIRKUNG = { akku: 'dunkel', ladebuchse: 'dunkel', chip: 'dunkel', lautsprecher: 'stumm', luefter: 'heiss', waermeleitpaste: 'heiss', laufwerk: 'knackt', netzteil: 'dunkel', hauptplatine: 'piepst', grafikkarte: 'schwarz', speicherlaufwerk: 'daten' };
export function einschalten(r) {
  if (!istGanz(r)) return null;
  return istRepariert(r) ? 'gut' : WIRKUNG[r.defekt] || r.art;
}

// Wurde seit dem letzten erfolglosen Einschalten etwas repariert? Wenn nicht, geht die Suche weiter.
const anzahl = r => r.neu.length + (r.gereinigt ? 1 : 0);
export const hatFrisches = r => anzahl(r) > (r.getestet || 0);
export const merkeFehlversuch = r => ({ ...r, getestet: anzahl(r) });

// Welcher Hinweis gerade passt. Verrät nie, was defekt ist.
export function naechsterHinweis(r) {
  if (r.lose) return 'anloeten';
  if (istGanz(r)) return hatFrisches(r) ? 'einschalten' : 'anfang';
  if (r.muell.length) return 'ersatz';
  if (hatFrisches(r)) return r.neu.some(id => istWeg(r, id)) ? 'einsetzen' : 'zusammenbauen';
  const { ersatz, unterwegs, schritte } = plan(r), geht = loesbar(r);
  if (ersatz.some(id => !unterwegs.includes(id) && istWeg(r, id) && !r.neu.includes(id))) return 'wegwerfen';
  return Object.keys(schritte).find(h => schritte[h].some(id => geht.includes(id))) || 'suchen';
}