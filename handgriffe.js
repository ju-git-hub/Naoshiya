// Handgriffe mit Maus und Finger: halten, ziehen, wischen, antippen.
// Ändert selbst nichts am Handy, sondern meldet fertige Handgriffe über tu(was, teil).
// `tempo`: Anteil der Dauer mit besserem Werkzeug, `weich`: Anteil des Wegs beim Öffnen, mit der Heizmatte kürzer.
import { HANDGRIFF } from './werte.js';
import { plan, loesbar, einsetzbar, istWeg, istZu, messbar, werkzeugFuer, hatFrisches, beigabeWerkzeug, loetbar } from './reparatur.js';

export function erstelleHandgriffe(flaeche, bank, { reparatur, werkzeug, tempo, weich, tu, ring, hand, eimer, linse, strich }) {
  let g = null; // laufender Handgriff
  const heiss = id => id === 'chip' || id === 'kabel';
  let schon = 0; // Die Lötstelle bleibt warm: Wer beim Löten absetzt, macht dort weiter.

  // Entscheidet beim Aufsetzen, welcher Handgriff gemeint ist.
  function waehle(x, y, finger) {
    const r = reparatur(), w = werkzeug(), t = bank.triff(x, y), geht = loesbar(r), setzbar = einsetzbar(r), { teile, ersatz, offen } = plan(r);
    const liegt = ersatz.includes(t.teil) && istWeg(r, t.teil) && !(t.teil === 'chip' && r.lose), zu = istZu(r);
    if (w === 'lupe' && (finger || !liegt)) return { art: 'lupe' };
    if (w === 'messgeraet' && t.punkt) return { art: 'messen', id: t.punkt };
    // Fundsachen und Klebeband zieht man heraus, zu lange Schrauben und Lötklumpen brauchen das Werkzeug.
    if (t.extra && w !== 'messgeraet' && !(w === 'schraubenzieher' && t.schraube && t.teil !== t.extra)) {
      const b = beigabeWerkzeug(r);
      if (!b) return { art: 'ziehen', id: t.extra };
      if (w === b) return { art: 'halten', id: t.extra, dauer: b === 'loetkolben' ? HANDGRIFF.loeten * tempo('loetspitze') : HANDGRIFF.schraube * tempo('schrauber') };
      if (t.teil === t.extra) return { art: 'drehen', sagt: ['braucht', b] };
    }
    if (w === 'schraubenzieher' && t.schraube) return { art: 'halten', id: t.schraube, dauer: HANDGRIFF.schraube * tempo('schrauber') };
    if (w === 'loetkolben' && t.teil === 'chip' && (geht.includes('chip') || r.lose)) return { art: 'halten', id: 'chip', dauer: HANDGRIFF.loeten * tempo('loetspitze') };
    if (w === 'loetkolben' && t.loet) return { art: 'halten', id: 'kabel', dauer: HANDGRIFF.loeten * tempo('loetspitze') };
    if (w === 'plektrum' && geht.includes('rand')) return { art: 'kante' };
    if (w === 'pinsel' && t.putz) return { art: 'pinsel', id: t.putz, weg: 0, strecke: HANDGRIFF.pinsel * tempo('pinsel') };
    if (w === 'saugnapf' && t.teil === 'bildschirm' && geht.includes('bildschirm')) return { art: 'heben', id: 'bildschirm' };
    const zug = [t.klein, t.teil].find(id => geht.includes(id) && !teile[id].werkzeug);
    if (zug) return { art: 'ziehen', id: zug, setzbar: hatFrisches(r) && setzbar.includes(zug) };
    if (liegt) return { art: 'tragen', id: t.teil, setzbar: setzbar.includes(t.teil), alt: !!r.alt || !r.neu.includes(t.teil) };
    const zurueck = [t.klein, t.teil].find(id => setzbar.includes(id) && !(teile[id].werkzeug && !istWeg(r, id) && !hatFrisches(r)));
    if (zurueck) return { art: 'tippen', id: zurueck };
    // Nichts davon: Beim Antippen sagt das Spiel, was fehlt.
    const ziel = teile[t.teil] ? t.teil : zu && t.teil ? offen : null, braucht = t.schraube && !w ? 'schraubenzieher' : ziel && werkzeugFuer(r, ziel);
    const sagt = w === 'messgeraet' && !messbar(r) && t.teil ? ['messenZu'] : w === 'loetkolben' && t.teil === 'kabel' && loetbar(r) ? ['loetstelle'] : braucht && braucht !== w ? ['braucht', braucht] : braucht ? ['naeher'] : ziel && !istWeg(r, ziel) ? ['davor'] : w && t.teil ? ['hierNicht'] : null;
    return { art: 'drehen', sagt };
  }
  function halte(zeit) {
    if (!g || g.art !== 'halten') return;
    g.start ??= zeit - (heiss(g.id) ? schon * g.dauer : 0);
    const anteil = Math.min(1, (zeit - g.start) / g.dauer);
    ring(g.x, g.y, anteil);
    if (heiss(g.id)) schon = anteil < 1 ? anteil : 0; else bank.schraube(g.id, anteil);
    if (anteil < 1) { requestAnimationFrame(halte); return; }
    const id = g.id; ende(); tu(id === 'kabel' || id === 'chip' && reparatur().lose ? 'loeten' : 'loesen', id);
  }
  function ende() { ring(0, 0, 0); g = null; }
  function abbruch() {
    if (!g) return;
    if (g.art === 'halten' && !heiss(g.id)) bank.schraube(g.id, 0);
    if (['ziehen', 'heben', 'tragen'].includes(g.art)) bank.lass(g.id);
    if (g.art === 'tragen') eimer(null);
    if (g.art === 'pinsel') bank.putze(0, g.id);
    ende();
  }

  // --- Lupe ---
  let blick = null, seit = 0, gemeldet = null;
  function unterLupe(x, y, finger) {
    linse.hidden = false; // zuerst zeigen, versteckt hat sie keine Grösse
    const d = linse.offsetWidth, oben = finger ? y - d / 2 - 44 : y;
    linse.style.transform = `translate(${x - d / 2}px, ${Math.max(4, oben - d / 2)}px)`; bank.lupe({ x, y });
    const t = bank.triff(x, y), { ersatz } = plan(reparatur()), id = t.extra || t.putz?.replace('nass-', '') || (ersatz.includes(t.klein) ? t.klein : t.teil);
    if (id !== blick) { blick = id; seit = performance.now(); }
    clearTimeout(unterLupe.uhr);
    if (id && id !== gemeldet) unterLupe.uhr = setTimeout(() => { if (blick === id && !linse.hidden) { gemeldet = id; tu('lupe', id); } }, Math.max(0, HANDGRIFF.lupe * tempo('lupe') - (performance.now() - seit)));
  }
  function lupeWeg() { linse.hidden = true; blick = gemeldet = null; clearTimeout(unterLupe.uhr); bank.lupe(null); }

  const stelle = e => { const k = flaeche.getBoundingClientRect(); return [e.clientX - k.left, e.clientY - k.top]; };
  flaeche.addEventListener('pointerdown', e => {
    e.stopPropagation(); if (g || e.button) return;
    const [x, y] = stelle(e); flaeche.setPointerCapture(e.pointerId);
    const finger = e.pointerType !== 'mouse';
    g = { ...waehle(x, y, finger), nr: e.pointerId, x, y, x0: x, y0: y, finger };
    hand(x, y, true, g.art === 'tragen');
    if (g.art === 'lupe') unterLupe(x, y, g.finger);
    if (g.art === 'halten') requestAnimationFrame(halte);
    if (g.art === 'kante') streiche(x, y);
  });
  let kante = 0;
  function streiche(x, y) { const anteil = bank.kante(x, y); if (anteil > kante) strich('kante'); kante = anteil; if (anteil >= .9 * weich()) { kante = 0; ende(); tu('loesen', 'rand'); } }

  flaeche.addEventListener('pointermove', e => {
    const [x, y] = stelle(e);
    if (!g) {
      if (e.pointerType !== 'mouse') return;
      hand(x, y, false); if (werkzeug() === 'lupe') unterLupe(x, y, false); return;
    }
    if (e.pointerId !== g.nr) return;
    const dx = x - g.x0, dy = y - g.y0, schritt = Math.hypot(x - g.x, y - g.y), vx = x - g.x, vy = y - g.y; g.x = x; g.y = y; hand(x, y, true, g.art === 'tragen');
    if (g.art === 'lupe') unterLupe(x, y, g.finger);
    else if (g.art === 'halten') { if (Math.hypot(dx, dy) > 34) { abbruch(); tu('zuKurz'); } }
    else if (g.art === 'tragen') { g.unterwegs ||= Math.hypot(dx, dy) > 12; bank.ziehe(g.id, dx, dy); if (g.alt && g.unterwegs) eimer([e.clientX, e.clientY]); }
    else if (g.art === 'kante') streiche(x, y);
    else if (g.art === 'pinsel') { const b = bank.punktVon('putz-' + g.id), drauf = g.id.startsWith('nass-') ? bank.triff(x, y).putz === g.id : Math.hypot(b.x - x, b.y - y) < 80; if (drauf && schritt) { g.weg += schritt; strich('pinsel'); } bank.putze(g.weg / g.strecke, g.id); if (g.weg >= g.strecke) { const id = g.id; ende(); tu('putzen', id); } }
    else if (g.art === 'heben') { const a = Math.max(0, -dy) / (HANDGRIFF.heben * weich()); bank.ziehe(g.id, dx * .2, Math.min(0, dy) * .35, a * 1.2); if (a >= 1) { const id = g.id; ende(); tu('loesen', id); } }
    else if (g.art === 'ziehen') { bank.ziehe(g.id, dx, dy); if (Math.hypot(dx, dy) > (bank.istKlein(g.id) ? HANDGRIFF.stecker : HANDGRIFF.ziehen)) { const id = g.id; ende(); tu('loesen', id); } }
    else if (g.art === 'drehen') { g.gedreht ||= Math.hypot(dx, dy) > 8; if (g.gedreht) bank.drehe(vx, vy); }
  });
  flaeche.addEventListener('pointerup', e => {
    if (!g || e.pointerId !== g.nr) return;
    const fertig = g, weit = Math.hypot(g.x - g.x0, g.y - g.y0), ablage = g.art === 'tragen' && g.alt && g.unterwegs && eimer([e.clientX, e.clientY]); abbruch();
    if (fertig.finger) { hand(0, 0, false, true); lupeWeg(); }
    if (ablage) return tu(ablage === 'lager' ? 'lagern' : 'wegwerfen', fertig.id);
    if (fertig.art === 'halten') return tu('zuKurz');
    if (fertig.art === 'pinsel') return tu('weiterPutzen');
    if (weit > 12) return;
    if (fertig.art === 'tippen') tu('einsetzen', fertig.id);
    else if (fertig.art === 'tragen') tu(fertig.setzbar ? 'einsetzen' : 'nochNicht', fertig.id);
    else if (fertig.art === 'messen') tu('messen', fertig.id);
    else if (fertig.art === 'ziehen') tu(fertig.setzbar ? 'einsetzen' : 'seitlich', fertig.id);
    else if (fertig.sagt) tu(...fertig.sagt);
  });
  flaeche.addEventListener('pointercancel', () => { abbruch(); hand(0, 0, false, true); lupeWeg(); });
  flaeche.addEventListener('pointerleave', () => { if (!g) { hand(0, 0, false, true); lupeWeg(); } });
  return { abbruch() { schon = 0; abbruch(); hand(0, 0, false, true); lupeWeg(); } };
}
