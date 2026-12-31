// Wer kommt wann mit welchem Problem. Reine Regeln ohne Bildschirm, damit testbar.
import { KUNDEN, ANZEICHEN, STIMMUNGEN, ERSTE_STIMMUNG, KUNDEN_PRO_STIMMUNG, KUNDE_PAUSE, GERN_GEWICHT, STARTGELD, VORRAT_AM_ANFANG, ABLAGE_PLAETZE, SONDER_AB, SONDER_CHANCE } from './werte.js';
import { GRUSS, PROBLEM, DANKE, WASSER, VERPFUSCHT, GEFLICKT } from './texte.js';
import { SCHULDIG, ANDENKEN, KLEBT, PFUSCH, WASSERTEILE, teilVon, wirkungVon } from './reparatur.js';
import { geraeteVon, hat } from './laden.js';

export function neuerZustand() {
  return { stimmung: ERSTE_STIMMUNG, bedient: 0, letzteKunden: [], geld: STARTGELD, schuld: 0, kredit: null, letzterFehler: null, ausbau: [], vorrat: { ...VORRAT_AM_ANFANG }, ablage: [], plaetze: ABLAGE_PLAETZE, inserate: [], markt: {}, marktVorher: {}, neu: null, lernt: true };
}

const eines = (liste, zufall) => liste[Math.floor(zufall() * liste.length)];

export function waehleKunde(zustand, zufall = Math.random) {
  // Wessen Gerät noch auf der Ablage liegt, der kommt nicht mit einem zweiten.
  const frei = KUNDEN.filter(k => !zustand.letzteKunden.includes(k.id) && !zustand.ablage.some(p => p.auftrag?.kunde === k.id));
  const gewicht = k => k.gern.includes(zustand.stimmung) ? GERN_GEWICHT : 1;
  let rest = zufall() * frei.reduce((s, k) => s + gewicht(k), 0);
  return frei.find(k => (rest -= gewicht(k)) < 0) || frei[frei.length - 1];
}

// Einige Fehler gibt es in zwei Arten. Wo der Kunde sie bemerkt, muss sie zum Text passen.
function artVon(anzeichen, ursache, problem, zufall) {
  if (anzeichen === 'handy-bild') return problem.includes('flackert') ? 'flackern' : 'riss';
  if (ursache === 'ladebuchse') return eines(['staub', 'rost'], zufall);
  if (['luefter', 'tonkopf', 'objektiv'].includes(ursache)) return eines(['staub', null], zufall);
  return { 'tablet-schwarz-flachkabel': 'dunkel', 'tablet-beruehrung-flachkabel': 'taub', 'tablet-beruehrung-bildschirm': 'taub', 'pc-start-arbeitsspeicher': 'piepst', 'pc-bild-arbeitsspeicher': 'schwarz',
    'laptop-tot-arbeitsspeicher': 'dunkel', 'kassette-steht-riemen': 'steht', 'kassette-leiert-riemen': 'leiert', 'kamera-tot-blitz': 'dunkel', 'kamera-dunkel-blitz': 'blitzlos' }[`${anzeichen}-${ursache}`] || null;
}

export function neuerAuftrag(zustand, zufall = Math.random) {
  const kunde = waehleKunde(zustand, zufall);
  // Beim allerersten Kunden erklärt das Spiel die Handgriffe, darum ist es immer ein toter Akku.
  if (zustand.lernt && !zustand.neu) return auftragMit(zustand, kunde, ANZEICHEN.find(a => a.id === 'handy-tot'), 'akku', zufall);
  // Jeder Fehler ist gleich häufig, und nie kommt zweimal nacheinander derselbe.
  // Ein verbrannter Chip kommt erst, wenn ich löten darf.
  // Knifflige Aufträge kommen erst nach den ersten Kunden, nie gleich mit einem neuen Gerät.
  if (!zustand.neu && zustand.bedient >= SONDER_AB && !zustand.letzterFehler?.endsWith('-ohne') && zufall() < SONDER_CHANCE) return kniffligerAuftrag(zustand, kunde, zufall);
  const { anzeichen, ursache } = eines(moegliche(zustand, zustand.neu ? [zustand.neu] : geraeteVon(zustand)), zufall);
  return auftragMit(zustand, kunde, anzeichen, ursache, zufall);
}
const moegliche = (zustand, geraete) => ANZEICHEN.filter(a => geraete.includes(a.geraet)).flatMap(a => a.ursachen.map(u => ({ anzeichen: a, ursache: u })))
  .filter(f => `${f.anzeichen.geraet}-${f.ursache}` !== zustand.letzterFehler && (f.ursache !== 'platine' || hat(zustand, 'loeten')));

