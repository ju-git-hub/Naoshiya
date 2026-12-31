// Der Gebrauchtmarkt und die Ablage: kaufen, ausschlachten oder reparieren, verkaufen. Ohne Bildschirm, damit testbar.
import { PREISE, WERT, MARKT, INSERATE_PRO_GERAET, INSERATE_MIN, INSERATE_TEILE, INSERATE_WEG, GANZ_CHANCE, ALTPREIS, ANGEBOTE_MAX, ABLAGE_PLAETZE, PLATZPREISE, KUNDENGERAETE_MAX } from './werte.js';
import { INSERATE, GANZE, EINZELNE, VERKAEUFER, ORTE, GERAETENAMEN, TEILNAMEN } from './texte.js';
import { geraeteVon, vorratHindernis, lagereEin } from './laden.js';
import { einschalten } from './reparatur.js';

const eines = (liste, zufall) => liste[Math.floor(zufall() * liste.length)];
const zwischen = ([a, b], zufall) => a + zufall() * (b - a);
const runde = (n, mindestens = 100) => Math.max(mindestens, Math.round(n / 50) * 50);
const nummer = zufall => Math.floor(zufall() * 1e9);
const wer = zufall => `${eines(VERKAEUFER, zufall)}, ${eines(ORTE, zufall)}`;

// --- Inserate ---
// `basis` ist der Preis bei gewöhnlichem Markt, `preis` der von heute, `vorher` der von gestern, falls er anders war.
// Ein defektes Gerät. `kaputt` steht nirgends, der Text lässt es nur ahnen. Mindestens ein Teil ist gut, mindestens eines kaputt.
export function neuesInserat(geraet, zufall = Math.random, nicht = []) {
  const arten = INSERATE[geraet], frei = arten.filter(a => !nicht.includes(a.text)), { titel, text, sicher, sonst } = eines(frei.length ? frei : arten, zufall);
  const teile = Object.keys(PREISE[geraet]), kaputt = teile.filter(t => sicher.includes(t) || zufall() < sonst);
  if (!kaputt.length) kaputt.push(eines(teile, zufall));
  if (kaputt.length === teile.length) kaputt.splice(teile.indexOf(eines(teile.filter(t => !sicher.includes(t)), zufall)), 1);
  // Der Preis folgt dem, was der Text verspricht, nicht dem, was wirklich drin ist. Der Chip zählt nicht, für den braucht man das Löten.
  const erwartet = teile.reduce((s, t) => s + (t === 'chip' || sicher.includes(t) ? 0 : PREISE[geraet][t] * (1 - sonst)), 0);
  const basis = runde(erwartet * (ALTPREIS + (zufall() - .5) * .2), 200);
  return { nr: nummer(zufall), art: 'defekt', geraet, titel, text, kaputt, basis, preis: basis, von: wer(zufall) };
}
// Ein Gerät, das läuft
export function neuesGanzes(geraet, zufall = Math.random) {
  const { titel, text } = eines(GANZE, zufall), basis = runde(WERT[geraet] * zwischen([.85, 1.2], zufall));
  return { nr: nummer(zufall), art: 'ganz', geraet, titel: GERAETENAMEN[geraet] + titel, text, kaputt: [], basis, preis: basis, von: wer(zufall) };
}
// Ein einzelnes gutes Teil. Manchmal günstiger als neu, manchmal nicht.
export function neuesTeil(geraet, zufall = Math.random) {
  const teil = eines(Object.keys(PREISE[geraet]), zufall), basis = runde(PREISE[geraet][teil] * zwischen([.5, 1.25], zufall));
  return { nr: nummer(zufall), art: 'teil', geraet, teil, titel: `${TEILNAMEN[teil]} für ${GERAETENAMEN[geraet]}`, text: eines(EINZELNE, zufall), kaputt: [], basis, preis: basis, von: wer(zufall) };
}

