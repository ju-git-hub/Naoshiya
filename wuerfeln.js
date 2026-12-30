// Gerade oder ungerade (Chō-han): die Regeln, ohne Bildschirm, damit testbar.
import { EINSAETZE, WUERFEL_QUOTE } from './werte.js';

export const wirf = (zufall = Math.random) => [0, 0].map(() => 1 + Math.floor(zufall() * 6));
export const istGerade = ([a, b]) => (a + b) % 2 === 0;
export const kannSetzen = (zustand, einsatz) => EINSAETZE.includes(einsatz) && zustand.geld >= einsatz;
export const gewinnVon = einsatz => Math.round(einsatz * WUERFEL_QUOTE);

// Der Einsatz geht vor dem Wurf weg. So hilft es nicht, die Seite im letzten Moment neu zu laden.
export const bezahle = (zustand, einsatz) => kannSetzen(zustand, einsatz) ? { ...zustand, geld: zustand.geld - einsatz } : zustand;
export const zahleGewinn = (zustand, einsatz) => ({ ...zustand, geld: zustand.geld + gewinnVon(einsatz) });