// Zweite Fehler: Sie zeigen sich erst, wenn der erste behoben ist. Darum muss der erste den zweiten verdecken.
const ZWEITE = {
  handy: [['bildschirm', 'flackern']], tablet: [['lautsprecher', null], ['bildschirm', 'taub'], ['flachkabel', 'taub']],
  konsole: [['luefter', null], ['luefter', 'staub'], ['waermeleitpaste', null], ['laufwerk', null]], pc: [['grafikkarte', null], ['speicherlaufwerk', null]],
  laptop: [['luefter', null], ['luefter', 'staub'], ['tastatur', null]], kopfhoerer: [['treiber', null], ['polster', null]],
  kassettenspieler: [['riemen', 'leiert'], ['tonkopf', null], ['tonkopf', 'staub']], kamera: [['verschluss', null], ['blitz', 'blitzlos'], ['objektiv', null], ['objektiv', 'staub']]
};
// Was der Kunde merkt, wenn eine Fundsache schuld ist
const FUNDZEICHEN = {
  handy: { dunkel: 'handy-tot' }, tablet: { dunkel: 'tablet-schwarz' }, konsole: { heiss: 'konsole-heiss', knackt: 'konsole-disc' }, pc: { piepst: 'pc-start' },
  laptop: { dunkel: 'laptop-tot', heiss: 'laptop-heiss' }, kopfhoerer: { rauscht: 'kopfhoerer-rauscht' }, kassettenspieler: { dunkel: 'kassette-tot', steht: 'kassette-steht' }, kamera: { dunkel: 'kamera-tot' }
};
const RANG = { dunkel: 0, piepst: 0, heiss: 1, schwarz: 1, steht: 1, klemmt: 1, rauscht: 1, einseitig: 1.5, leiert: 1.5 }, rang = (teil, art) => RANG[wirkungVon(teil, art)] ?? 2;

function kniffligerAuftrag(zustand, kunde, zufall) {
  const geraet = eines(geraeteVon(zustand), zufall), was = eines(['zweit', 'nass', 'fund', 'pfusch'], zufall);
  // Jeder Fehler mit einem fertigen Text und der Art, die dazu passt
  const fehler = moegliche(zustand, [geraet]).map(f => { const problem = eines(PROBLEM[f.anzeichen.id], zufall); return { ...f, problem, art: artVon(f.anzeichen.id, f.ursache, problem, zufall) }; });
  // Staub gibt es nach Wasser oder unter Klebeband nicht, dort ist das Teil wirklich kaputt.
  const harte = f => ({ ...f, art: f.art === 'staub' ? f.ursache === 'ladebuchse' ? 'rost' : null : f.art });
  const baue = (f, sonder) => auftragMit(zustand, kunde, f.anzeichen, f.ursache, zufall, { ...f, sonder });
  const ohne = (id, problem, sonder) => baue({ anzeichen: { id, geraet }, ursache: 'ohne', art: null, problem }, sonder);
  if (was === 'zweit') {
    const paare = fehler.flatMap(f => ZWEITE[geraet].filter(([t, a]) => t !== teilVon(f.ursache) && rang(teilVon(f.ursache), f.art) < rang(t, a)).map(([teil, art]) => [f, { teil, art }])), [f, zweit] = eines(paare, zufall);
    return baue(f, { zweit });
  }
  if (was === 'nass') {
    const nasse = WASSERTEILE[geraet], passend = fehler.filter(f => nasse.includes(teilVon(f.ursache))), problem = eines(WASSER, zufall);
    const f = zufall() < .7 && passend.length ? harte(eines(passend, zufall)) : null, teil = f && teilVon(f.ursache);
    // Zwei Teile haben Belag, manchmal alle. Das kaputte ist immer dabei.
    const andere = nasse.filter(t => t !== teil); while (andere.length > (f ? 1 : 2) + (zufall() < .4 ? 1 : 0)) andere.splice(Math.floor(zufall() * andere.length), 1);
    const sonder = { nass: nasse.filter(t => t === teil || andere.includes(t)) };
    return f ? baue({ ...f, problem }, sonder) : ohne(geraet + '-wasser', problem, sonder);
  }
  if (was === 'fund') {
    if (zufall() < .5) return baue(eines(fehler, zufall), { fund: { id: eines(ANDENKEN, zufall), schuld: false, weg: false } });
    const id = eines(Object.keys(SCHULDIG[geraet]), zufall), anzeichen = FUNDZEICHEN[geraet][SCHULDIG[geraet][id]];
    return ohne(anzeichen, eines(PROBLEM[anzeichen], zufall), { fund: { id, schuld: true, weg: false } });
  }
  const art = eines(PFUSCH.filter(a => (a !== 'lot' || hat(zustand, 'loeten')) && (a !== 'stecker' || geraet !== 'konsole')), zufall);
  if (art !== 'klebeband') return ohne(geraet + '-pfusch', eines(VERPFUSCHT, zufall), { pfusch: { art, weg: false } });
  // Meist klebt das Band über dem kaputten Teil, manchmal lenkt es nur ab.
  const f = harte(eines(fehler, zufall)), kaputt = teilVon(f.ursache), teil = KLEBT[geraet].includes(kaputt) && zufall() < .7 ? kaputt : eines(KLEBT[geraet], zufall);
  return baue({ ...f, problem: `${eines(GEFLICKT, zufall)} ${f.problem}` }, { pfusch: { art, teil, weg: false } });
}
function auftragMit(zustand, kunde, anzeichen, ursache, zufall, fest = {}) {
  const problem = fest.problem || eines(PROBLEM[anzeichen.id], zufall);
  const art = fest.sonder ? fest.art : artVon(anzeichen.id, ursache, problem, zufall);
  return {
    kunde: kunde.id,
    geraet: anzeichen.geraet,
    anzeichen: anzeichen.id,
    ursache,
    art,
    gruss: eines(GRUSS[kunde.id], zufall).replace('{gruss}', zustand.stimmung === 'morgen' ? 'Guten Morgen' : 'Guten Abend'),
    problem,
    danke: eines(DANKE[kunde.id], zufall),
    ...(fest.sonder && { sonder: fest.sonder })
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
