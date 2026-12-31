// Start und Ablauf: Kunde kommt, erzählt, ich repariere, er zahlt und geht. Gespeichert wird nach jedem Schritt.
import { KUNDEN, STIMMUNGEN, ZEITEN, ZERTIFIKATE } from './werte.js';
import { neuerZustand, neuerAuftrag, kundeBedient, naechsteStimmung, bildVon } from './auftraege.js';
import { neueReparatur } from './reparatur.js';
import { nimmTeil, lagereEin, rechnung, zahleLohn, hat, geraeteVon, vorratVon, kaufHindernis, yen } from './laden.js';
import { fuelleInserate, bewegeMarkt, legeUm, ablageHindernis, inseriere, angeboteOffen } from './altgeraete.js';
import { erstelleAblage, beschrifte } from './ablage.js';
import { lade, sichere } from './speicher.js';
import { erstelleRaum, ladeBild } from './raum.js';
import { erstelleOberflaeche } from './oberflaeche.js';
import { erstelleWerkstatt } from './werkstatt.js';
import { erstelleComputer } from './computer.js';
import { erstelleTresor } from './tresor.js';
import { erstelleTon } from './ton.js';
import { zeigeTitel } from './titel.js';
import { LERNEN, SPAETER } from './texte.js';

const spiel = document.getElementById('spiel');
const alt = lade();
// `matte`: was ich gerade bearbeite, { auftrag, reparatur }. Altgeräte haben keinen Auftrag.
// `gast`: der Auftrag des Kunden, der am Fenster steht und dessen Gerät ich noch nicht angenommen habe.
let zustand = fuelleInserate(alt?.zustand || neuerZustand()), matte = alt?.reparatur ? { auftrag: alt.auftrag, reparatur: alt.reparatur } : null, gast = matte ? null : alt?.auftrag || null;
let werkstatt = null, computer = null, ablage = null;
const ton = erstelleTon();

const raum = erstelleRaum(spiel, a => { anzeige.zeigeBlick(a); werkstatt?.beiBlick(a); });
const anzeige = erstelleOberflaeche(spiel, {
  beiBlick: a => raum.schaue(a),
  beiStimmung: () => { wechsleStimmung(naechsteStimmung(zustand.stimmung)); speichere(); }
});
const warte = ms => new Promise(r => setTimeout(r, ms));
function speichere() { if (!sichere({ zustand, auftrag: matte ? matte.auftrag : gast, reparatur: matte?.reparatur || null })) anzeige.speicherVoll(); }

function wechsleStimmung(id) {
  zustand = { ...zustand, stimmung: id }; ton.setzeSzene({ stimmung: id });
  anzeige.zeigeStimmung(id);
  return raum.setzeStimmung(id).catch(() => {}); // Fehlt das Bild kurz, bleibt die alte Aussicht.
}

// Was gekauft ist, steht im Wagen. Fehlendes Werkzeug ist an der Wand nur als Umriss zu sehen.
function zeigeAusbau() {
  spiel.classList.toggle('hell', hat(zustand, 'lampe'));
  spiel.querySelectorAll('[data-ausbau]').forEach(e => { e.toggleAttribute('hidden', !hat(zustand, e.dataset.ausbau)); });
  spiel.querySelectorAll('[data-fehlt]').forEach(e => { e.toggleAttribute('hidden', hat(zustand, e.dataset.fehlt)); });
  ton.setzeSzene({ radio: hat(zustand, 'radio'), windspiel: hat(zustand, 'windspiel') });
  zeigeGeld(); werkstatt?.aktualisiere(); ablage?.zeichne();
}
// Ton ganz aus, oder nur das Radio: Man tippt es an wie ein echtes.
const tonKnopf = document.getElementById('ton'), radio = document.getElementById('radio');
function zeigeTon() {
  tonKnopf.setAttribute('aria-pressed', ton.an); tonKnopf.title = ton.an ? 'Ton ausschalten' : 'Ton einschalten';
  radio.setAttribute('aria-pressed', ton.radio); radio.querySelector('span').textContent = ton.radio ? 'Radio läuft' : 'Radio aus';
}
tonKnopf.onclick = () => { ton.schalte(); zeigeTon(); };
radio.onclick = () => { ton.schalteRadio(); zeigeTon(); };
spiel.addEventListener('click', e => { if (e.target.closest('button')) ton.spiele('knopf'); });

function zeigeGeld() { anzeige.zeigeGeld(zustand.geld, angeboteOffen(zustand) > 0 || ZERTIFIKATE.some(z => !kaufHindernis(zustand, z.id))); }

