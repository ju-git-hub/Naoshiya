// Der Kassettenspieler: cremefarben mit blauer Klappe. Innen Riemen, Motor, Tonkopf und Batteriefach.
import * as THREE from './three.module.min.js';
import { F, farbe, rund, kreis, koerper, bemalt, mitUmriss, kiste, scheibe, malflaeche, platinenBild, zufall, maleMetall, maleRuss, teilekasten, bildpaar, zeigeBild } from './formen.js';

const CREME = 0xece1cb, BLAU = 0x3d5a80;
// Die Kassette, auch als Bild hinter dem Fenster der Klappe
function maleKassette(g, x, y, b, h) {
  g.save(); g.translate(x, y); g.fillStyle = '#e9dcbd'; g.strokeStyle = '#151a2b'; g.lineWidth = b * .008; g.beginPath(); g.roundRect(0, 0, b, h, b * .03); g.fill(); g.stroke();
  g.fillStyle = '#f7f0de'; g.fillRect(b * .06, h * .08, b * .88, h * .62); g.strokeStyle = '#c9bb98'; g.lineWidth = b * .005; for (const k of [.16, .23]) { g.beginPath(); g.moveTo(b * .1, h * k); g.lineTo(b * .9, h * k); g.stroke(); }
  g.fillStyle = '#d87b3a'; g.fillRect(b * .06, h * .3, b * .88, h * .05); g.fillStyle = '#3d5a80'; g.beginPath(); g.roundRect(b * .2, h * .4, b * .6, h * .24, h * .12); g.fill();
  g.fillStyle = '#4a342a'; g.fillRect(b * .4, h * .43, b * .2, h * .18);
  for (const k of [.3, .7]) { g.fillStyle = '#f7f0de'; g.beginPath(); g.arc(b * k, h * .52, h * .09, 0, 7); g.fill(); g.strokeStyle = '#151a2b'; g.lineWidth = b * .012; for (let i = 0; i < 6; i++) { const w = i / 6 * 6.283; g.beginPath(); g.moveTo(b * k + Math.cos(w) * h * .05, h * .52 + Math.sin(w) * h * .05); g.lineTo(b * k + Math.cos(w) * h * .09, h * .52 + Math.sin(w) * h * .09); g.stroke(); } }
  g.fillStyle = '#d6c7a2'; g.beginPath(); g.moveTo(b * .16, h); g.lineTo(b * .2, h * .78); g.lineTo(b * .8, h * .78); g.lineTo(b * .84, h); g.fill(); g.fillStyle = '#151a2b'; for (const k of [.3, .5, .7]) { g.beginPath(); g.arc(b * k, h * .9, h * .025, 0, 7); g.fill(); }
  g.restore();
}

