// Eine Reparatur auf der Matte: verbindet Regeln, 3D-Ansicht, Handgriffe, Werkzeugleiste und Regal.
import { SCHNELLER, AM_SCHNELLSTEN, NOCH_BESSER, VORRAT_MAX, ZEITEN } from './werte.js';
import { HINWEIS, BEFUND, BEFUND_ALLE, FUND, PFUSCHTEXT, MELDUNG, PRUEFUNG, STAND, TEILNAMEN, WERKZEUGNAMEN, GERAETENAMEN, setzeText } from './texte.js';
import { plan, loesbar, loese, setzeEin, loeteAn, tausche, hindernis, wirfWeg, lagert, insLager, imMuell, teileliste, reinige, istGanz, messwert, befund, einschalten, diagnose, naechsterHinweis, hatFrisches, merkeFehlversuch, nimmBeigabe, beigabeWerkzeug, steckerSchief, putzziele, loetbar, loeteKabel } from './reparatur.js';
import { laeuft } from './altgeraete.js';
import { erstelleWerkbank } from './werkbank.js';
import { erstelleHandgriffe } from './handgriffe.js';
import { lernschritt } from './einfuehrung.js';

// Wo im Bild die Spitze des Werkzeugs liegt, in Anteilen von Breite und Höhe.
const SPITZE = { schraubenzieher: [.01, .99], plektrum: [.03, .97], saugnapf: [.5, .8], pinsel: [.1, .88], loetkolben: [.005, .99] };
// Den Lötkolben hat man ohne Ständer und Kabel in der Hand.
const handBildVon = id => id === 'loetkolben' ? 'hand-loetkolben.webp' : `werkzeug-${id}.webp`;
// Kisten im gemalten Regal, in Prozent des Bildes: links, oben, Breite, Höhe.
const KISTEN = {
  handy: { bildschirm: [50.3, 17.6, 9.3, 11.4], akku: [50.2, 37.4, 9.4, 12.6], ladebuchse: [39.4, 57, 10.6, 12.2], chip: [50.6, 80.4, 9.9, 10] },
  tablet: { bildschirm: [28.6, 35.7, 10.5, 14.3], akku: [67.2, 35.7, 7.6, 14.3], flachkabel: [25.5, 77.4, 9.2, 12.7], lautsprecher: [67.4, 13.1, 15, 15.5] },
  konsole: { luefter: [17.4, 55.6, 11.2, 13.5], laufwerk: [71.6, 55.6, 11, 13.5], netzteil: [34.1, 17, 7.9, 11.8] },
  pc: { arbeitsspeicher: [50.4, 55.6, 5, 13.5], grafikkarte: [42.2, 17, 7.1, 11.8], speicherlaufwerk: [65.8, 55.6, 6, 13.5], hauptplatine: [71.9, 77.4, 10.7, 12.7] },
  laptop: { tastatur: [17.4, 35.7, 10.8, 14.3], akku: [39.3, 37, 10.2, 13], luefter: [28.8, 57, 6, 12.2], arbeitsspeicher: [35, 55.6, 4.2, 13.6] },
  kopfhoerer: { polster: [17.4, 13.1, 7.3, 7.6], treiber: [25.3, 13.1, 7.5, 7.6], kabel: [17.2, 79.3, 8.1, 10.8], verstaerker: [60.7, 81.5, 5.5, 8.5] },
  kassettenspieler: { riemen: [17.4, 21.4, 7.3, 7.6], motor: [25.3, 21.4, 7.5, 7.6], tonkopf: [60.3, 18.8, 5.7, 10], batteriefach: [59.8, 37.5, 7.2, 12.4] },
  kamera: { objektiv: [75.7, 39, 6.9, 11], verschluss: [55.6, 55.6, 5.2, 13.5], akku: [42, 79.3, 7.8, 10.8], blitz: [61, 56, 4.6, 13.1] }
};

