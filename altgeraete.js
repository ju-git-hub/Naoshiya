// Alte Geräte aus Inseraten: kaufen, zerlegen, gute Teile ins Lager. Ohne Bildschirm, damit testbar.
import { PREISE, INSERATE_PRO_GERAET, INSERATE_MIN, INSERATE_WECHSEL, ALTPREIS, ABLAGE_PLAETZE } from './werte.js';
import { INSERATE, VERKAEUFER, ORTE } from './texte.js';
import { geraeteVon } from './laden.js';

const eines = (liste, zufall) => liste[Math.floor(zufall() * liste.length)];

// Ein Inserat. `kaputt` steht nirgends, der Text lässt es nur ahnen. Mindestens ein Teil ist gut, mindestens eines kaputt.
export function neuesInserat(geraet, zufall = Math.random, nicht = []) {
  const arten = INSERATE[geraet], frei = arten.filter(a => !nicht.includes(a.text)), { titel, text, sicher, sonst } = eines(frei.length ? frei : arten, zufall);
  const teile = Object.keys(PREISE[geraet]), kaputt = teile.filter(t => sicher.includes(t) || zufall() < sonst);
  if (!kaputt.length) kaputt.push(eines(teile, zufall));
  if (kaputt.length === teile.length) kaputt.splice(teile.indexOf(eines(teile.filter(t => !sicher.includes(t)), zufall)), 1);
  // Der Preis folgt dem, was der Text verspricht, nicht dem, was wirklich drin ist. Der Chip zählt nicht, für den braucht man das Löten.
  const erwartet = teile.reduce((s, t) => s + (t === 'chip' || sicher.includes(t) ? 0 : PREISE[geraet][t] * (1 - sonst)), 0);
  return { nr: Math.floor(zufall() * 1e9), geraet, titel, text, kaputt, preis: Math.max(200, Math.round(erwartet * (ALTPREIS + (zufall() - .5) * .2) / 50) * 50), von: `${eines(VERKAEUFER, zufall)}, ${eines(ORTE, zufall)}` };
}

// Füllt die Seite auf, neue Inserate kommen hinten dazu. `wechsel`: Die ältesten verschwinden, zum Beispiel nach jedem Kunden.
export function fuelleInserate(zustand, wechsel = false, zufall = Math.random) {
  const inserate = zustand.inserate.slice(wechsel ? INSERATE_WECHSEL : 0), geraete = geraeteVon(zustand);
  while (true) {
    // Zuerst Geräte, von denen es noch zu wenige gibt
    const fehlt = geraete.filter(g => inserate.filter(i => i.geraet === g).length < INSERATE_PRO_GERAET);
    if (!fehlt.length && inserate.length >= INSERATE_MIN) break;
    inserate.push(neuesInserat(eines(fehlt.length ? fehlt : geraete, zufall), zufall, inserate.map(i => i.text)));
  }
  return { ...zustand, inserate };
}

export const neueZerlegung = ({ geraet, kaputt, text }) => ({ geraet, alt: true, text, kaputt, defekt: null, art: null, raus: [], muell: [], neu: [], gereinigt: false, lose: false, falsch: 0 });

export const platzFrei = zustand => zustand.ablage.length < ABLAGE_PLAETZE;
// Warum ein Kauf gerade nicht geht. null heisst: kaufen erlaubt.
export function altHindernis(zustand, nr) {
  const i = zustand.inserate.find(x => x.nr === nr);
  return !i ? 'weg' : !platzFrei(zustand) ? 'voll' : zustand.geld < i.preis ? 'geld' : null;
}
export function kaufeAlt(zustand, nr, zufall = Math.random) {
  if (altHindernis(zustand, nr)) return zustand;
  const i = zustand.inserate.find(x => x.nr === nr);
  return fuelleInserate({ ...zustand, geld: zustand.geld - i.preis, inserate: zustand.inserate.filter(x => x !== i), ablage: [...zustand.ablage, { auftrag: null, reparatur: neueZerlegung(i) }] }, false, zufall);
}

// Tauscht, was auf der Matte liegt, mit einem Platz auf der Ablage. Ohne `platz` kommt es nur auf die Seite.
export function legeUm(zustand, matte, platz = null) {
  const ablage = [...zustand.ablage];
  if (platz === null) { if (!matte || !platzFrei(zustand)) return null; ablage.push(matte); return { zustand: { ...zustand, ablage }, matte: null }; }
  if (!ablage[platz]) return null;
  const [neu] = ablage.splice(platz, 1, ...(matte ? [matte] : []));
  return { zustand: { ...zustand, ablage }, matte: neu };
}
