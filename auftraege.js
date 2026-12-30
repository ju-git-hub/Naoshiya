// Wer kommt wann mit welchem Problem. Reine Regeln ohne Bildschirm, damit testbar.
import { KUNDEN, ANZEICHEN, STIMMUNGEN, ERSTE_STIMMUNG, KUNDEN_PRO_STIMMUNG, KUNDE_PAUSE, GERN_GEWICHT, STARTGELD } from './werte.js';
import { GRUSS, PROBLEM, DANKE } from './texte.js';
import { geraeteVon, hat } from './laden.js';

export function neuerZustand() {
  return { stimmung: ERSTE_STIMMUNG, bedient: 0, letzteKunden: [], geld: STARTGELD, schuld: 0, letzterFehler: null, ausbau: [], vorrat: {}, neu: null, lernt: true };
}

const eines = (liste, zufall) => liste[Math.floor(zufall() * liste.length)];

export function waehleKunde(zustand, zufall = Math.random) {
  const frei = KUNDEN.filter(k => !zustand.letzteKunden.includes(k.id));
  const gewicht = k => k.gern.includes(zustand.stimmung) ? GERN_GEWICHT : 1;
  let rest = zufall() * frei.reduce((s, k) => s + gewicht(k), 0);
  return frei.find(k => (rest -= gewicht(k)) < 0) || frei[frei.length - 1];
}

// Einige Fehler gibt es in zwei Arten. Wo der Kunde sie bemerkt, muss sie zum Text passen.
function artVon(anzeichen, ursache, problem, zufall) {
  if (anzeichen === 'handy-bild') return problem.includes('flackert') ? 'flackern' : 'riss';
  if (ursache === 'ladebuchse') return eines(['staub', 'rost'], zufall);
  if (ursache === 'luefter') return eines(['staub', null], zufall);
  return { 'tablet-schwarz-flachkabel': 'dunkel', 'tablet-beruehrung-flachkabel': 'taub', 'tablet-beruehrung-bildschirm': 'taub', 'pc-start-arbeitsspeicher': 'piepst', 'pc-bild-arbeitsspeicher': 'schwarz' }[`${anzeichen}-${ursache}`] || null;
}

export function neuerAuftrag(zustand, zufall = Math.random) {
  const kunde = waehleKunde(zustand, zufall);
  // Beim allerersten Kunden erklärt das Spiel die Handgriffe, darum ist es immer ein toter Akku.
  if (zustand.lernt && !zustand.neu) return auftragMit(zustand, kunde, ANZEICHEN.find(a => a.id === 'handy-tot'), 'akku', zufall);
  // Jeder Fehler ist gleich häufig, und nie kommt zweimal nacheinander derselbe.
  // Ein verbrannter Chip kommt erst, wenn ich löten darf.
  const geraete = zustand.neu ? [zustand.neu] : geraeteVon(zustand);
  const fehler = ANZEICHEN.filter(a => geraete.includes(a.geraet)).flatMap(a => a.ursachen.map(u => ({ anzeichen: a, ursache: u })))
    .filter(f => `${f.anzeichen.geraet}-${f.ursache}` !== zustand.letzterFehler && (f.ursache !== 'platine' || hat(zustand, 'loeten')));
  const { anzeichen, ursache } = eines(fehler, zufall);
  return auftragMit(zustand, kunde, anzeichen, ursache, zufall);
}
function auftragMit(zustand, kunde, anzeichen, ursache, zufall) {
  const problem = eines(PROBLEM[anzeichen.id], zufall);
  const art = artVon(anzeichen.id, ursache, problem, zufall);
  return {
    kunde: kunde.id,
    geraet: anzeichen.geraet,
    anzeichen: anzeichen.id,
    ursache,
    art,
    gruss: eines(GRUSS[kunde.id], zufall).replace('{gruss}', zustand.stimmung === 'morgen' ? 'Guten Morgen' : 'Guten Abend'),
    problem,
    danke: eines(DANKE[kunde.id], zufall)
  };
}

export function naechsteStimmung(id) {
  const i = STIMMUNGEN.findIndex(s => s.id === id);
  return STIMMUNGEN[(i + 1) % STIMMUNGEN.length].id;
}

// Der Kunde ist gegangen: merken, zählen und wenn nötig die Stimmung wechseln.
export function kundeBedient(zustand, kundeId, fehler = null) {
  const bedient = zustand.bedient + 1;
  return {
    ...zustand,
    bedient,
    lernt: false,
    letzterFehler: fehler,
    neu: fehler?.startsWith(zustand.neu + '-') ? null : zustand.neu,
    letzteKunden: [...zustand.letzteKunden, kundeId].slice(-KUNDE_PAUSE),
    stimmung: bedient % KUNDEN_PRO_STIMMUNG === 0 ? naechsteStimmung(zustand.stimmung) : zustand.stimmung
  };
}

export function bildVon(kundeId, ausdruck) {
  const k = KUNDEN.find(k => k.id === kundeId);
  return `kunde-${kundeId}-${k.bilder.includes(ausdruck) ? ausdruck : 'normal'}.webp`;
}