// --- Markt ---
// `markt`: Was ein Gerät gerade kostet, 1 ist gewöhnlich. `marktVorher`: wie es vor dem letzten Kunden war.
const kurs = (zustand, geraet) => zustand.markt[geraet] || 1;
export const marktpreis = (zustand, geraet) => runde(WERT[geraet] * kurs(zustand, geraet));
export const markttrend = (zustand, geraet) => Math.sign(kurs(zustand, geraet) - (zustand.marktVorher[geraet] || kurs(zustand, geraet)));
function neuerMarkt(markt, bewegt, zufall) {
  return Object.fromEntries(Object.keys(PREISE).map(g => {
    if (!markt[g]) return [g, Math.round(zwischen([.8, 1.2], zufall) * 100) / 100];
    if (!bewegt) return [g, markt[g]];
    const neu = markt[g] + (1 - markt[g]) * MARKT.zurueck + (zufall() - .5) * MARKT.sprung;
    return [g, Math.round(Math.min(MARKT.max, Math.max(MARKT.min, neu)) * 100) / 100];
  }));
}

// Füllt die Seite auf, neue Inserate kommen hinten dazu. `wechsel`: Der Markt bewegt sich, einige Inserate verschwinden und Preise ändern.
export function fuelleInserate(zustand, wechsel = false, zufall = Math.random) {
  const geraete = geraeteVon(zustand), neu = { ...zustand, markt: neuerMarkt(zustand.markt, wechsel, zufall), marktVorher: wechsel ? zustand.markt : zustand.marktVorher };
  const heute = i => runde(i.basis * kurs(neu, i.geraet));
  let inserate = zustand.inserate;
  if (wechsel) inserate = inserate.filter(() => zufall() > INSERATE_WEG).map(({ vorher, ...i }) => ({ ...i, preis: heute(i), ...(heute(i) !== i.preis && { vorher: i.preis }) }));
  inserate = [...inserate]; const alte = inserate.length;
  const dazu = i => inserate.push({ ...i, preis: heute(i) }), geraet = g => dazu(zufall() < GANZ_CHANCE ? neuesGanzes(g, zufall) : neuesInserat(g, zufall, inserate.map(i => i.text)));
  // Wie viel es gibt, schwankt. Unter das Mindeste fällt es nie.
  const fuelle = ([min, max], zaehle, tu) => { if (!wechsel && zaehle() >= min) return; for (let ziel = Math.round(zwischen([min, max], zufall)); zaehle() < ziel;) tu(); };
  for (const g of geraete) fuelle(INSERATE_PRO_GERAET, () => inserate.filter(i => i.geraet === g && i.art !== 'teil').length, () => geraet(g));
  fuelle(INSERATE_TEILE, () => inserate.filter(i => i.art === 'teil').length, () => dazu(neuesTeil(eines(geraete, zufall), zufall)));
  while (inserate.length < INSERATE_MIN) geraet(eines(geraete, zufall));
  // Die Nummer ist zufällig, so stehen Geräte und Teile bunt gemischt.
  return { ...neu, inserate: [...inserate.slice(0, alte), ...inserate.slice(alte).sort((x, y) => x.nr - y.nr)] };
}

export const neueZerlegung = ({ geraet, kaputt, text, art }) => ({ geraet, alt: true, text, kaputt, defekt: null, art: null, raus: [], muell: [], neu: [], gereinigt: false, lose: false, falsch: 0, ...(art === 'ganz' && { geprueft: true }) });

