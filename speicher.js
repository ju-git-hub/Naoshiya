// Spielstand auf diesem Gerät. Inhalt: { zustand, auftrag, reparatur }.
import { KUNDEN, STIMMUNGEN, PREISE, VORRAT_MAX, ABLAGE_PLAETZE, PLATZPREISE, MARKT } from './werte.js';
import { GERAETE, SCHULDIG, ANDENKEN, KLEBT, PFUSCH, WASSERTEILE, kennt } from './reparatur.js';
import { kenntArtikel } from './laden.js';

const SCHLUESSEL = 'naoshiya-spielstand', FORM = 1;

// Spielstände von früher kennen den Laden nicht. Dort wurde schon gelötet, darum ist dieses Zertifikat dabei.
function ergaenze({ geraete, ...z }) {
  const ausbau = Array.isArray(z.ausbau) ? z.ausbau.filter((id, i, alle) => kenntArtikel(id) && alle.indexOf(id) === i) : ['loeten'];
  const vorrat = Object.fromEntries(Object.entries(z.vorrat || {}).filter(([k, n]) => { const [g, t] = k.split('-'); return PREISE[g]?.[t] && Number.isInteger(n) && n >= 0 && n <= VORRAT_MAX; }));
  const plaetze = Number.isInteger(z.plaetze) ? Math.min(ABLAGE_PLAETZE + PLATZPREISE.length, Math.max(ABLAGE_PLAETZE, z.plaetze)) : ABLAGE_PLAETZE;
  const markt = m => Object.fromEntries(Object.entries(m || {}).filter(([g, n]) => GERAETE[g] && n >= MARKT.min && n <= MARKT.max));
  const ablage = (Array.isArray(z.ablage) ? z.ablage : []).map(pruefePaar).filter(x => x?.reparatur).slice(0, plaetze);
  const inserate = (Array.isArray(z.inserate) ? z.inserate : []).filter(i => i && GERAETE[i.geraet] && typeof i.text === 'string' && i.preis > 0 && Number.isFinite(i.nr) && kaputtGut(i) && (i.art !== 'teil' || PREISE[i.geraet][i.teil])).map(i => ({ ...i, art: i.art || 'defekt', basis: i.basis > 0 ? i.basis : i.preis }));
  const k = z.kredit, kredit = k && [k.betrag, k.rest, k.rate].every(n => Number.isFinite(n) && n > 0) && k.zins >= 0 ? k : null;
  return { ...z, kredit, ausbau, vorrat, plaetze, markt: markt(z.markt), marktVorher: markt(z.marktVorher), ablage, inserate, lernt: z.lernt === true, neu: ausbau.includes(z.neu) && GERAETE[z.neu] ? z.neu : null };
}

const kaputtGut = x => Array.isArray(x.kaputt) && x.kaputt.every(t => GERAETE[x.geraet].ersatz.includes(t));
// Knifflige Aufträge: zweiter Fehler, Wasserschaden, Fundsache, Pfusch. Fehlt alles, ist es ein gewöhnlicher.
const sonderGut = (g, { zweit, nass, fund, pfusch }) => (!zweit || kennt(g, zweit.teil)) && (!nass || Array.isArray(nass) && nass.every(t => WASSERTEILE[g].includes(t)))
  && (!fund || (fund.schuld ? Object.hasOwn(SCHULDIG[g], fund.id) : ANDENKEN.includes(fund.id))) && (!pfusch || PFUSCH.includes(pfusch.art) && (pfusch.art !== 'klebeband' || KLEBT[g].includes(pfusch.teil)));
// Ein Gerät mit seinem Auftrag, auf der Matte oder auf der Ablage. Altgeräte haben keinen Auftrag.
function pruefePaar(paar) {
  const a = paar?.auftrag, r = paar?.reparatur;
  const auftragGut = a && GERAETE[a.geraet] && KUNDEN.some(k => k.id === a.kunde) && [a.gruss, a.problem, a.danke, a.ursache].every(t => typeof t === 'string') && sonderGut(a.geraet, a.sonder || {});
  const geraet = auftragGut ? a.geraet : r?.alt && GERAETE[r.geraet] ? r.geraet : null;
  if (!geraet) return { auftrag: null, reparatur: null };
  // Ältere Spielstände kennen weder Gerät noch Mülleimer.
  const g = GERAETE[geraet], reparaturGut = r && (auftragGut ? (r.defekt === null ? a.ursache === 'ohne' : kennt(geraet, r.defekt)) && sonderGut(geraet, r) : kaputtGut(r) && typeof r.text === 'string') && Array.isArray(r.raus) && r.raus.every(x => g.teile[x])
    && Array.isArray(r.neu) && r.neu.every(x => g.ersatz.includes(x))
    && (r.muell === undefined || Array.isArray(r.muell) && r.muell.every(x => g.ersatz.includes(x) && r.raus.includes(x)));
  const v = !auftragGut && Array.isArray(paar.verkauf?.angebote) && paar.verkauf.angebote.every(x => x?.preis > 0 && Number.isFinite(x.nr) && typeof x.von === 'string') ? paar.verkauf : null;
  return { auftrag: auftragGut ? a : null, reparatur: reparaturGut ? { ...r, geraet, muell: r.muell || [] } : null, ...(v && { verkauf: v }) };
}

export function pruefe(s) {
  const z = s?.zustand;
  if (s?.form !== FORM || !z || !STIMMUNGEN.some(x => x.id === z.stimmung)) return null;
  if (![z.geld, z.schuld, z.bedient].every(n => Number.isFinite(n) && n >= 0)) return null;
  if (!Array.isArray(z.letzteKunden)) return null;
  return { zustand: ergaenze(z), ...pruefePaar(s) };
}

export function lade(ablage = localStorage) {
  try { return pruefe(JSON.parse(ablage.getItem(SCHLUESSEL))); } catch { return null; }
}
// Gibt false zurück, wenn der Browser das Speichern nicht erlaubt.
export function sichere(stand, ablage = localStorage) {
  try { ablage.setItem(SCHLUESSEL, JSON.stringify({ form: FORM, ...stand })); return true; } catch { return false; }
}