export function baueKassettenspieler() {
  const B = 7.8, H = 11.2, HOCH = 1.5, gehaeuse = new THREE.Group(), { teile, nimm, schraube } = teilekasten();
  const ring = rund(B, H, .7); ring.holes.push(rund(B - .5, H - .5, .48));
  const sockel = mitUmriss(new THREE.Mesh(koerper(rund(B, H, .7), .3, .05), farbe(BLAU))), wand = mitUmriss(new THREE.Mesh(koerper(ring, HOCH - .3, .05), farbe(CREME))); wand.position.y = .3;
  gehaeuse.add(sockel, wand, bemalt(rund(B - .5, H - .5, .48), malflaeche(366, 536, (g, b, h) => { g.fillStyle = '#cbbd9c'; g.fillRect(0, 0, b, h); g.strokeStyle = '#a3946f'; g.lineWidth = 4; g.strokeRect(14, 14, b - 28, 182); g.strokeRect(14, 208, b - 28, h - 222); }), .32));
  // Tasten rechts an der Seite, vorne das Lämpchen
  [F.orange, BLAU, BLAU, BLAU, BLAU].forEach((c, i) => gehaeuse.add(kiste(.55, .8, 1.1, c, B / 2 + .2, .45, -3.2 + i * 1.35)));
  const lampe = new THREE.Mesh(new THREE.SphereGeometry(.16, 12, 8), new THREE.MeshBasicMaterial({ color: 0x5b4a3c })); lampe.position.set(-2.8, .95, H / 2 + .02); gehaeuse.add(lampe, kiste(2, .16, .06, 0x1c2130, 1.4, .8, H / 2 + .01, 0));
  // Fest eingebaut: Platine, Schwungrad und Zahnräder
  const S = [1.7, 2.9], O = [-2, 3.5];
  gehaeuse.add(kiste(3, .1, 1.9, F.platine, 1.9, .32, -.2), bemalt(rund(2.9, 1.8, .05), platinenBild(290, 180, 4, () => true), .425), kiste(.7, .16, .7, F.dunkel, 2.8, .42, -.6)); gehaeuse.children.at(-2).position.set(1.9, .425, -.2);
  gehaeuse.add(scheibe(1.35, .55, F.grau, S[0], .34, S[1]), scheibe(1.1, .3, F.metall, S[0], .88, S[1]), scheibe(.25, .2, F.gold, S[0], 1.16, S[1]), scheibe(.6, .3, BLAU, -.5, .34, 4.7), scheibe(.4, .3, CREME, .45, .34, 4.9));

  // Batteriefach oben, mit zwei Batterien
  const fach = bildpaar(620, 280, (g, b, h, kaputt) => {
    g.fillStyle = '#d9c9a4'; g.fillRect(0, 0, b, h); g.strokeStyle = '#8c7d5c'; g.lineWidth = 6; g.strokeRect(8, 8, b - 16, h - 16);
    for (const [y, um] of [[30, 0], [154, 1]]) { g.save(); if (um) { g.translate(b, 0); g.scale(-1, 1); } g.fillStyle = '#c9ced6'; g.strokeStyle = '#151a2b'; g.lineWidth = 5; g.beginPath(); g.roundRect(70, y, 460, 96, 14); g.fill(); g.stroke(); g.fillStyle = '#3d5a80'; g.fillRect(72, y + 3, 150, 90); g.fillStyle = '#d9a441'; g.fillRect(530, y + 32, 20, 32); g.fillStyle = 'rgba(255,255,255,.4)'; g.fillRect(74, y + 14, 452, 12); g.restore(); }
    if (!kaputt) return;
    const z = zufall(6); for (let i = 0; i < 190; i++) { const links = i % 2, x = links ? 40 + z() * 120 : b - 40 - z() * 150; g.fillStyle = ['rgba(236,244,240,.9)', 'rgba(126,196,190,.8)', 'rgba(146,84,42,.8)', 'rgba(206,226,214,.9)'][i % 4]; g.beginPath(); g.arc(x, 24 + z() * (h - 48), 4 + z() * 13, 0, 7); g.fill(); }
  });
  const fachOben = bemalt(rund(6.2, 2.8, .12), fach.gut, .755), kontakte = [-2.75, 2.75].map(x => kiste(.4, .08, .7, F.gold, x, .75, 0, .03));
  const kasten = nimm('batteriefach', [0, .33, -3.55], kiste(6.3, .75, 2.9, 0xd9c9a4), fachOben, ...kontakte, kiste(.6, .1, .5, F.grau, -2.3, 0, 1.65));
  kasten.add(nimm('stecker', [1.2, .1, 2.15], kiste(.36, .06, .8, F.orange, 0, .06, -.4, .02), kiste(.9, .28, .6, F.dunkel, 0, 0, .1)));
  Object.assign(teile.stecker, { eltern: 'batteriefach', klein: true, griff: new THREE.Vector3(0, .15, .1) });

  // Motor vorne links
  const haube = bildpaar(240, 240, (g, b, h, kaputt) => { maleMetall(g, b, h, '#b9bec4'); g.strokeStyle = '#6d7582'; g.lineWidth = 5; g.beginPath(); g.arc(120, 120, 88, 0, 7); g.stroke(); g.fillStyle = '#4c5462'; for (let i = 0; i < 6; i++) { const w = i / 6 * 6.283; g.beginPath(); g.arc(120 + Math.cos(w) * 88, 120 + Math.sin(w) * 88, 9, 0, 7); g.fill(); } if (kaputt) { maleRuss(g, 150, 100, 110); maleRuss(g, 70, 160, 70); } });
  const haubeOben = bemalt(kreis(1.08), haube.gut, .565);
  nimm('motor', [O[0], .33, O[1]], scheibe(1.12, .55, F.metall), haubeOben, scheibe(.36, .24, F.orange, 0, .57, 0), kiste(.6, .1, .7, F.grau, 0, 0, 1.3));

  // Riemen um Motor und Schwungrad. Ausgeleiert schlägt er Wellen.
  const M = [(S[0] + O[0]) / 2, (S[1] + O[1]) / 2], schlaufe = lose => { const z = zufall(3); return new THREE.CatmullRomCurve3(Array.from({ length: 48 }, (_, i) => {
    const w = i / 48 * 6.283, c = Math.cos(w), s = Math.sin(w), [[x, y], r] = S[0] * c + S[1] * s + 1.16 > O[0] * c + O[1] * s + .42 ? [S, 1.16] : [O, .42], mehr = lose ? .16 + Math.sin(i * .9) * .2 + z() * .08 : 0; return new THREE.Vector3(x + c * (r + mehr) - M[0], lose ? Math.sin(i * 1.3) * .06 : 0, y + s * (r + mehr) - M[1]); }), true, 'centripetal'); };
  const straff = mitUmriss(new THREE.Mesh(new THREE.TubeGeometry(schlaufe(false), 160, .1, 8, true), farbe(0x2b2726)), .025), schlaff = mitUmriss(new THREE.Mesh(new THREE.TubeGeometry(schlaufe(true), 200, .085, 8, true), farbe(0x4a423d)), .025);
  // Unsichtbare Fläche in der Mitte, damit man den dünnen Riemen auch mit dem Finger trifft
  const griff = new THREE.Mesh(new THREE.BoxGeometry(1.5, .1, 1.7), new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false })); griff.position.set(-.2, 0, .1);
  nimm('riemen', [M[0], 1.02, M[1]], straff, schlaff, griff); Object.assign(teile.riemen, { klein: true, griff: new THREE.Vector3(-.2, .1, .1) });

  // Tonkopf in der Mitte
  const kopf = bildpaar(180, 130, (g, b, h, kaputt) => { maleMetall(g, b, h, '#c3c8cf'); g.fillStyle = '#5c6472'; g.fillRect(b / 2 - 3, 12, 6, h - 24); g.strokeStyle = '#6d7582'; g.lineWidth = 4; g.strokeRect(8, 8, b - 16, h - 16); if (kaputt) { g.fillStyle = '#39404d'; g.beginPath(); g.moveTo(8, 46); g.quadraticCurveTo(90, 58, 172, 44); g.lineTo(172, 82); g.quadraticCurveTo(90, 74, 8, 86); g.fill(); g.strokeStyle = '#eef1f5'; g.beginPath(); g.moveTo(8, 88); g.quadraticCurveTo(90, 76, 172, 84); g.stroke(); } });
  const abrieb = malflaeche(180, 130, g => { const z = zufall(21); for (let i = 0; i < 90; i++) { g.fillStyle = `rgba(${96 + z() * 40 | 0},${58 + z() * 26 | 0},${34 + z() * 14 | 0},${.5 + z() * .45})`; g.beginPath(); g.ellipse(z() * 180, z() * 130, 6 + z() * 16, 3 + z() * 7, z() * 3, 0, 7); g.fill(); } });
  const kopfOben = bemalt(rund(1.7, 1.2, .1), kopf.gut, .605), staub = bemalt(rund(1.7, 1.2, .1), abrieb, .62, { transparent: true });
  nimm('tonkopf', [-1.6, .33, .5], kiste(1.8, .6, 1.3, F.metall), kopfOben, staub, kiste(.7, .12, .6, F.grau, -1.2, 0, 0));

  // Deckplatte mit den Spulen, darauf die Kassette, darüber die Klappe
  const spulen = new THREE.Group(); for (const x of [-1.16, 1.16]) spulen.add(scheibe(.34, .3, F.dunkel, x, .14, -1.35));
  nimm('deckel', [0, HOCH - .02, 0], mitUmriss(new THREE.Mesh(koerper(rund(B - .2, H - .2, .6), .14, .03), farbe(CREME))), bemalt(rund(B - .4, H - .4, .5), malflaeche(444, 648, (g, b, h) => {
    g.fillStyle = '#e2d5b7'; g.fillRect(0, 0, b, h); g.fillStyle = '#d3c4a1'; g.strokeStyle = '#8c7d5c'; g.lineWidth = 5; g.beginPath(); g.roundRect(40, 116, b - 80, 236, 14); g.fill(); g.stroke(); g.fillStyle = '#6d7582'; g.beginPath(); g.roundRect(140, 372, 164, 44, 8); g.fill(); g.stroke();
    g.fillStyle = '#b9aa86'; for (let y = 480; y < 580; y += 22) { g.beginPath(); g.roundRect(90, y, b - 180, 9, 4); g.fill(); }
  }), .145), spulen);
  nimm('kassette', [0, HOCH + .3, -1.2], mitUmriss(new THREE.Mesh(koerper(rund(5.8, 3.7, .18), .4, .05), farbe(0xe9dcbd))), bemalt(rund(5.7, 3.6, .15), malflaeche(570, 360, (g, b, h) => maleKassette(g, 3, 3, b - 6, h - 6)), .405));
  nimm('klappe', [0, HOCH + .72, 0], mitUmriss(new THREE.Mesh(koerper(rund(B, H, .7), .3, .08), farbe(BLAU))), bemalt(rund(B - .2, H - .2, .6), malflaeche(608, 880, (g, b, h) => {
    g.fillStyle = '#3d5a80'; g.fillRect(0, 0, b, h); g.strokeStyle = '#263b58'; g.lineWidth = 6; g.beginPath(); g.roundRect(26, 60, b - 52, 610, 26); g.stroke();
    g.fillStyle = '#1c2537'; g.beginPath(); g.roundRect(56, 170, b - 112, 330, 20); g.fill(); maleKassette(g, 74, 186, b - 148, 298); g.fillStyle = 'rgba(28,37,55,.28)'; g.fillRect(58, 172, b - 116, 326);
    g.fillStyle = 'rgba(255,255,255,.22)'; g.beginPath(); g.moveTo(330, 172); g.lineTo(440, 172); g.lineTo(240, 498); g.lineTo(130, 498); g.fill(); g.strokeStyle = '#151a2b'; g.lineWidth = 7; g.beginPath(); g.roundRect(56, 170, b - 112, 330, 20); g.stroke();
    g.fillStyle = '#263b58'; g.beginPath(); g.moveTo(b / 2 - 26, 590); g.lineTo(b / 2 + 26, 590); g.lineTo(b / 2, 624); g.fill(); g.fillStyle = '#d87b3a'; g.fillRect(56, 744, b - 112, 12); g.fillStyle = '#ece1cb'; g.fillRect(56, 766, b - 112, 8);
  }), .305));

  schraube('c1', [-3.2, HOCH + .14, 4.9]); schraube('c2', [3.2, HOCH + .14, 4.9]); schraube('m1', [O[0], .45, O[1] + 1.38]); schraube('t1', [-2.85, .47, .5]); schraube('b1', [-2.3, .45, -1.85]);
  return {
    gehaeuse, teile, hub: 2.8, kontakte,
    putz: { tonkopf: { teil: 'tonkopf', ort: new THREE.Vector3(0, .65, 0), gross: 2.6 } },
    ablage: {
      quer: { klappe: [-8.6, -3.2, .58], kassette: [-8.6, 2.4, .75], riemen: [-8.6, 6, .7], deckel: [9, -4, .54], batteriefach: [9, .8, .7], motor: [7.6, 4.4, .85], tonkopf: [10.4, 4.4, 1] },
      hoch: { klappe: [-6.4, -3.6, .46], kassette: [-6.4, 1, .62], riemen: [-6.4, 4, .56], deckel: [6.55, -3.6, .46], batteriefach: [6.4, .6, .5], motor: [6.6, 3.2, .75], tonkopf: [6.7, 5.8, .9] }
    },
    anzeige(art) { lampe.material.color.set(art === 'aus' ? 0x5b4a3c : 0xffb060); },
    zustand(b) { zeigeBild(fachOben, fach, b('batteriefach')); zeigeBild(haubeOben, haube, b('motor')); zeigeBild(kopfOben, kopf, b('tonkopf')); staub.visible = b('tonkopf') === 'staub'; schlaff.visible = b('riemen') === 'defekt'; straff.visible = !schlaff.visible; },
    putze(anteil) { staub.material.opacity = Math.max(0, 1 - anteil); }
  };
}
