// Start und Ablauf: Kunde kommt, erzählt, ich repariere, er zahlt und geht. Gespeichert wird nach jedem Schritt.
import { KUNDEN, STIMMUNGEN, ZEITEN, ZERTIFIKATE } from './werte.js';
import { neuerZustand, neuerAuftrag, kundeBedient, naechsteStimmung, bildVon } from './auftraege.js';
import { neueReparatur } from './reparatur.js';
import { nimmTeil, rechnung, zahleLohn, hat, vorratVon, kaufHindernis, yen } from './laden.js';
import { lade, sichere } from './speicher.js';
import { erstelleRaum, ladeBild } from './raum.js';
import { erstelleOberflaeche } from './oberflaeche.js';
import { erstelleWerkstatt } from './werkstatt.js';
import { erstelleComputer } from './computer.js';

const spiel = document.getElementById('spiel');
const alt = lade();
let zustand = alt?.zustand || neuerZustand(), auftrag = alt?.auftrag || null, reparatur = alt?.reparatur || null;
let werkstatt = null;

const raum = erstelleRaum(spiel, a => { anzeige.zeigeBlick(a); werkstatt?.beiBlick(a); });
const anzeige = erstelleOberflaeche(spiel, {
  beiBlick: a => raum.schaue(a),
  beiStimmung: () => { wechsleStimmung(naechsteStimmung(zustand.stimmung)); speichere(); }
});
const warte = ms => new Promise(r => setTimeout(r, ms));
function speichere() { if (!sichere({ zustand, auftrag, reparatur })) anzeige.speicherVoll(); }

function wechsleStimmung(id) {
  zustand = { ...zustand, stimmung: id };
  anzeige.zeigeStimmung(id);
  return raum.setzeStimmung(id).catch(() => {}); // Fehlt das Bild kurz, bleibt die alte Aussicht.
}

// Was gekauft ist, steht im Wagen. Fehlendes Werkzeug ist an der Wand nur als Umriss zu sehen.
function zeigeAusbau() {
  spiel.classList.toggle('hell', hat(zustand, 'lampe'));
  spiel.querySelectorAll('[data-ausbau]').forEach(e => { e.toggleAttribute('hidden', !hat(zustand, e.dataset.ausbau)); });
  spiel.querySelectorAll('[data-fehlt]').forEach(e => { e.toggleAttribute('hidden', hat(zustand, e.dataset.fehlt)); });
  zeigeGeld(); werkstatt?.aktualisiere();
}
function zeigeGeld() { anzeige.zeigeGeld(zustand.geld, ZERTIFIKATE.some(z => !kaufHindernis(zustand, z.id))); }

async function bediene() {
  const name = KUNDEN.find(k => k.id === auftrag.kunde).name;
  const [normal, besorgt, erfreut] = await Promise.all(['normal', 'besorgt', 'erfreut'].map(a => ladeBild(bildVon(auftrag.kunde, a))));
  const weiter = !!reparatur; // angefangene Reparatur aus dem Spielstand
  await raum.kundeKommt(weiter ? besorgt : normal, weiter);
  if (!weiter) {
    await anzeige.sage(name, auftrag.gruss, 'Was ist passiert?');
    raum.zeige(besorgt);
    await anzeige.sage(name, auftrag.problem, 'Gerät annehmen');
    anzeige.schweige();
    reparatur = neueReparatur(auftrag); speichere();
  }
  anzeige.mitte('Matte');
  reparatur = await werkstatt.repariere(auftrag, name, reparatur, r => { reparatur = r; speichere(); }, weiter);

  const { lohn, trinkgeld, abzug } = rechnung(zustand, reparatur), danke = auftrag.danke, vorher = zustand.stimmung;
  zustand = kundeBedient(zahleLohn(zustand, reparatur), auftrag.kunde, `${auftrag.geraet}-${auftrag.ursache}`);
  auftrag = reparatur = null; speichere();
  raum.zeige(erfreut); raum.schaue('vorne');
  await werkstatt.raeumeAuf(); anzeige.mitte('Fenster');
  zeigeGeld();
  await anzeige.sage(name, danke, null, `Lohn ${yen(lohn)}${trinkgeld ? `, Trinkgeld ${yen(trinkgeld)}` : ''}${abzug ? `, abgezogen ${yen(abzug)}` : ''}`);
  await warte(ZEITEN.dankeZeigen);
  anzeige.schweige();
  await raum.kundeGeht();
  if (zustand.stimmung !== vorher) wechsleStimmung(zustand.stimmung);
}

async function ablauf() {
  await warte(reparatur ? 0 : ZEITEN.ersterKunde);
  while (true) {
    if (!auftrag) { auftrag = neuerAuftrag(zustand); speichere(); }
    try { await bediene(); }
    catch (e) { console.warn('Kunde übersprungen', e); auftrag = reparatur = null; await warte(ZEITEN.pauseMax); continue; }
    await warte(ZEITEN.pauseMin + Math.random() * (ZEITEN.pauseMax - ZEITEN.pauseMin));
  }
}

anzeige.zeigeBlick('vorne');
anzeige.zeigeStimmung(zustand.stimmung);
zeigeAusbau();
try {
  await Promise.all([raum.setzeStimmung(zustand.stimmung, true), ...['wagen-vorne', 'wagen-links', 'wagen-rechts', 'matte'].map(n => ladeBild(`${n}.webp`))]);
} catch (e) { anzeige.ladefehler(); throw e; }
try { werkstatt = erstelleWerkstatt(spiel, { raum, hat: id => hat(zustand, id), vorrat: (g, t) => vorratVon(zustand, g, t), nimmTeil(teil) { zustand = nimmTeil(zustand, auftrag.geraet, teil); zeigeGeld(); } }); }
catch (e) { anzeige.ladefehler('Dieser Browser kann keine 3D-Bilder zeigen. Probiere es mit einem anderen oder neueren Browser.'); throw e; }
erstelleComputer(spiel, { zustand: () => zustand, setze(neu) { zustand = neu; speichere(); zeigeAusbau(); } });
anzeige.bereit();
STIMMUNGEN.forEach(s => ladeBild(`gasse-${s.id}.webp`).catch(() => {}));
ablauf();
