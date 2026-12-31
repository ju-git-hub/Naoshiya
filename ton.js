// Alle Geräusche werden im Code erzeugt, es braucht keine Tondateien.
// Grundlage ist der Ton aus Klingenpass, dazu Handgriffe, die Gasse und das Radio.

function huelle(g, t, ein, dauer, laut) {
  g.gain.setValueAtTime(.0001, t);
  g.gain.exponentialRampToValueAtTime(laut, t + ein);
  g.gain.exponentialRampToValueAtTime(.0001, t + dauer);
}
// Kurzer Ton. `bis`: Tonhöhe am Schluss, `ein`: Sekunden bis zur vollen Lautstärke.
function klang(c, ziel, { hz, bis = hz, art = 'sine', dauer, laut, ab = 0, ein = .005 }) {
  const t = c.currentTime + ab, o = c.createOscillator(), g = c.createGain();
  o.type = art; o.frequency.setValueAtTime(hz, t); o.frequency.exponentialRampToValueAtTime(bis, t + dauer);
  huelle(g, t, ein, dauer, laut); o.connect(g).connect(ziel); o.start(t); o.stop(t + dauer + .02);
}
let band = null;
function rauschband(c) {
  if (band) return band;
  band = c.createBuffer(1, c.sampleRate * 2, c.sampleRate); const d = band.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  return band;
}
function rauschen(c, ziel, { hz, bis = hz, art = 'bandpass', guete = 1, dauer, laut, ab = 0, ein = .003 }) {
  const t = c.currentTime + ab, q = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
  q.buffer = rauschband(c); q.loop = true; f.type = art; f.Q.value = guete;
  f.frequency.setValueAtTime(hz, t); f.frequency.exponentialRampToValueAtTime(bis, t + dauer);
  huelle(g, t, ein, dauer, laut); q.connect(f).connect(g).connect(ziel); q.start(t, Math.random()); q.stop(t + dauer + .02);
}
const etwas = (mitte, weite) => mitte * (1 - weite / 2 + Math.random() * weite);
const klick = (c, z, hz, laut, ab = 0) => { rauschen(c, z, { hz, guete: 2, dauer: .035, laut, ab }); klang(c, z, { hz: hz * .35, bis: hz * .2, art: 'triangle', dauer: .05, laut: laut * .5, ab }); };
const metall = (c, z, hz, laut, ab = 0) => [[1, 1, .3], [2.76, .5, .18], [5.4, .25, .1]].forEach(([mal, l, dauer]) => klang(c, z, { hz: hz * mal, dauer, laut: laut * l, ab }));