// --- Matte und Ablage ---
let wecke = () => {};
const wechsel = () => new Promise(f => { wecke = f; }); // meldet, wenn etwas von der Ablage auf die Matte kommt
function lege(platz = null) {
  const neu = legeUm(zustand, matte, platz); if (!neu) return false;
  zustand = neu.zustand; matte = neu.matte; speichere(); ablage.zeichne(); raum.schaue('vorne');
  werkstatt.unterbrich(); wecke(); return true;
}
const gebraucht = (geraet, teil) => [matte, ...zustand.ablage].some(p => p?.auftrag && p.reparatur.geraet === geraet && p.reparatur.muell.includes(teil));
const nameVon = auftrag => KUNDEN.find(k => k.id === auftrag.kunde).name;
const bild = (auftrag, ausdruck) => ladeBild(bildVon(auftrag.kunde, ausdruck));

let gastDa = false, gehoert = false; // Steht der Gast am Fenster, und hat er schon gegrüsst?
async function arbeite(sofort) {
  const m = matte, { name, text } = beschrifte(m); anzeige.schweige(); anzeige.mitte('Matte');
  const arbeit = werkstatt.repariere(m.auftrag ? nameVon(m.auftrag) : name, text, m.reparatur, r => { m.reparatur = r; speichere(); }, sofort);
  warte(600).then(() => { if (matte === m && !gastDa) raum.kundeWeg(); });
  const fertig = await arbeit;
  if (!fertig && matte) return; // getauscht, das nächste Gerät kommt gleich
  anzeige.mitte('Fenster');
  if (!m.auftrag || !fertig) {
    if (fertig) { matte = null; speichere(); }
    const geht = m.auftrag && !gastDa && await bild(m.auftrag, 'besorgt').catch(() => null);
    if (geht) raum.kundeKommt(geht, true);
    await werkstatt.raeumeAuf(); if (!geht) return;
    if (!matte) { anzeige.sage(nameVon(m.auftrag), SPAETER); await Promise.race([warte(ZEITEN.dankeZeigen), wechsel()]); anzeige.schweige(); }
    if (matte) raum.kundeWeg(); else { ton.spiele('schritte'); await raum.kundeGeht(); }
    return;
  }
  const { lohn, zuschlag, trinkgeld, finderlohn, abzug, rate } = rechnung(zustand, fertig), vorher = zustand.stimmung, gelernt = zustand.lernt;
  zustand = bewegeMarkt(kundeBedient(zahleLohn(zustand, fertig), m.auftrag.kunde, `${m.auftrag.geraet}-${m.auftrag.ursache}`));
  matte = null; speichere(); raum.schaue('vorne');
  // Steht schon jemand Neues am Fenster, lässt er dem Besitzer kurz den Vortritt.
  const froh = await bild(m.auftrag, 'erfreut').catch(() => null); if (froh) raum.kundeKommt(froh, true); gastDa = false;
  await werkstatt.raeumeAuf();
  zeigeGeld(); ton.spiele('muenzen');
  await anzeige.sage(nameVon(m.auftrag), m.auftrag.danke, null, `Lohn ${yen(lohn)}${zuschlag ? `, Zuschlag ${yen(zuschlag)}` : ''}${finderlohn ? `, Finderlohn ${yen(finderlohn)}` : ''}${trinkgeld ? `, Trinkgeld ${yen(trinkgeld)}` : ''}${abzug ? `, abgezogen ${yen(abzug)}` : ''}${rate ? `, Kreditrate ${yen(rate)}` : ''}`);
  await warte(ZEITEN.dankeZeigen);
  anzeige.schweige();
  ton.spiele('schritte'); await raum.kundeGeht();
  if (gelernt) { await anzeige.sage('Deine erste Reparatur', LERNEN.schluss, 'Verstanden'); anzeige.schweige(); }
  if (zustand.stimmung !== vorher) wechsleStimmung(zustand.stimmung);
}

// Fragt den Gast. false: Inzwischen liegt etwas anderes auf der Matte, er wartet.
const frage = (...was) => matte ? false : Promise.race([anzeige.sage(...was).then(() => true), wechsel().then(() => false)]);
let ersterGast = true;
async function empfange() {
  if (!gast || ersterGast) {
    await Promise.race([warte(ersterGast ? ZEITEN.ersterKunde : ZEITEN.pauseMin + Math.random() * (ZEITEN.pauseMax - ZEITEN.pauseMin)), wechsel()]);
    ersterGast = false; if (matte) return;
  }
  if (!gast) { gast = neuerAuftrag(zustand); gehoert = false; speichere(); }
  const name = nameVon(gast), [normal, besorgt] = await Promise.all(['normal', 'besorgt'].map(a => bild(gast, a)));
  if (matte) return;
  if (!gastDa) { ton.spiele('schritte'); gastDa = true; await raum.kundeKommt(gehoert ? besorgt : normal); ton.spiele('glocke'); }
  if (!gehoert) { if (!await frage(name, gast.gruss, 'Was ist passiert?')) return; gehoert = true; }
  raum.zeige(besorgt);
  if (!await frage(name, gast.problem, 'Gerät annehmen')) return;
  matte = { auftrag: gast, reparatur: neueReparatur(gast) }; gast = null; gastDa = false; speichere();
}