// --- Ablage ---
export const platzFrei = zustand => zustand.ablage.length < zustand.plaetze;
export const platzPreis = zustand => PLATZPREISE[zustand.plaetze - ABLAGE_PLAETZE] || null; // null: mehr geht nicht
export function kaufePlatz(zustand) {
  const preis = platzPreis(zustand);
  return !preis || zustand.geld < preis ? zustand : { ...zustand, geld: zustand.geld - preis, plaetze: zustand.plaetze + 1 };
}
// Warum das Gerät auf der Matte nicht auf die Ablage kann, auf einen freien Platz oder im Tausch. null heisst: geht.
export function ablageHindernis(zustand, matte, platz = null) {
  if (platz === null && !platzFrei(zustand)) return 'voll';
  // Sonst gibt es irgendwann keine Kunden mehr, die noch kommen könnten.
  const wartend = zustand.ablage.filter((p, i) => p.auftrag && i !== platz).length;
  return matte?.auftrag && wartend >= KUNDENGERAETE_MAX ? 'kunden' : null;
}
// Tauscht, was auf der Matte liegt, mit einem Platz auf der Ablage. Ohne `platz` kommt es nur auf die Seite.
export function legeUm(zustand, matte, platz = null) {
  const ablage = [...zustand.ablage]; if (ablageHindernis(zustand, matte, platz)) return null;
  if (platz === null) { if (!matte) return null; ablage.push(matte); return { zustand: { ...zustand, ablage }, matte: null }; }
  if (!ablage[platz]) return null;
  const [{ verkauf, ...neu }] = ablage.splice(platz, 1, ...(matte ? [matte] : [])); // Was ich wieder hervorhole, ist nicht mehr zu verkaufen.
  return { zustand: { ...zustand, ablage }, matte: neu };
}

// --- Kaufen ---
// Warum ein Kauf gerade nicht geht. null heisst: kaufen erlaubt.
export function altHindernis(zustand, nr) {
  const i = zustand.inserate.find(x => x.nr === nr);
  return !i ? 'weg' : i.art === 'teil' ? vorratHindernis(zustand, i.geraet, i.teil) || (zustand.geld < i.preis ? 'geld' : null) : !platzFrei(zustand) ? 'voll' : zustand.geld < i.preis ? 'geld' : null;
}
export function kaufeAlt(zustand, nr, zufall = Math.random) {
  if (altHindernis(zustand, nr)) return zustand;
  const i = zustand.inserate.find(x => x.nr === nr), bezahlt = { ...zustand, geld: zustand.geld - i.preis, inserate: zustand.inserate.filter(x => x !== i) };
  return fuelleInserate(i.art === 'teil' ? lagereEin(bezahlt, i.geraet, i.teil) : { ...bezahlt, ablage: [...zustand.ablage, { auftrag: null, reparatur: neueZerlegung(i) }] }, false, zufall);
}

// --- Verkaufen ---
// Verkaufen lässt sich nur, was mir gehört, ganz ist und beim Einschalten gelaufen ist.
export const laeuft = r => !!r.alt && !!r.geprueft && einschalten(r) === 'gut';
const aendere = (zustand, platz, tu) => ({ ...zustand, ablage: zustand.ablage.map((p, i) => i === platz ? tu(p) : p) });
export function inseriere(zustand, platz) {
  const p = zustand.ablage[platz];
  return !p || p.verkauf || !laeuft(p.reparatur) ? zustand : aendere(zustand, platz, x => ({ ...x, verkauf: { angebote: [] } }));
}
// Nach jedem Kunden: Einige ziehen ihr Angebot zurück, neue kommen dazu. Mindestens eines liegt immer da.
export function neueAngebote(zustand, zufall = Math.random) {
  return { ...zustand, ablage: zustand.ablage.map(p => {
    if (!p.verkauf) return p;
    const angebote = p.verkauf.angebote.filter(() => zufall() > .3), g = p.reparatur.geraet;
    if (!angebote.length || angebote.length < ANGEBOTE_MAX && zufall() < .6) angebote.push({ nr: nummer(zufall), von: wer(zufall), preis: runde(WERT[g] * kurs(zustand, g) * zwischen([.7, 1.2], zufall)) });
    return { ...p, verkauf: { angebote } };
  }) };
}
export const angeboteOffen = zustand => zustand.ablage.reduce((s, p) => s + (p.verkauf?.angebote.length || 0), 0);
export function nimmAn(zustand, platz, nr) {
  const a = zustand.ablage[platz]?.verkauf?.angebote.find(x => x.nr === nr);
  return a ? { ...zustand, geld: zustand.geld + a.preis, ablage: zustand.ablage.filter((_, i) => i !== platz) } : zustand;
}
// Ein Kunde ist gegangen, der Markt bewegt sich.
export const bewegeMarkt = (zustand, zufall = Math.random) => neueAngebote(fuelleInserate(zustand, true, zufall), zufall);
