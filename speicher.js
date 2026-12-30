// Spielstand auf diesem Gerät. Inhalt: { zustand, auftrag, reparatur }.
import { KUNDEN, STIMMUNGEN, PREISE, VORRAT_MAX } from './werte.js';
import { GERAETE, kennt } from './reparatur.js';
import { kenntArtikel } from './laden.js';

const SCHLUESSEL = 'naoshiya-spielstand', FORM = 1;

// Spielstände von früher kennen den Laden nicht. Dort wurde schon gelötet, darum ist dieses Zertifikat dabei.
function ergaenze({ geraete, ...z }) {
  const ausbau = Array.isArray(z.ausbau) ? z.ausbau.filter((id, i, alle) => kenntArtikel(id) && alle.indexOf(id) === i) : ['loeten'];
  const vorrat = Object.fromEntries(Object.entries(z.vorrat || {}).filter(([k, n]) => { const [g, t] = k.split('-'); return PREISE[g]?.[t] && Number.isInteger(n) && n >= 0 && n <= VORRAT_MAX; }));
  return { ...z, ausbau, vorrat, lernt: z.lernt === true, neu: ausbau.includes(z.neu) && GERAETE[z.neu] ? z.neu : null };
}

export function pruefe(s) {
  const z = s?.zustand, a = s?.auftrag, r = s?.reparatur;
  if (s?.form !== FORM || !z || !STIMMUNGEN.some(x => x.id === z.stimmung)) return null;
  if (![z.geld, z.schuld, z.bedient].every(n => Number.isFinite(n) && n >= 0)) return null;
  if (!Array.isArray(z.letzteKunden)) return null;
  const zustand = ergaenze(z);
  const auftragGut = a && GERAETE[a.geraet] && KUNDEN.some(k => k.id === a.kunde) && [a.gruss, a.problem, a.danke, a.ursache].every(t => typeof t === 'string');
  if (!auftragGut) return { zustand, auftrag: null, reparatur: null };
  // Ältere Spielstände kennen weder Gerät noch Mülleimer.
  const g = GERAETE[a.geraet], reparaturGut = r && kennt(a.geraet, r.defekt) && Array.isArray(r.raus) && r.raus.every(x => g.teile[x])
    && Array.isArray(r.neu) && r.neu.every(x => g.ersatz.includes(x))
    && (r.muell === undefined || Array.isArray(r.muell) && r.muell.every(x => g.ersatz.includes(x) && r.raus.includes(x)));
  return { zustand, auftrag: a, reparatur: reparaturGut ? { ...r, geraet: a.geraet, muell: r.muell || [] } : null };
}

export function lade(ablage = localStorage) {
  try { return pruefe(JSON.parse(ablage.getItem(SCHLUESSEL))); } catch { return null; }
}
// Gibt false zurück, wenn der Browser das Speichern nicht erlaubt.
export function sichere(stand, ablage = localStorage) {
  try { ablage.setItem(SCHLUESSEL, JSON.stringify({ form: FORM, ...stand })); return true; } catch { return false; }
}
