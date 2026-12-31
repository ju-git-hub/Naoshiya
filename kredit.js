// Kredite am Computer. Ohne Bildschirm, damit testbar.
// Im Spielstand: `kredit` ist null oder { betrag, rest, rate, zins }. `rest` enthält den Zins.
import { KREDITE } from './werte.js';

const angebot = id => KREDITE.find(k => k.id === id);
export const gesamt = k => Math.round(k.betrag * (1 + k.zins));
export const rateVon = k => Math.ceil(gesamt(k) / k.raten);

// Warum es diesen Kredit gerade nicht gibt. null heisst: erlaubt.
export function kreditHindernis(zustand, id) {
  return zustand.kredit ? 'laeuft' : zustand.bedient < angebot(id).ab ? 'kunden' : null;
}
export function nimmKredit(zustand, id) {
  if (kreditHindernis(zustand, id)) return zustand;
  const k = angebot(id);
  return { ...zustand, geld: zustand.geld + k.betrag, kredit: { betrag: k.betrag, zins: k.zins, rest: gesamt(k), rate: rateVon(k) } };
}

// Was von diesem Lohn an die Bank geht. Nie mehr, als da ist.
export const faelligeRate = ({ kredit }, lohn) => kredit ? Math.min(kredit.rate, kredit.rest, lohn) : 0;
export function zahleRate(kredit, rate) {
  return !kredit || kredit.rest <= rate ? null : { ...kredit, rest: kredit.rest - rate };
}

// Wer alles auf einmal zurückzahlt, spart den Zins auf dem Rest.
export const abloesung = ({ rest, zins }) => Math.ceil(rest / (1 + zins));
export function loeseAb(zustand) {
  const { kredit, geld } = zustand;
  return !kredit || geld < abloesung(kredit) ? zustand : { ...zustand, geld: geld - abloesung(kredit), kredit: null };
}