async function ablauf() {
  let sofort = !!matte;
  while (true) {
    try { if (matte) await arbeite(sofort); else await empfange(); }
    catch (e) { console.warn('Kunde übersprungen', e); if (!matte) gast = null; gastDa = false; raum.kundeWeg(); await warte(ZEITEN.pauseMax); }
    sofort = false;
  }
}

anzeige.zeigeBlick('vorne');
anzeige.zeigeStimmung(zustand.stimmung);
zeigeAusbau();
try {
  await Promise.all([raum.setzeStimmung(zustand.stimmung, true), ...['wagen-vorne', 'wagen-links', 'wagen-rechts', 'matte', 'titelbild'].map(n => ladeBild(`${n}.webp`))]);
} catch (e) { anzeige.ladefehler(); throw e; }
try {
  werkstatt = erstelleWerkstatt(spiel, {
    raum, ton, hat: id => hat(zustand, id), geraete: () => geraeteVon(zustand), vorrat: (g, t) => vorratVon(zustand, g, t), bestelle: () => computer.oeffne('material'), verkaufe: () => computer.oeffne('altgeraete', true),
    beiseite() { const grund = ablageHindernis(zustand, matte); if (!grund) lege(); return { voll: 'Auf der Ablage ist kein Platz mehr frei. Am Computer bekommst du weitere.', kunden: 'Es warten schon vier Kunden auf ihr Gerät. Repariere zuerst eines davon.' }[grund] || null; },
    nimmTeil(g, teil) { zustand = nimmTeil(zustand, g, teil); }, lagereEin(g, teil) { zustand = lagereEin(zustand, g, teil); },
    lernt: () => zustand.lernt, beendeLernen() { zustand = { ...zustand, lernt: false }; speichere(); }
  });
}
catch (e) { anzeige.ladefehler('Dieser Browser kann keine 3D-Bilder zeigen. Probiere es mit einem anderen oder neueren Browser.'); throw e; }
ablage = erstelleAblage(spiel, { zustand: () => zustand, matte: () => matte, nimm: lege, beiseite: () => lege() }); ablage.zeichne();
computer = erstelleComputer(spiel, { zustand: () => zustand, matte: () => matte, gebraucht, inseriereMatte() { if (lege()) { zustand = inseriere(zustand, zustand.ablage.length - 1); speichere(); zeigeAusbau(); } }, setze(neu) { zustand = neu; speichere(); zeigeAusbau(); }, klinge: ton.spiele, beiKauf(zertifikat) { ton.spiele(zertifikat ? 'stempel' : 'muenzen'); } });
erstelleTresor(spiel, { oeffnet: () => ton.spiele('heraus'), nimm(betrag) { if (betrag) { zustand = { ...zustand, geld: zustand.geld + betrag }; speichere(); ton.spiele('muenzen'); zeigeGeld(); } return zustand.geld; } });
zeigeTon();
// Installierte Fassung: startet auch ohne Internet. Auf dem Testserver nicht, dort zählt immer die neuste Datei.
if ('serviceWorker' in navigator && location.protocol === 'https:') {
  // Kommt eine neue Fassung an, während noch das Titelbild steht, startet sie gleich. Mitten im Spiel erst beim nächsten Mal.
  if (navigator.serviceWorker.controller) navigator.serviceWorker.addEventListener('controllerchange', () => { if (!document.getElementById('titel').hidden) location.reload(); }, { once: true });
  navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).catch(() => {});
}
const wahl = zeigeTitel(spiel, alt && { geld: zustand.geld, bedient: zustand.bedient });
anzeige.bereit();
STIMMUNGEN.forEach(s => ladeBild(`gasse-${s.id}.webp`).catch(() => {}));
if (await wahl === 'neu' && alt) { zustand = fuelleInserate(neuerZustand()); matte = gast = null; speichere(); wechsleStimmung(zustand.stimmung); zeigeAusbau(); }
ton.wecke();
ablauf();