export function erstelleWerkstatt(spiel, { raum, nimmTeil, lagereEin, hat, geraete, vorrat, bestelle, verkaufe, beiseite, ton, lernt, beendeLernen }) {
  const $ = s => spiel.querySelector(s);
  const tisch = $('#werkbank'), papier = $('#arbeit'), hinweis = papier.querySelector('.hinweis'), knopf = papier.querySelector('.antwort'), einkauf = $('#einkauf'), eimer = $('#eimer'), kiste = $('#lagerkiste'), tippKnopf = papier.querySelector('.tippknopf');
  const leiste = $('#werkzeuge'), regal = $('#regal'), kauf = $('#kauf'), ring = $('#ring'), handBild = $('#hand'), flaeche = $('#geraet'), linse = $('#linse');
  let r = null, werkzeug = null, punkte = [], getestet = null, meldung = null, fertig = null, melde = () => {}, gewaehlt = null, ansicht = 'vorne', gemessen = false, ziel = null, tipp = 0, sicher = false;
  const text = eintrag => setzeText(eintrag, r.geraet);

  tisch.addEventListener('pointerdown', e => e.stopPropagation());
  for (const [id, name] of Object.entries(WERKZEUGNAMEN)) {
    const b = document.createElement('button'); b.type = 'button'; b.dataset.werkzeug = id; b.title = name; b.setAttribute('aria-pressed', 'false');
    b.innerHTML = `<img src="werkzeug-${id}.webp" alt="" draggable="false"><span>${name}</span>`;
    b.onclick = () => nimm(werkzeug === id ? null : id); leiste.append(b);
  }
  // Liegt ein Gerät auf der Matte, sind seine Kisten beschriftet. Sonst steht an jeder Kiste nur, wie viel darin liegt.
  function fuelleRegal() {
    regal.replaceChildren(...(r ? [r.geraet] : geraete()).flatMap(g => Object.entries(KISTEN[g]).map(([id, [x, y, b, h]]) => {
      const k = document.createElement('button'), n = vorrat(g, id), wort = `${TEILNAMEN[id]}, ${n ? n + ' da' : 'leer'}`; k.type = 'button'; k.dataset.teil = id; k.style.cssText = `left:${x}%;top:${y}%;width:${b}%;height:${h}%`;
      const s = document.createElement('span'); s.textContent = r ? wort : n; k.append(s); k.setAttribute('aria-label', `${GERAETENAMEN[g]}, ${wort}`);
      k.classList.toggle('leer', !n); k.classList.toggle('gesucht', !!r && imMuell(r, id)); k.onclick = () => zeigeKauf(id, g); return k;
    })));
  }

  const bank = erstelleWerkbank(flaeche, linse);
  const griffe = erstelleHandgriffe(flaeche, bank, {
    reparatur: () => r, werkzeug: () => werkzeug, tempo: id => hat(NOCH_BESSER[id]) ? AM_SCHNELLSTEN : hat(id) ? SCHNELLER : 1, weich: () => hat('heizmatte') ? .5 : 1, tu, linse, strich: ton.spiele,
    ring(x, y, anteil) { ton.dauernd(anteil ? werkzeug === 'loetkolben' ? 'zischen' : 'ratsche' : null); ring.hidden = !anteil; ring.style.transform = `translate(${x}px, ${y}px)`; ring.style.setProperty('--rest', 1 - anteil); },
    // Das Werkzeug liegt in der Hand und folgt dem Zeiger.
    hand(x, y, aktiv, weg) {
      const s = SPITZE[werkzeug], zeigen = !!s && !weg; handBild.hidden = !zeigen; flaeche.style.cursor = zeigen || werkzeug === 'lupe' ? 'none' : aktiv ? 'grabbing' : 'grab';
      if (zeigen) handBild.style.transform = `translate(${x}px, ${y}px) translate(${-s[0] * 100}%, ${-s[1] * 100}%)`;
    },
    // Der Eimer kommt als Sprechblase von unten, sobald ich ein altes Teil trage. Beim Altgerät kommt das Lager dazu.
    // Sagt, worüber ich bin: 'eimer', 'lager' oder null.
    eimer(ort) {
      const ueber = e => !!ort && ort[0] > e.offsetLeft - 4 && ort[0] < e.offsetLeft + e.offsetWidth + 4 && ort[1] > e.offsetTop - 16;
      spiel.classList.toggle('sortiert', !!r?.alt); let wo = null;
      for (const [e, name, zeigen] of [[eimer, 'eimer', true], [kiste, 'lager', !!r?.alt]]) { const drin = zeigen && ueber(e); if (drin) wo = name; e.classList.toggle('da', !!ort && zeigen); e.classList.toggle('offen', drin); }
      return wo;
    }
  });

  // Der Tipp zeigt ein paar Sekunden lang, was als Nächstes möglich ist. Sonst verrät die Matte nichts.
  function gibTipp(an) { clearTimeout(tipp); tipp = an ? setTimeout(() => { tipp = 0; if (r) zeichne(); }, ZEITEN.tipp) : 0; }
  tippKnopf.onclick = () => { meldung = null; gibTipp(!tipp); zeichne(); };
  papier.querySelector('.beiseite').onclick = () => { const grund = beiseite(); if (grund) { meldung = grund; zeichne(); } };

  function nimm(id) {
    werkzeug = id; punkte = []; meldung = null; griffe.abbruch(); bank.werkzeug(id);
    if (SPITZE[id]) handBild.src = handBildVon(id);
    zeichne();
  }

  // --- Einführung: ein Ring zeigt, was als Nächstes dran ist. ---
  const zeiger = $('#zeiger'), schluss = papier.querySelector('.schluss');
  let zeigt = false;
  schluss.onclick = () => { beendeLernen(); zeichne(); };
  function ortVon(z) {
    const [art, id] = z.split(':'), teil = art === 'teil' && !tisch.hidden;
    if (teil) { const { x, y } = bank.punktVon(id); return { x, y, b: 60, h: 60, rund: true }; }
    const e = !kauf.hidden && !kauf.querySelector('.antwort').hidden ? kauf.querySelector('.antwort') : { knopf, werkzeug: leiste.querySelector(`[data-werkzeug="${id}"]`), blick: $(`#blicke [data-ansicht="${id}"]`), kiste: regal.querySelector(`[data-teil="${id}"]`) }[art];
    const k = e?.getBoundingClientRect(); return k?.width ? { x: k.x + k.width / 2, y: k.y + k.height / 2, b: k.width + 8, h: k.height + 8 } : null;
  }
  function folge() {
    const o = r && ziel && ortVon(ziel); zeiger.hidden = !o;
    if (o) { zeiger.style.cssText = `width:${o.b}px;height:${o.h}px;border-radius:${o.rund ? '50%' : '12px'};transform:translate(${o.x - o.b / 2}px, ${o.y - o.h / 2}px)`; }
    zeigt = !!(r && ziel); if (zeigt) requestAnimationFrame(folge);
  }

  function zeichne() {
    const lern = lernt() ? lernschritt(r, { werkzeug, gemessen, getestet, ansicht }) : null;
    ziel = lern?.ziel || null; if (punkte.includes('mess0') && ziel === 'teil:mess0') ziel = 'teil:mess1'; schluss.hidden = !lernt(); if (!zeigt) folge();
    const frisch = hatFrisches(r), h = werkzeug === 'loetkolben' && !frisch && loesbar(r).includes('chip') ? 'ausloeten' : werkzeug === 'loetkolben' && !frisch && loetbar(r) ? 'kabelLoeten' : naechsterHinweis(r);
    const { teile, schritte } = plan(r), [erster, [anfang]] = Object.entries(schritte)[0];
    const hilfe = !!tipp || lernt() && !!lern; bank.hilfe(hilfe); tippKnopf.setAttribute('aria-pressed', !!tipp); tippKnopf.hidden = !!lern;
    hinweis.textContent = lern?.text ? [meldung && text(meldung), meldung !== MELDUNG.messen1 && lern.text].filter(Boolean).join(' ') : meldung ? text(meldung) : hilfe ? text(HINWEIS[h === 'anfang' && werkzeug === teile[anfang].werkzeug ? erster : h]) : '';
    const ganz = istGanz(r); knopf.hidden = !r.alt && !ganz; knopf.classList.toggle('ruhig', !ganz && h !== 'altLeer'); knopf.textContent = !ganz ? 'Rest entsorgen' : r.alt && laeuft(r) ? 'Verkaufen' : getestet === 'gut' ? 'Zurückgeben' : r.geraet === 'kopfhoerer' ? 'Anhören' : 'Einschalten';
    const passt = new Set(frisch || !hilfe ? [] : loesbar(r).map(id => teile[id].werkzeug)); if (hilfe && (r.lose || !frisch && loetbar(r))) passt.add('loetkolben');
    if (hilfe) { passt.add(beigabeWerkzeug(r)); if (putzziele(r).some(id => id.startsWith('nass-'))) passt.add('pinsel'); }
    leiste.querySelectorAll('button').forEach(b => { b.setAttribute('aria-pressed', b.dataset.werkzeug === werkzeug); b.classList.toggle('passt', passt.has(b.dataset.werkzeug)); });
    // Derselbe Zettel liegt auf der Matte und kommt mit zum Regal.
    const posten = teileliste(r); einkauf.hidden = !posten.length || ansicht !== 'links';
    for (const liste of spiel.querySelectorAll('.liste')) {
      liste.hidden = !posten.length;
      liste.replaceChildren(...posten.map(({ id, stand }) => {
      const li = document.createElement('li'), s = document.createElement('span'); li.className = stand; s.textContent = STAND[stand !== 'kaufen' ? stand : vorrat(r.geraet, id) ? 'imLager' : r.alt ? 'fehlt' : stand]; li.append(TEILNAMEN[id], s); return li;
      }));
    }
    fuelleRegal();
  }
  // Neuer Zustand: merken, sichern, zeigen.
  function setze(neu, text = null) {
    sicher = false; if (neu !== r) { gibTipp(false); r = neu; getestet = null; bank.anzeige('aus'); bank.zeige(r); melde(r); }
    meldung = text; zeichne();
  }

  // Welches Geräusch zu einem fertigen Handgriff gehört.
  function klinge(was, id, vorher) {
    const w = id === 'pfusch' ? { schraube: 'schraubenzieher' }[r.pfusch.art] : plan(r).teile[id]?.werkzeug;
    if (was === 'messen') ton.spiele(punkte.length ? 'messen' : 'messwert');
    else if (was === 'lupe') return;
    else if (r === vorher) ton.spiele('dumpf');
    else ton.spiele({ loesen: { schraubenzieher: 'schraube', plektrum: 'heraus', saugnapf: 'plopp' }[w] || 'heraus', loeten: 'sitzt', einsetzen: 'sitzt', wegwerfen: 'eimer', lagern: 'sitzt', putzen: 'sauber' }[was]);
  }
  function tu(was, id) { const vorher = r; fuehreAus(was, id); klinge(was, id, vorher); }
  // Die Magnetmatte holt mit der ersten Schraube alle anderen, die gerade frei sind.
  function loeseMit(id) {
    const { teile } = plan(r), dreh = t => teile[t].werkzeug === 'schraubenzieher';
    return hat('magnetmatte') && dreh(id) ? loesbar(r).filter(dreh).reduce(loese, r) : loese(r, id);
  }
  function fuehreAus(was, id) {
    if (was === 'loesen' && id === 'fund') setze(nimmBeigabe(r, id), r.fund.id === 'muenze' && r.fund.schuld ? MELDUNG.muenzeRaus : FUND[r.fund.id].weg);
    else if (was === 'loesen' && id === 'pfusch') setze(nimmBeigabe(r, id), PFUSCHTEXT[r.pfusch.art].weg);
    else if (was === 'loesen') { const schief = id === 'stecker' && steckerSchief(r); setze(loeseMit(id), schief ? MELDUNG.steckerGerade : null); }
    else if (was === 'loeten' && id === 'kabel') { const neu = loeteKabel(r); setze(neu, neu === r ? MELDUNG.nichtsZuLoeten : MELDUNG.kabelGeloetet); }
    else if (was === 'loeten') setze(loeteAn(r));
    else if (was === 'einsetzen') setze(setzeEin(r, id));
    else if (was === 'wegwerfen') { const neu = wirfWeg(r, id); setze(neu, neu === r ? MELDUNG.neuBehalten : r.alt ? null : vorrat(r.geraet, id) ? MELDUNG.weggeworfenDa : MELDUNG.weggeworfenLeer); }
    else if (was === 'lagern') {
      if (!lagert(r, id)) return setze(r, MELDUNG.altKaputt);
      if (vorrat(r.geraet, id) >= VORRAT_MAX) return setze(r, MELDUNG.altVoll);
      lagereEin(r.geraet, id); setze(insLager(r, id), MELDUNG.altImLager);
    }
    else if (was === 'putzen') { const neu = reinige(r, id); setze(neu, neu === r ? MELDUNG.nichtsZuPutzen : id.startsWith('nass-') ? MELDUNG.sauberNass : MELDUNG['sauber' + id[0].toUpperCase() + id.slice(1)]); bank.zeige(r); }
    else if (was === 'lupe') { const b = befund(r, id), t = id === 'fund' ? FUND[r.fund.id].lupe : id === 'pfusch' ? PFUSCHTEXT[r.pfusch.art].lupe : BEFUND[id]?.[b] || BEFUND_ALLE[b]; if (t) setze(r, t); }
    else if (was === 'messen') {
      if (!punkte.includes(id)) punkte = hat('messklemmen') ? ['mess0', 'mess1'] : [...punkte, id];
      bank.gemessen(punkte);
      if (punkte.length < 2) return setze(r, MELDUNG.messen1);
      const v = messwert(r); punkte = [];
      if (v === null) { bank.gemessen(punkte); return setze(r, MELDUNG.messenNass); }
      gemessen = true; bank.gemessen(punkte); setze(r, v === 0 ? MELDUNG.volt0 : v === 3.4 ? MELDUNG.voltSchwach : MELDUNG.voltGut);
    }
    else if (was === 'braucht' && id === 'loetkolben' && !hat('loeten')) setze(r, r.alt ? MELDUNG.ohneLoetenAlt : MELDUNG.ohneLoeten);
    else if (was === 'braucht') setze(r, `Dafür brauchst du: ${WERKZEUGNAMEN[id]}.`);
    else setze(r, MELDUNG[was]);
  }

  knopf.onclick = () => {
    if (r.alt && laeuft(r)) return verkaufe();
    if (r.alt && !istGanz(r)) {
      // Liegt noch etwas drin, fragt der Knopf einmal nach.
      if (!sicher && naechsterHinweis(r) !== 'altLeer') { setze(r, 'Es sind noch Teile da. Drück nochmals, dann kommt alles weg.'); sicher = true; return; }
      ton.spiele('eimer'); const f = fertig; fertig = null; f?.(r); return;
    }
    if (getestet === 'gut') { const f = fertig; fertig = null; f?.(r); return; }
    getestet = einschalten(r);
    ton.spiele({ gut: 'gut', dunkel: 'dunkel', heiss: 'heiss', knackt: 'knackt', piepst: 'piepst', schwarz: 'brummt', daten: 'brummt', rauscht: 'rauscht', leiert: 'leiert', steht: 'brummt', klemmt: 'knackt' }[getestet] || 'knopf'); bank.anzeige(['dunkel', 'heiss', 'piepst'].includes(getestet) ? 'aus' : getestet === 'flackern' ? 'flackern' : 'an');
    if (werkzeug) { const g = getestet; nimm(null); getestet = g; }
    if (getestet !== 'gut') { r = merkeFehlversuch(r); melde(r); bank.zeige(r); } else if (r.alt) { r = { ...r, geprueft: true }; melde(r); }
    meldung = MELDUNG[getestet];
    if (getestet !== 'gut' && hat('pruefgeraet')) { const teil = diagnose(r); meldung = `${text(meldung)} ${teil ? PRUEFUNG.teil(TEILNAMEN[teil]) : PRUEFUNG.nichts}`; }
    zeichne();
  };

  // --- Regal ---
  // Am Handy ist nur ein Teil des Regals zu sehen, darum rückt die gesuchte Kiste ins Bild.
  function rueckeZurKiste() { if (!r.alt && r.muell.length) { const [x, , b] = KISTEN[r.geraet][r.muell[0]]; raum.rueckeRegal((x + b / 2) / 100); } }
  const kaufKnopf = kauf.querySelector('.antwort');
  function zeigeKauf(id, g) {
    const n = vorrat(g, id), grund = !r ? 'ohne' : hindernis(r, id); gewaehlt = id;
    kauf.querySelector('.name').textContent = `${TEILNAMEN[id]}, ${n ? n + ' im Lager' : 'leer'}`;
    kauf.querySelector('.text').textContent = grund === 'ohne' ? `Passt zum Gerät: ${GERAETENAMEN[g]}.` : text(MELDUNG[!n && (!grund || grund === 'nochDa' || grund === 'nochDrin') ? 'leer' : grund || 'imVorrat']);
    kaufKnopf.textContent = n ? 'Nehmen' : 'Zum Computer'; kaufKnopf.hidden = n ? !!grund : false; kauf.hidden = false;
    kaufKnopf.onclick = n ? hole : () => { kauf.hidden = true; raum.schaue('rechts'); bestelle(); };
  }
  function hole() {
    const neu = tausche(r, gewaehlt); if (neu === r || !vorrat(r.geraet, gewaehlt)) return;
    ton.spiele('heraus'); nimmTeil(r.geraet, gewaehlt); setze(neu); kauf.hidden = true;
    if (r.muell.length && !r.alt) rueckeZurKiste(); else raum.schaue('vorne'); // Steht noch etwas auf dem Zettel, bleibe ich am Regal.
  }

  function aktualisiere() {
    leiste.querySelector('[data-werkzeug=loetkolben]').hidden = !hat('loeten');
    bank.ausbau({ lupe: hat('mikroskop') ? 4.2 : hat('lupe') ? 3.2 : 2.4, lampe: hat('lampe') }); if (r) zeichne(); else fuelleRegal();
  }
  regal.hidden = false; aktualisiere();

  return {
    aktualisiere, // nach einem Einkauf am Computer
    // Läuft, bis das Gerät fertig ist (dann kommt die Reparatur zurück) oder zur Seite gelegt wird (null).
    // `sofort`: nach dem Laden ohne Bewegung.
    unterbrich() { const f = fertig; fertig = null; f?.(null); },
    repariere(name, problem, reparatur, beiAenderung, sofort) {
      r = reparatur; melde = beiAenderung; getestet = null; gemessen = false;
      papier.querySelector('.name').textContent = name; papier.querySelector('.problem').textContent = problem; kauf.hidden = true; gibTipp(false);
      tisch.hidden = false; spiel.classList.add('arbeitet'); bank.oeffne(r.geraet); bank.zeige(r, true); nimm(null);
      if (!sofort) tisch.animate([{ transform: 'translateY(100%)' }, { transform: 'none' }], { duration: matchMedia('(prefers-reduced-motion: reduce)').matches ? 1 : 520, easing: 'cubic-bezier(.22, 1, .36, 1)' });
      return new Promise(f => { fertig = f; });
    },
    async raeumeAuf() {
      griffe.abbruch(); ziel = null; zeiger.hidden = true; kauf.hidden = einkauf.hidden = true; gibTipp(false); r = null; fuelleRegal(); spiel.classList.remove('arbeitet');
      await tisch.animate([{ transform: 'none' }, { transform: 'translateY(100%)' }], { duration: matchMedia('(prefers-reduced-motion: reduce)').matches ? 1 : 380, easing: 'cubic-bezier(.5, 0, .75, .4)' }).finished;
      tisch.hidden = true; bank.schliesse();
    },
    beiBlick(a) { ansicht = a; kauf.hidden = true; griffe.abbruch(); if (!r) return; zeichne(); if (a === 'links') rueckeZurKiste(); }
  };
}
