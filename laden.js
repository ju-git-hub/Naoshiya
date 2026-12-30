// Geld, Lohn und alles, was man kaufen kann. Ohne Bildschirm.
import { PREISE, LOHN, TRINKGELD, GERAETE_AM_ANFANG, ZERTIFIKATE, WERKZEUGE, DEKO, VORRAT_RABATT, VORRAT_MAX } from './werte.js';

// --- Laden am Computer ---
const KATALOG = [...ZERTIFIKATE, ...WERKZEUGE, ...DEKO];
const artikel = id => KATALOG.find(a => a.id === id);
export const kenntArtikel = id => !!artikel(id);
export const hat = (zustand, id) => zustand.ausbau.includes(id);
// Welche Geräte die Kunden bringen.
export const geraeteVon = zustand => [...GERAETE_AM_ANFANG, ...ZERTIFIKATE.filter(z => z.geraet && hat(zustand, z.id)).map(z => z.geraet)];

// Warum ein Kauf gerade nicht geht. null heisst: kaufen erlaubt.
export function kaufHindernis(zustand, id) {
  const { preis, braucht } = artikel(id);
  if (hat(zustand, id)) return 'gekauft';
  if (braucht && !hat(zustand, braucht)) return 'braucht';
  return zustand.geld < preis ? 'geld' : null;
}
// Mit einem neuen Zertifikat bringt der nächste Kunde gleich dieses Gerät.
export function kaufe(zustand, id) {
  if (kaufHindernis(zustand, id)) return zustand;
  const { preis, geraet } = artikel(id);
  return { ...zustand, geld: zustand.geld - preis, ausbau: [...zustand.ausbau, id], neu: geraet || zustand.neu };
}

// --- Ersatzteile ---
export const vorratVon = (zustand, geraet, teil) => zustand.vorrat[`${geraet}-${teil}`] || 0;
const setzeVorrat = (zustand, geraet, teil, n) => ({ ...zustand, vorrat: { ...zustand.vorrat, [`${geraet}-${teil}`]: n } });
export const vorratPreis = (geraet, teil) => Math.round(PREISE[geraet][teil] * (1 - VORRAT_RABATT) / 10) * 10;
export function bestellHindernis(zustand, geraet, teil) {
  return vorratVon(zustand, geraet, teil) >= VORRAT_MAX ? 'voll' : zustand.geld < vorratPreis(geraet, teil) ? 'geld' : null;
}
export function bestelle(zustand, geraet, teil) {
  if (bestellHindernis(zustand, geraet, teil)) return zustand;
  return setzeVorrat({ ...zustand, geld: zustand.geld - vorratPreis(geraet, teil) }, geraet, teil, vorratVon(zustand, geraet, teil) + 1);
}
// Am Regal: zuerst aus dem Vorrat, sonst zum vollen Preis.
// Fehlt Geld, wird der Rest später vom Lohn abgezogen. Unter null geht es nie.
export function nimmTeil(zustand, geraet, teil) {
  const n = vorratVon(zustand, geraet, teil);
  if (n) return setzeVorrat(zustand, geraet, teil, n - 1);
  const rest = zustand.geld - PREISE[geraet][teil];
  return { ...zustand, geld: Math.max(0, rest), schuld: zustand.schuld + Math.max(0, -rest) };
}

// --- Lohn ---
export function rechnung(zustand, reparatur) {
  const trinkgeld = reparatur.falsch ? 0 : TRINKGELD;
  const lohn = LOHN[reparatur.geraet];
  return { lohn, trinkgeld, abzug: Math.min(zustand.schuld, lohn + trinkgeld) };
}
export function zahleLohn(zustand, reparatur) {
  const { lohn, trinkgeld, abzug } = rechnung(zustand, reparatur);
  return { ...zustand, geld: zustand.geld + lohn + trinkgeld - abzug, schuld: zustand.schuld - abzug };
}
export const yen = n => '¥ ' + String(n).replace(/\B(?=(\d{3})+$)/g, '’');