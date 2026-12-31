// Geld, Lohn und alles, was man kaufen kann. Ohne Bildschirm.
import { faelligeRate, zahleRate } from './kredit.js';
import { PREISE, LOHN, TRINKGELD, ZUSCHLAG, FINDERLOHN, GERAETE_AM_ANFANG, ZERTIFIKATE, WERKZEUGE, DEKO, VORRAT_MAX } from './werte.js';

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
export const teilPreis = (geraet, teil) => PREISE[geraet][teil];
export const vorratHindernis = (zustand, geraet, teil) => vorratVon(zustand, geraet, teil) >= VORRAT_MAX ? 'lager' : null;
// `dringend`: Das Teil fehlt gerade auf der Matte. Dann geht es auch ohne Geld auf Rechnung,
// der Rest wird vom nächsten Lohn abgezogen. So bleibt man nie stecken, und das Geld fällt nie unter null.
export function bestellHindernis(zustand, geraet, teil, dringend = false) {
  return vorratVon(zustand, geraet, teil) >= VORRAT_MAX ? 'voll' : zustand.geld < teilPreis(geraet, teil) && !(dringend && !vorratVon(zustand, geraet, teil)) ? 'geld' : null;
}
export function bestelle(zustand, geraet, teil, dringend = false) {
  if (bestellHindernis(zustand, geraet, teil, dringend)) return zustand;
  const rest = zustand.geld - teilPreis(geraet, teil);
  return lagereEin({ ...zustand, geld: Math.max(0, rest), schuld: zustand.schuld + Math.max(0, -rest) }, geraet, teil);
}
export function lagereEin(zustand, geraet, teil) {
  const n = vorratVon(zustand, geraet, teil);
  return n >= VORRAT_MAX ? zustand : setzeVorrat(zustand, geraet, teil, n + 1);
}
// Aus dem Lager nehmen. Ist nichts da, bleibt alles, wie es ist.
export function nimmTeil(zustand, geraet, teil) {
  const n = vorratVon(zustand, geraet, teil);
  return n ? setzeVorrat(zustand, geraet, teil, n - 1) : zustand;
}

// --- Lohn ---
export function rechnung(zustand, reparatur) {
  const trinkgeld = reparatur.falsch ? 0 : TRINKGELD;
  const lohn = LOHN[reparatur.geraet], zuschlag = Object.keys(ZUSCHLAG).reduce((s, k) => s + (reparatur[k] ? ZUSCHLAG[k] : 0), 0);
  const finderlohn = reparatur.fund?.weg && !reparatur.fund.schuld ? FINDERLOHN : 0, ganz = lohn + zuschlag + trinkgeld + finderlohn;
  const abzug = Math.min(zustand.schuld, ganz);
  return { lohn, zuschlag, trinkgeld, finderlohn, ganz, abzug, rate: faelligeRate(zustand, ganz - abzug) };
}
export function zahleLohn(zustand, reparatur) {
  const { ganz, abzug, rate } = rechnung(zustand, reparatur);
  return { ...zustand, geld: zustand.geld + ganz - abzug - rate, schuld: zustand.schuld - abzug, kredit: zahleRate(zustand.kredit, rate) };
}
export const yen = n => '¥ ' + String(n).replace(/\B(?=(\d{3})+$)/g, '’');