const GERAEUSCHE = {
  knopf: (c, z) => klang(c, z, { hz: 420, bis: 300, art: 'triangle', dauer: .06, laut: .07 }),
  schritte: (c, z) => { for (let i = 0; i < 5; i++) rauschen(c, z, { hz: etwas(300, .2), art: 'lowpass', dauer: .09, laut: .28 + i * .07, ab: i * .32 }); },
  // Die Tischglocke auf dem Tresen
  glocke: (c, z) => [[1, .08, 1.6], [2.01, .037, 1.1], [2.98, .03, .7], [4.2, .015, .4]].forEach(([mal, laut, dauer]) => klang(c, z, { hz: 1568 * mal, dauer, laut })),
  ratsche: (c, z) => rauschen(c, z, { hz: etwas(2600, .2), guete: 5, dauer: .03, laut: .11 }),
  zischen: (c, z) => rauschen(c, z, { hz: etwas(5200, .3), guete: .8, dauer: .3, laut: .035, ein: .08 }),
  schraube: (c, z) => { metall(c, z, etwas(2300, .2), .05); metall(c, z, etwas(2700, .2), .03, .11); },
  kante: (c, z) => klick(c, z, etwas(1900, .3), .09),
  pinsel: (c, z) => rauschen(c, z, { hz: etwas(3400, .3), bis: 2200, dauer: .15, laut: .05, ein: .05 }),
  plopp: (c, z) => { klang(c, z, { hz: 170, bis: 520, dauer: .1, laut: .22 }); rauschen(c, z, { hz: 900, dauer: .05, laut: .08, ab: .06 }); },
  heraus: (c, z) => { klick(c, z, 1200, .14); rauschen(c, z, { hz: 700, bis: 1300, dauer: .14, laut: .05, ein: .04, ab: .03 }); },
  sitzt: (c, z) => { klick(c, z, 1500, .12); klick(c, z, 900, .18, .07); },
  eimer: (c, z) => { klang(c, z, { hz: 150, bis: 80, art: 'triangle', dauer: .18, laut: .26 }); metall(c, z, 480, .06, .02); },
  sauber: (c, z) => [784, 1175].forEach((hz, i) => klang(c, z, { hz, art: 'triangle', dauer: .3, laut: .07, ab: i * .09 })),
  messen: (c, z) => klang(c, z, { hz: 1980, dauer: .07, laut: .06 }),
  messwert: (c, z) => [0, .12].forEach(ab => klang(c, z, { hz: 1980, dauer: .08, laut: .06, ab })),
  dumpf: (c, z) => klang(c, z, { hz: 190, bis: 140, art: 'triangle', dauer: .1, laut: .12 }),
  // Einschalten: So klingt, was dabei passiert.
  gut: (c, z) => [523, 659, 784, 1047].forEach((hz, i) => klang(c, z, { hz, dauer: .5, laut: .09, ab: .12 + i * .1, ein: .02 })),
  dunkel: (c, z) => klick(c, z, 1100, .12),
  heiss: (c, z) => { rauschen(c, z, { hz: 500, bis: 1500, dauer: 1.1, laut: .09, ein: .5 }); klang(c, z, { hz: 300, bis: 90, art: 'triangle', dauer: .35, laut: .14, ab: 1.1 }); },
  knackt: (c, z) => { rauschen(c, z, { hz: 900, dauer: .8, laut: .05, ein: .2 }); [.3, .5, .62, .85].forEach(ab => klick(c, z, 2100, .16, ab)); },
  piepst: (c, z) => [.1, .45, .8].forEach(ab => klang(c, z, { hz: 990, art: 'square', dauer: .2, laut: .035, ab })),
  brummt: (c, z) => { klick(c, z, 1100, .1); rauschen(c, z, { hz: 380, bis: 640, dauer: 1.2, laut: .07, ein: .4 }); },
  rauscht: (c, z) => { rauschen(c, z, { hz: 3200, guete: .5, dauer: 1.3, laut: .08, ein: .1 }); klang(c, z, { hz: 523, dauer: .9, laut: .02, ab: .2, ein: .1 }); },
  leiert: (c, z) => [523, 659, 587, 440].forEach((hz, i) => klang(c, z, { hz, bis: hz * (i % 2 ? 1.12 : .86), art: 'triangle', dauer: .5, laut: .08, ab: i * .3, ein: .05 })),
  muenzen: (c, z) => [0, .07, .16, .22].forEach(ab => metall(c, z, etwas(3100, .3), .045, ab)),
  becher: (c, z) => { for (let i = 0; i < 9; i++) klick(c, z, etwas(1500, .5), .1, i * .075 + Math.random() * .02); },
  stempel: (c, z) => { klang(c, z, { hz: 130, bis: 70, art: 'triangle', dauer: .16, laut: .35 }); rauschen(c, z, { hz: 500, art: 'lowpass', dauer: .1, laut: .2 }); [523, 784].forEach((hz, i) => klang(c, z, { hz, art: 'triangle', dauer: .4, laut: .07, ab: .22 + i * .1 })); },
  vogel: (c, z) => { const h = 2400 + Math.random() * 1200; for (let i = 0; i < 2 + Math.random() * 3; i++) klang(c, z, { hz: h, bis: h * 1.25, dauer: .09, laut: .014, ab: i * .13, ein: .02 }); },
  grille: (c, z) => { for (let i = 0; i < 4; i++) klang(c, z, { hz: 4300, dauer: .05, laut: .007, ab: i * .07, ein: .01 }); },
  windspiel: (c, z) => { const toene = [2093, 2349, 2794, 3136]; for (let i = 0; i < 2 + Math.random() * 3; i++) klang(c, z, { hz: toene[Math.floor(Math.random() * 4)], dauer: 1.4, laut: .02, ab: i * .22 + Math.random() * .1 }); }
};
// So viele Sekunden liegen mindestens zwischen zwei gleichen Geräuschen.
const ABSTAND = { kante: .1, pinsel: .13, glocke: .5 };
const DAUERND = { ratsche: 80, zischen: 150 }; // alle so viele Millisekunden, solange ich drücke

// Das Radio: eine eigene, ruhige Melodie in einer japanischen Fünftonleiter. 0 ist eine Pause.
const TON = { d: 293.7, e: 329.6, g: 392, a: 440, h: 493.9, D: 587.3, E: 659.3 }, SCHLAG = .46;
const TEILE = ['a-hD-h-ag-e-g---', 'a-hD-E-Dh-a-h---', 'E-Dh-a-ge-g-a---', 'g-ae-d-eg-e-d---'], FOLGE = [0, 1, 0, 3, 2, 1, 2, 3], BASS = [98, 146.8, 110, 146.8];

const ABLAGE = 'naoshiya-ton';

