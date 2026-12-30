// Die Einführung beim ersten Kunden: ein Handy mit totem Akku, Schritt für Schritt. Ohne Bildschirm, damit testbar.
import { istWeg, istGanz, imMuell, hatFrisches, einsetzbar, plan } from './reparatur.js';
import { LERNEN } from './texte.js';

const REIHE = ['s1', 's2', 'rand', 'bildschirm', 'p1', 'p2', 'platte', 'stecker', 'akku'];

// Was als Nächstes zu tun ist: { text, ziel }. `ziel` sagt, worauf der Ring zeigt.
// null: Wer eigene Wege geht, bekommt die gewöhnlichen Hinweise.
export function lernschritt(r, { werkzeug = null, gemessen = false, getestet = null, ansicht = 'vorne' } = {}) {
  if (r.geraet !== 'handy' || r.defekt !== 'akku') return null;
  if (['ladebuchse', 'chip'].some(id => istWeg(r, id)) || r.lose || imMuell(r, 'bildschirm')) return null;
  const neu = r.neu.includes('akku');
  if (imMuell(r, 'akku')) return ansicht === 'links' ? { text: LERNEN.kiste, ziel: 'kiste:akku' } : { text: LERNEN.regal, ziel: 'blick:links' };
  if (ansicht !== 'vorne') return { text: '', ziel: 'blick:vorne' };
  if (istGanz(r)) {
    if (getestet === 'gut') return { text: LERNEN.zurueck, ziel: 'knopf' };
    if (hatFrisches(r)) return { text: LERNEN.einschalten, ziel: 'knopf' };
    if (r.getestet === undefined) return { text: LERNEN.anfang, ziel: 'knopf' };
  }
  if (neu) {
    if (istGanz(r)) return null;
    const id = einsetzbar(r).find(x => istWeg(r, x));
    return { text: id === 'akku' ? LERNEN.einsetzen : LERNEN.zusammenbauen, ziel: `teil:${id}` };
  }
  if (istWeg(r, 'akku')) return { text: LERNEN.wegwerfen, ziel: 'teil:akku' };
  const mit = (id, w, text) => w && werkzeug !== w ? { text: LERNEN.nimm[w], ziel: `werkzeug:${w}` } : { text, ziel: id };
  if (istWeg(r, 'bildschirm') && !gemessen && !istWeg(r, 'p1') && !istWeg(r, 'p2')) return mit('teil:mess0', 'messgeraet', LERNEN.messen);
  const id = REIHE.find(x => !istWeg(r, x));
  return mit(id === 'rand' ? 'kante' : `teil:${id}`, plan(r).teile[id].werkzeug, LERNEN[id]);
}
