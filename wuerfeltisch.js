// Die Seite «Würfeln» am Computer: Becher, zwei Würfel, Einsatz und Tipp.
import { EINSAETZE } from './werte.js';
import { wirf, istGerade, kannSetzen, bezahle, zahleGewinn, gewinnVon } from './wuerfeln.js';
import { yen } from './laden.js';

const ZAHL = ['', 'Eins', 'Zwei', 'Drei', 'Vier', 'Fünf', 'Sechs'];
const O = [16, 32, 48], PUNKTE = { 1: [4], 2: [2, 6], 3: [2, 4, 6], 4: [0, 2, 6, 8], 5: [0, 2, 4, 6, 8], 6: [0, 2, 3, 5, 6, 8] };
// Auf japanischen Würfeln ist die Eins gross und rot.
const wuerfel = n => `<svg viewBox="0 0 64 64"><rect x="2" y="2" width="60" height="60" rx="12" fill="#F6EEDC" stroke="#1B1206" stroke-width="3"/>${PUNKTE[n].map(i => `<circle cx="${O[i % 3]}" cy="${O[Math.floor(i / 3)]}" r="${n === 1 ? 10 : 5.5}" fill="${n === 1 ? '#B4401F' : '#1B1206'}"/>`).join('')}</svg>`;
const BECHER = `<svg class="becher" viewBox="0 0 188 150" aria-hidden="true"><path d="M44 8h100q8 0 10 8l26 122q1 8-8 8H16q-9 0-8-8L34 16q2-8 10-8z" fill="#C08A4E" stroke="#1B1206" stroke-width="4" stroke-linejoin="round"/>
  <g fill="none" stroke="#7A4F2A" stroke-width="3"><path d="M29 40h130M23 68h142M17 96h154"/><path d="M62 10L42 122M94 10v112M126 10l20 112" stroke-dasharray="14 12"/></g>
  <path d="M11 124h166l3 14q1 8-8 8H16q-9 0-8-8z" fill="#2E4A86" stroke="#1B1206" stroke-width="4" stroke-linejoin="round"/><path d="M50 14L26 118" stroke="#F6EEDC" stroke-width="5" stroke-linecap="round" opacity=".35"/></svg>`;

export function erstelleWuerfeltisch({ zustand, setze, klinge }) {
  let einsatz = 500, augen = wirf(), offen = false, wirft = false, meldung = ['Gerade oder ungerade?', 'Tippe auf die Summe der beiden Würfel.'], zeichne = () => {};
  const warte = ms => new Promise(r => setTimeout(r, ms));

  async function spiele(gerade) {
    if (wirft || !kannSetzen(zustand(), einsatz)) return;
    const gesetzt = einsatz, zu = offen;
    wirft = true; offen = false; meldung = ['Die Würfel rollen.', '']; setze(bezahle(zustand(), gesetzt)); zeichne();
    if (zu) await warte(300); // zuerst kommt der Becher wieder herunter
    augen = wirf(); zeichne(true); klinge('becher');
    await warte(1000);
    const richtig = istGerade(augen) === gerade;
    if (richtig) setze(zahleGewinn(zustand(), gesetzt));
    wirft = false; offen = true; klinge(richtig ? 'muenzen' : 'dumpf');
    meldung = [`${ZAHL[augen[0]]} und ${ZAHL[augen[1]].toLowerCase()}, das ist ${istGerade(augen) ? 'gerade' : 'ungerade'}.`, richtig ? `Du gewinnst ${yen(gewinnVon(gesetzt) - gesetzt)}.` : `Du verlierst ${yen(gesetzt)}.`];
    zeichne();
  }

  // Gibt die Seite zurück. Was gerade läuft, geht weiter, auch wenn man kurz wegschaut.
  return () => {
    const li = document.createElement('li'); li.className = 'wurf';
    li.innerHTML = `<div class="tisch"><div class="augen" aria-hidden="true"></div>${BECHER}</div>
      <div class="tipp"><p class="meldung" aria-live="polite"><strong></strong><span></span></p>
      <div class="einsatz" role="group" aria-label="Einsatz">${EINSAETZE.map(e => `<button type="button" data-einsatz="${e}">${yen(e)}</button>`).join('')}</div>
      <div class="wahl2"><button type="button" data-tipp="gerade">Gerade</button><button type="button" data-tipp="ungerade">Ungerade</button></div>
      <p class="regel">Stimmt dein Tipp, bekommst du das 1,9-Fache deines Einsatzes. Sonst ist er weg.</p></div>`;
    const $ = s => li.querySelector(s);
    zeichne = schuettelt => {
      const z = zustand(), arm = !kannSetzen(z, EINSAETZE[0]);
      if (!wirft && !kannSetzen(z, einsatz) && !arm) einsatz = EINSAETZE.filter(e => kannSetzen(z, e)).pop();
      li.classList.toggle('offen', offen); li.classList.toggle('wirft', !!schuettelt);
      if (!wirft || schuettelt) $('.augen').innerHTML = augen.map(wuerfel).join('');
      $('strong').textContent = meldung[0]; $('.meldung span').textContent = arm && !wirft ? `${offen ? meldung[1] : ''} Zum Setzen brauchst du ${yen(EINSAETZE[0])}.`.trim() : meldung[1];
      li.querySelectorAll('[data-einsatz]').forEach(b => { const e = +b.dataset.einsatz; b.setAttribute('aria-pressed', e === einsatz); b.disabled = !wirft && !kannSetzen(z, e); });
      li.querySelectorAll('[data-tipp]').forEach(b => { b.setAttribute('aria-disabled', wirft); b.disabled = arm && !wirft; });
    };
    li.onclick = e => {
      const b = e.target.closest('button'); if (!b || wirft) return;
      if (b.dataset.tipp) spiele(b.dataset.tipp === 'gerade'); else { einsatz = +b.dataset.einsatz; zeichne(); }
    };
    zeichne(); return li;
  };
}