export function erstelleTon() {
  let wahl = { an: true, radio: true }, c = null, ziel, stadt, regen, funk, wach = false, laeuft = null, uhr = 0;
  let szene = { stimmung: 'abend', windspiel: false, radio: false }, naechstes = 0, wind = 0, note = 0, noteUm = 0;
  const zuletzt = {};
  try { wahl = { ...wahl, ...JSON.parse(localStorage.getItem(ABLAGE)) }; } catch { /* ohne Speicher gilt die Vorgabe */ }
  const merke = () => { try { localStorage.setItem(ABLAGE, JSON.stringify(wahl)); } catch { /* geht auch ohne */ } };

  function dauerrauschen(art, hz) {
    const q = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
    q.buffer = rauschband(c); q.loop = true; f.type = art; f.frequency.value = hz; g.gain.value = 0; q.connect(f).connect(g).connect(ziel); q.start(); return g;
  }
  function baue() {
    const Rechner = window.AudioContext || window.webkitAudioContext; if (!Rechner) return;
    c = new Rechner(); ziel = c.createDynamicsCompressor(); ziel.connect(c.destination);
    stadt = dauerrauschen('lowpass', 260); regen = dauerrauschen('bandpass', 2400);
    funk = c.createBiquadFilter(); funk.type = 'bandpass'; funk.frequency.value = 900; funk.Q.value = .6; funk.connect(ziel); // kleiner Lautsprecher
    mische(); setInterval(takt, 250);
  }
  function mische() { if (!c) return; stadt.gain.setTargetAtTime(.02, c.currentTime, .5); regen.gain.setTargetAtTime(szene.stimmung === 'regennacht' ? .03 : 0, c.currentTime, .6); }
  const spielbar = () => wahl.an && c?.state === 'running';

  // Tiere, Windspiel und Radio, eine Viertelsekunde nach der anderen.
  function takt() {
    if (!spielbar()) return;
    const jetzt = c.currentTime, { stimmung } = szene;
    if (stimmung !== 'regennacht' && jetzt > naechstes) {
      if (naechstes) spiele(stimmung === 'morgen' ? 'vogel' : 'grille');
      naechstes = jetzt + (stimmung === 'morgen' ? 2.5 + Math.random() * 6 : 1.2 + Math.random() * 2.4);
    }
    if (szene.windspiel && jetzt > wind) { if (wind) spiele('windspiel'); wind = jetzt + 7 + Math.random() * 14; }
    if (!szene.radio || !wahl.radio) { noteUm = 0; return; }
    if (noteUm < jetzt) noteUm = jetzt + .1;
    for (; noteUm < jetzt + .5; noteUm += SCHLAG / 2, note = (note + 1) % (FOLGE.length * 16)) {
      const teil = FOLGE[Math.floor(note / 16)], hz = TON[TEILE[teil][note % 16]], ab = noteUm - jetzt;
      if (hz) { klang(c, funk, { hz, art: 'triangle', dauer: .9, laut: .05, ab, ein: .015 }); klang(c, funk, { hz: hz * 2, dauer: .4, laut: .012, ab }); }
      if (note % 8 === 0) klang(c, funk, { hz: BASS[(teil + note / 8) % 4] * 2, dauer: 1.6, laut: .04, ab, ein: .04 });
    }
  }
  function spiele(name) {
    if (!spielbar() || !GERAEUSCHE[name]) return;
    if (c.currentTime - (zuletzt[name] ?? -9) < (ABSTAND[name] || 0)) return;
    zuletzt[name] = c.currentTime; GERAEUSCHE[name](c, ziel);
  }
  // Ein Geräusch, das anhält, solange ich drücke. Ohne Namen hört es auf.
  function dauernd(name = null) {
    if (name === laeuft) return;
    clearInterval(uhr); laeuft = name;
    if (name) { spiele(name); uhr = setInterval(() => spiele(name), DAUERND[name]); }
  }
  function pruefeWach() { if (!c) return; if (wach && wahl.an && !document.hidden) c.resume().catch(() => {}); else c.suspend().catch(() => {}); }
  document.addEventListener('visibilitychange', pruefeWach);
  // Nach einem Anruf hält das iPhone den Ton an. Die nächste Berührung weckt ihn.
  addEventListener('pointerdown', () => { if (wach && wahl.an && c && c.state !== 'running') pruefeWach(); });

  return {
    spiele, dauernd,
    // Browser erlauben Ton erst nach einem Antippen.
    wecke() { wach = true; if (!c && wahl.an) baue(); pruefeWach(); },
    setzeSzene(neu) { szene = { ...szene, ...neu }; mische(); },
    schalte() { wahl.an = !wahl.an; merke(); if (!wahl.an) dauernd(); this.wecke(); return wahl.an; },
    schalteRadio() { wahl.radio = !wahl.radio; merke(); return wahl.radio; },
    get an() { return wahl.an; }, get radio() { return wahl.radio; }, get bereit() { return c?.state || 'aus'; }
  };
}
export const GERAEUSCHNAMEN = Object.keys(GERAEUSCHE);
