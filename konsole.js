// Die Spielkonsole: cremefarben mit blauem Streifen. Innen Lüfter auf Kühler, Laufwerk und Netzteil.
import * as THREE from './three.module.min.js';
import { F, farbe, rund, koerper, bemalt, mitUmriss, kiste, malflaeche, platinenBild, zufall, maleMetall, maleRuss, maleLuefter, teilekasten, bildpaar, zeigeBild } from './formen.js';

const CREME = 0xece1cb;
export function baueKonsole() {
  const B = 10.8, T = 9.4, HOCH = 1.55, gehaeuse = new THREE.Group(), { teile, nimm, schraube } = teilekasten();
  const ring = rund(B, T, .7); ring.holes.push(rund(B - .5, T - .5, .48));
  const sockel = mitUmriss(new THREE.Mesh(koerper(rund(B, T, .7), .3, .05), farbe(F.blauDunkel))), wand = mitUmriss(new THREE.Mesh(koerper(ring, HOCH - .3, .05), farbe(CREME))); wand.position.y = .3;
  const l = rund(B - .7, T - .7, .3), brett = bemalt(l, platinenBild(1000, 860, 19, () => false), .33);
  gehaeuse.add(sockel, wand, brett);
  // Vorderseite: Schlitz, Anschlüsse und Lämpchen
  const lampe = new THREE.Mesh(new THREE.TorusGeometry(.2, .05, 8, 24), new THREE.MeshBasicMaterial({ color: 0x5b4a3c })); lampe.position.set(4.3, .95, T / 2 + .04);
  gehaeuse.add(lampe, kiste(4.6, .12, .06, 0x1c2130, -.8, 1.1, T / 2 + .01, 0)); for (const x of [-4.5, -3.8]) gehaeuse.add(kiste(.5, .2, .06, 0x1c2130, x, .6, T / 2 + .01, 0));
  // Fest eingebautes: Bausteine auf dem Brett
  gehaeuse.add(kiste(.9, .2, .9, F.dunkel, .5, .33, -3.4), kiste(1.1, .24, .7, F.metall, 2.6, .33, 1), kiste(1, .2, 1, F.dunkel, 4, .33, 2.6), kiste(.7, .3, .7, F.gold, 2.7, .33, 3.2), kiste(1.2, .2, .5, F.dunkel, .4, .33, .4));

  // Prozessor mit Paste, liegt unter dem Kühler
  const PX = -2.7, PZ = -1.9;
  gehaeuse.add(kiste(2.4, .16, 2.4, 0x2f5d4f, PX, .33, PZ), kiste(1.5, .14, 1.5, F.metall, PX, .48, PZ));
  const paste = bildpaar(200, 200, (g, b, h, alt) => {
    const z = zufall(5); if (!alt) { g.fillStyle = '#d9dde2'; g.beginPath(); g.ellipse(100, 100, 74, 68, .3, 0, 7); g.fill(); g.fillStyle = '#f0f2f4'; g.beginPath(); g.ellipse(86, 84, 34, 22, .5, 0, 7); g.fill(); return; }
    for (let i = 0; i < 46; i++) { g.fillStyle = ['#8d8069', '#6f6350', '#a89a80'][i % 3]; g.beginPath(); const x = 20 + z() * 160, y = 20 + z() * 160, r = 6 + z() * 15; for (let k = 0; k < 6; k++) g.lineTo(x + Math.cos(k + z()) * r, y + Math.sin(k + z()) * r); g.fill(); }
  });
  const pasteFrisch = bemalt(rund(1.4, 1.4, .1), paste.gut, .635, { transparent: true }), pasteAlt = bemalt(rund(1.8, 1.8, .1), paste.defekt, .645, { transparent: true }); for (const m of [pasteFrisch, pasteAlt]) { m.position.x = PX; m.position.z = PZ; gehaeuse.add(m); }

  // Kühler mit Rippen
  const rippen = malflaeche(256, 256, (g, b, h) => { maleMetall(g, b, h, '#b9bec4'); g.fillStyle = '#5c6472'; for (let x = 10; x < b; x += 20) g.fillRect(x, 6, 8, h - 12); g.fillStyle = '#d87b3a'; g.fillRect(0, 70, b, 14); g.fillRect(0, 170, b, 14); });
  nimm('kuehler', [PX, .66, PZ], kiste(3.3, .42, 3.3, F.metall), bemalt(rund(3.24, 3.24, .05), rippen, .43), kiste(.6, .08, .6, F.grau, 1.85, 0, 1.3), kiste(.6, .08, .6, F.grau, -1.85, 0, -1.3));

  // Lüfter obenauf
  const fluegel = bildpaar(256, 256, (g, b, h, kaputt) => { g.fillStyle = '#343c4e'; g.fillRect(0, 0, b, h); g.strokeStyle = '#576178'; g.lineWidth = 6; g.strokeRect(8, 8, b - 16, h - 16); maleLuefter(g, b / 2, h / 2, 112, kaputt); });
  const flusen = malflaeche(256, 256, g => { const z = zufall(12); for (let i = 0; i < 150; i++) { g.fillStyle = `rgba(${186 + z() * 30 | 0},${172 + z() * 25 | 0},${145 + z() * 20 | 0},${.45 + z() * .5})`; const w = z() * 6.28, r = Math.sqrt(z()) * 118; g.beginPath(); g.ellipse(128 + Math.cos(w) * r, 128 + Math.sin(w) * r, 5 + z() * 17, 3 + z() * 9, z() * 3, 0, 7); g.fill(); } });
  const luefterOben = bemalt(rund(3.5, 3.5, .1), fluegel.gut, .405), staub = bemalt(rund(3.5, 3.5, .1), flusen, .42, { transparent: true });
  nimm('luefter', [PX, 1.12, PZ], kiste(3.6, .4, 3.6, F.dunkel), luefterOben, staub);

  // Netzteil hinten rechts, mit zwei Messpunkten
  const netz = bildpaar(300, 340, (g, b, h, kaputt) => {
    maleMetall(g, b, h); g.fillStyle = '#4c5462'; for (let y = 24; y < 120; y += 18) for (let x = 30; x < b - 24; x += 24) { g.beginPath(); g.arc(x, y, 6, 0, 7); g.fill(); }
    g.fillStyle = '#efe6d2'; g.fillRect(36, 142, b - 72, 74); g.fillStyle = '#2a2f3b'; g.font = '600 30px "Segoe UI", sans-serif'; g.fillText('Netzteil', 52, 174); g.font = '400 24px "Segoe UI", sans-serif'; g.fillText('12 Volt', 52, 204);
    if (kaputt) { maleRuss(g, 190, 70, 130); maleRuss(g, 70, 250, 70); }
  });
  const netzOben = bemalt(rund(3.3, 3.9, .08), netz.gut, .955), kontakte = [-.7, .7].map(x => kiste(.6, .06, .5, F.gold, x, .95, 1.45, .03));
  nimm('netzteil', [3, .34, -1.95], kiste(3.4, .94, 4, F.metall), netzOben, ...kontakte, kiste(.6, .08, .6, F.grau, -1, 0, -2.25), kiste(.6, .08, .6, F.grau, 1, 0, -2.25));

  // Disc-Laufwerk vorne
  const scheibe = bildpaar(520, 280, (g, b, h, kaputt) => {
    maleMetall(g, b, h, '#a3a9b2'); g.strokeStyle = '#6d7582'; g.lineWidth = 5; g.strokeRect(14, 14, b - 28, h - 28); g.beginPath(); g.arc(b / 2, h / 2, 108, 0, 7); g.stroke();
    if (!kaputt) { g.beginPath(); g.arc(b / 2, h / 2, 40, 0, 7); g.stroke(); return; }
    // Klappe gebrochen, die Disc klemmt schief
    g.fillStyle = '#1b1f2b'; g.beginPath(); g.moveTo(150, 60); g.lineTo(360, 40); g.lineTo(392, 150); g.lineTo(350, 236); g.lineTo(180, 226); g.lineTo(204, 150); g.fill();
    g.save(); g.translate(286, 146); g.rotate(-.3); const v = g.createLinearGradient(-90, -60, 90, 60); v.addColorStop(0, '#e7ecf2'); v.addColorStop(.5, '#a9c4c0'); v.addColorStop(1, '#e7c7a8'); g.fillStyle = v; g.beginPath(); g.ellipse(0, 0, 96, 78, 0, 0, 7); g.fill(); g.strokeStyle = '#151a2b'; g.lineWidth = 4; g.stroke(); g.fillStyle = '#1b1f2b'; g.beginPath(); g.ellipse(0, 0, 17, 14, 0, 0, 7); g.fill(); g.beginPath(); g.moveTo(20, -8); g.lineTo(60, -30); g.lineTo(92, -22); g.stroke(); g.restore();
  });
  const scheibeOben = bemalt(rund(5, 2.7, .08), scheibe.gut, .765);
  nimm('laufwerk', [-1.6, .34, 2.75], kiste(5.1, .75, 2.8, F.metall), scheibeOben, kiste(.5, .08, .6, F.grau, -2.8, 0, -.6), kiste(.5, .08, .6, F.grau, 2.8, 0, -.6));

  // Deckel
  const oben = bemalt(rund(B - .16, T - .16, .62), malflaeche(860, 748, (g, b, h) => {
    g.fillStyle = '#ece1cb'; g.fillRect(0, 0, b, h); g.fillStyle = 'rgba(255,255,255,.35)'; g.beginPath(); g.moveTo(120, 0); g.lineTo(330, 0); g.lineTo(60, h); g.lineTo(0, h); g.lineTo(0, 260); g.fill();
    g.fillStyle = '#2d4767'; g.fillRect(560, 0, 84, h); g.fillStyle = '#d87b3a'; g.fillRect(644, 0, 8, h);
    g.fillStyle = '#b9ae98'; for (let y = 60; y < 420; y += 30) { g.beginPath(); g.roundRect(686, y, 130, 13, 6); g.fill(); }
  }), .605);
  nimm('deckel', [0, HOCH + .02, 0], mitUmriss(new THREE.Mesh(koerper(rund(B, T, .7), .6, .08), farbe(CREME))), oben);

  schraube('c1', [-4.8, HOCH + .6, 4.1]); schraube('c2', [4.8, HOCH + .6, 4.1]);
  schraube('v1', [PX - 1.5, 1.52, PZ - 1.5]); schraube('v2', [PX + 1.5, 1.52, PZ + 1.5]); schraube('k1', [PX - 1.85, .74, PZ - 1.3]); schraube('k2', [PX + 1.85, .74, PZ + 1.3]);
  schraube('w1', [-4.4, .42, 2.15]); schraube('w2', [1.2, .42, 2.15]); schraube('n1', [2, .42, -4.2]); schraube('n2', [4, .42, -4.2]);

  return {
    gehaeuse, teile, hub: 3, kontakte,
    putz: { luefter: { teil: 'luefter', ort: new THREE.Vector3(0, .42, 0), gross: 3.6 }, waermeleitpaste: { ort: new THREE.Vector3(PX, .65, PZ), gross: 3 } },
    ablage: {
      quer: { deckel: [-8.9, -3.6, .54], luefter: [7.9, -5.6, .85], kuehler: [8.1, -1.6, .85], netzteil: [8.1, 3.4, .85], laufwerk: [-8.9, 3.2, .85] },
      hoch: { deckel: [-4.9, -8.4, .46], luefter: [.4, -8.4, .8], kuehler: [5, -8.4, .8], netzteil: [4.6, 7.8, .85], laufwerk: [-3.4, 7.4, .85] }
    },
    anzeige(art) { lampe.material.color.set(art === 'aus' ? 0x5b4a3c : 0xffb060); },
    zustand(b) {
      zeigeBild(luefterOben, fluegel, b('luefter')); staub.visible = b('luefter') === 'staub'; zeigeBild(netzOben, netz, b('netzteil')); zeigeBild(scheibeOben, scheibe, b('laufwerk'));
      pasteAlt.visible = b('waermeleitpaste') === 'defekt'; pasteFrisch.visible = !pasteAlt.visible;
    },
    putze(anteil, id) { (id === 'luefter' ? staub : pasteAlt).material.opacity = Math.max(0, 1 - anteil); }
  };
}