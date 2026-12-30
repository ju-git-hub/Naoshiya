// Eine Reparatur auf der Matte: verbindet Regeln, 3D-Ansicht, Handgriffe, Werkzeugleiste und Regal.
import { PREISE, SCHNELLER } from './werte.js';
import { HINWEIS, BEFUND, MELDUNG, STAND, TEILNAMEN, WERKZEUGNAMEN, setzeText } from './texte.js';
import { plan, loesbar, loese, setzeEin, loeteAn, tausche, hindernis, wirfWeg, imMuell, teileliste, reinige, istGanz, messwert, befund, einschalten, naechsterHinweis, hatFrisches, merkeFehlversuch } from './reparatur.js';
import { yen } from './laden.js';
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
  pc: { arbeitsspeicher: [50.4, 55.6, 5, 13.5], grafikkarte: [42.2, 17, 7.1, 11.8], speicherlaufwerk: [65.8, 55.6, 6, 13.5], hauptplatine: [71.9, 77.4, 10.7, 12.7] }
};

export function erstelleWerkstatt(spiel, { raum, nimmTeil, hat, vorrat, ton, lernt, beendeLernen }) {
  const $ = s => spiel.querySelector(s);
  const tisch = $('#werkbank'), papier = $('#arbeit'), hinweis = papier.querySelector('.hinweis'), knopf = papier.querySelector('.antwort'), einkauf = $('#einkauf'), eimer = $('#eimer');
  const leiste = $('#werkzeuge'), regal = $('#regal'), kauf = $('#kauf'), ring = $('#ring'), handBild = $('#hand'), flaeche = $('#geraet'), linse = $('#linse');
  let r = null, werkzeug = null, punkte = [], getestet = null, meldung = null, fertig = null, melde = () => {}, gewaehlt = null, ansicht = 'vorne', gemessen = false, ziel = null;
  const text = eintrag => setzeText(eintrag, r.geraet);

  tisch.addEventListener('pointerdown', e => e.stopPropagation());
  for (const [id, name] of Object.entries(WERKZEUGNAMEN)) {
    const b = document.createElement('button'); b.type = 'button'; b.dataset.werkzeug = id; b.title = name; b.setAttribute('aria-pressed', 'false');
    b.innerHTML = `<img src="werkzeug-${id}.webp" alt="" draggable="false"><span>${name}</span>`;
    b.onclick = () => nimm(werkzeug === id ? null : id); leiste.append(b);
  }
  // Im Regal sind nur die Kisten beschriftet, die zum Gerät auf der Matte passen.
  const fuelleRegal = () => regal.replaceChildren(...Object.entries(KISTEN[r.geraet]).map(([id, [x, y, b, h]]) => {
    const k = document.createElement('button'); k.type = 'button'; k.dataset.teil = id; k.style.cssText = `left:${x}%;top:${y}%;width:${b}%;height:${h}%`;
    k.innerHTML = `<span>${TEILNAMEN[id]}</span>`; k.onclick = () => zeigeKauf(id); return k;
  }));

  const bank = erstelleWerkbank(flaeche, linse);
  const griffe = erstelleHandgriffe(flaeche, bank, {
    reparatur: () => r, werkzeug: () => werkzeug, tempo: id => hat(id) ? SCHNELLER : 1, tu, linse, strich: ton.spiele,
    ring(x, y, anteil) { ton.dauernd(anteil ? werkzeug === 'loetkolben' ? 'zischen' : 'ratsche' : null); ring.hidden = !anteil; ring.style.transform = `translate(${x}px, ${y}px)`; ring.style.setProperty('--rest', 1 - anteil); },
    // Das Werkzeug liegt in der Hand und folgt dem Zeiger.
    hand(x, y, aktiv, weg) {
      const s = SPITZE[werkzeug], zeigen = !!s && !weg; handBild.hidden = !zeigen; flaeche.style.cursor = zeigen || werkzeug === 'lupe' ? 'none' : aktiv ? 'grabbing' : 'grab';
      if (zeigen) handBild.style.transform = `translate(${x}px, ${y}px) translate(${-s[0] * 100}%, ${-s[1] * 100}%)`;
    },
    // Der Eimer kommt als Sprechblase von unten, sobald ich ein altes Teil trage. Sagt, ob ich darüber bin.
    eimer(ort) {
      const x = eimer.offsetLeft, drin = !!ort && ort[0] > x - 16 && ort[0] < x + eimer.offsetWidth + 16 && ort[1] > eimer.offsetTop - 16;
      eimer.classList.toggle('da', !!ort); eimer.classList.toggle('offen', drin); return drin;
    }
  });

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
    const frisch = hatFrisches(r), h = werkzeug === 'loetkolben' && !frisch && loesbar(r).includes('chip') ? 'ausloeten' : naechsterHinweis(r);
    const { teile, schritte } = plan(r), [erster, [anfang]] = Object.entries(schritte)[0];
    hinweis.textContent = lern?.text ? [meldung && text(meldung), meldung !== MELDUNG.messen1 && lern.text].filter(Boolean).join(' ') : text(meldung || HINWEIS[h === 'anfang' && werkzeug === teile[anfang].werkzeug ? erster : h]);
    knopf.hidden = !istGanz(r); knopf.textContent = getestet === 'gut' ? 'Zurückgeben' : 'Einschalten';
    const passt = new Set(frisch ? [] : loesbar(r).map(id => teile[id].werkzeug)); if (r.lose) passt.add('loetkolben');
    leiste.querySelectorAll('button').forEach(b => { b.setAttribute('aria-pressed', b.dataset.werkzeug === werkzeug); b.classList.toggle('passt', passt.has(b.dataset.werkzeug)); });
    // Derselbe Zettel liegt auf der Matte und kommt mit zum Regal.
    const posten = teileliste(r); einkauf.hidden = !posten.length || ansicht !== 'links';
    for (const liste of spiel.querySelectorAll('.liste')) {
      liste.hidden = !posten.length;
      liste.replaceChildren(...posten.map(({ id, stand }) => {
      const li = document.createElement('li'), s = document.createElement('span'); li.className = stand; s.textContent = STAND[stand]; li.append(TEILNAMEN[id], s); return li;
      }));
    }
    regal.querySelectorAll('button').forEach(b => { const id = b.dataset.teil, n = vorrat(r.geraet, id); b.classList.toggle('gesucht', imMuell(r, id)); b.firstChild.textContent = TEILNAMEN[id] + (n ? `, ${n} da` : ''); });
  }
  // Neuer Zustand: merken, sichern, zeigen.
  function setze(neu, text = null) {
    if (neu !== r) { r = neu; getestet = null; bank.anzeige('aus'); bank.zeige(r); melde(r); }
    meldung = text; zeichne();
  }

  // Welches Geräusch zu einem fertigen Handgriff gehört.
  function klinge(was, id, vorher) {
    const w = plan(r).teile[id]?.werkzeug;
    if (was === 'messen') ton.spiele(punkte.length ? 'messen' : 'messwert');
    else if (was === 'lupe') return;
    else if (r === vorher) ton.spiele('dumpf');
    else ton.spiele({ loesen: { schraubenzieher: 'schraube', plektrum: 'heraus', saugnapf: 'plopp' }[w] || 'heraus', loeten: 'sitzt', einsetzen: 'sitzt', wegwerfen: 'eimer', putzen: 'sauber' }[was]);
  }
  function tu(was, id) { const vorher = r; fuehreAus(was, id); klinge(was, id, vorher); }
  function fuehreAus(was, id) {
    if (was === 'loesen') setze(loese(r, id));
    else if (was === 'loeten') setze(loeteAn(r));
    else if (was === 'einsetzen') setze(setzeEin(r, id));
    else if (was === 'wegwerfen') { const neu = wirfWeg(r, id); setze(neu, neu === r ? MELDUNG.neuBehalten : null); }
    else if (was === 'putzen') { const neu = reinige(r, id); setze(neu, neu === r ? MELDUNG.nichtsZuPutzen : MELDUNG['sauber' + id[0].toUpperCase() + id.slice(1)]); bank.zeige(r); }
    else if (was === 'lupe') { const t = BEFUND[id]?.[befund(r, id)]; if (t) setze(r, t); }
    else if (was === 'messen') {
      if (!punkte.includes(id)) punkte = [...punkte, id];
      bank.gemessen(punkte);
      if (punkte.length < 2) return setze(r, MELDUNG.messen1);
      const v = messwert(r); punkte = []; gemessen = true; bank.gemessen(punkte); setze(r, v === 0 ? MELDUNG.volt0 : v < 3.6 ? MELDUNG.voltSchwach : MELDUNG.voltGut);
    }
    else if (was === 'braucht' && id === 'loetkolben' && !hat('loeten')) setze(r, MELDUNG.ohneLoeten);
    else if (was === 'braucht') setze(r, `Dafür brauchst du: ${WERKZEUGNAMEN[id]}.`);
    else setze(r, MELDUNG[was]);
  }

  knopf.onclick = () => {
    if (getestet === 'gut') { const f = fertig; fertig = null; f?.(r); return; }
    getestet = einschalten(r);
    ton.spiele({ gut: 'gut', dunkel: 'dunkel', heiss: 'heiss', knackt: 'knackt', piepst: 'piepst', schwarz: 'brummt', daten: 'brummt' }[getestet] || 'knopf'); bank.anzeige(['dunkel', 'heiss', 'piepst'].includes(getestet) ? 'aus' : getestet === 'flackern' ? 'flackern' : 'an');
    if (werkzeug) { const g = getestet; nimm(null); getestet = g; }
    if (getestet !== 'gut') { r = merkeFehlversuch(r); melde(r); bank.zeige(r); }
    meldung = MELDUNG[getestet]; zeichne();
  };

  // --- Regal ---
  // Am Handy ist nur ein Teil des Regals zu sehen, darum rückt die gesuchte Kiste ins Bild.
  function rueckeZurKiste() { if (r.muell.length) { const [x, , b] = KISTEN[r.geraet][r.muell[0]]; raum.rueckeRegal((x + b / 2) / 100); } }
  function zeigeKauf(id) {
    gewaehlt = id; const grund = hindernis(r, id), n = vorrat(r.geraet, id), knopf = kauf.querySelector('.antwort');
    kauf.querySelector('.name').textContent = `${TEILNAMEN[id]}, ${n ? `${n} im Regal` : yen(PREISE[r.geraet][id])}`;
    kauf.querySelector('.text').textContent = text(MELDUNG[grund || (n ? 'imVorrat' : 'passt')]);
    knopf.textContent = n ? 'Nehmen' : 'Kaufen'; knopf.hidden = !!grund; kauf.hidden = false;
  }
  kauf.querySelector('.antwort').onclick = () => {
    const neu = tausche(r, gewaehlt); if (neu === r) return;
    ton.spiele(vorrat(r.geraet, gewaehlt) ? 'heraus' : 'muenzen'); nimmTeil(gewaehlt); setze(neu); kauf.hidden = true;
    if (r.muell.length) rueckeZurKiste(); else raum.schaue('vorne'); // Steht noch etwas auf dem Zettel, bleibe ich am Regal.
  };

  function aktualisiere() {
    leiste.querySelector('[data-werkzeug=loetkolben]').hidden = !hat('loeten');
    bank.ausbau({ lupe: hat('lupe'), lampe: hat('lampe') }); if (r) zeichne();
  }
  aktualisiere();

  return {
    aktualisiere, // nach einem Einkauf am Computer
    // Läuft, bis das Gerät repariert zurückgegeben wird. `sofort`: nach dem Laden ohne Bewegung.
    repariere(auftrag, name, reparatur, beiAenderung, sofort) {
      r = reparatur; melde = beiAenderung; getestet = null; gemessen = false;
      papier.querySelector('.name').textContent = name; papier.querySelector('.problem').textContent = auftrag.problem;
      tisch.hidden = regal.hidden = false; spiel.classList.add('arbeitet'); fuelleRegal(); bank.oeffne(r.geraet); bank.zeige(r, true); nimm(null);
      if (!sofort) tisch.animate([{ transform: 'translateY(100%)' }, { transform: 'none' }], { duration: matchMedia('(prefers-reduced-motion: reduce)').matches ? 1 : 520, easing: 'cubic-bezier(.22, 1, .36, 1)' });
      return new Promise(f => { fertig = f; });
    },
    async raeumeAuf() {
      griffe.abbruch(); ziel = null; zeiger.hidden = true; kauf.hidden = regal.hidden = einkauf.hidden = true; r = null; spiel.classList.remove('arbeitet');
      await tisch.animate([{ transform: 'none' }, { transform: 'translateY(100%)' }], { duration: matchMedia('(prefers-reduced-motion: reduce)').matches ? 1 : 380, easing: 'cubic-bezier(.5, 0, .75, .4)' }).finished;
      tisch.hidden = true; bank.schliesse();
    },
    beiBlick(a) { ansicht = a; kauf.hidden = true; griffe.abbruch(); if (!r) return; zeichne(); if (a === 'links') rueckeZurKiste(); }
  };
}
