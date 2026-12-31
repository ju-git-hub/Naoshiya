// Der Laptop: aufgeklappt, blau mit cremefarbenen Tasten. Unter der Tastatur Lüfter, Arbeitsspeicher und Akku.
import * as THREE from './three.module.min.js';
import { F, farbe, rund, vieleck, koerper, bemalt, mitUmriss, kiste, malflaeche, platinenBild, zufall, maleAnzeige, maleLuefter, teilekasten, bildpaar, zeigeBild } from './formen.js';

const BLAU = 0x3d5a80;
export function baueLaptop() {
  // Der untere Teil liegt um M nach vorne versetzt, dahinter steht der Bildschirm.
  const B = 11.6, T = 7.6, M = 3.4, gehaeuse = new THREE.Group(), { teile, nimm, schraube } = teilekasten();
  const ring = rund(B, T, .5); ring.holes.push(rund(B - .4, T - .4, .34));
  const wand = mitUmriss(new THREE.Mesh(koerper(ring, .95, .05), farbe(BLAU))), boden = mitUmriss(new THREE.Mesh(koerper(rund(B - .06, T - .06, .48), .16, .03), farbe(F.blauDunkel)));
  const innen = bemalt(rund(B - .4, T - .4, .34), malflaeche(560, 360, (g, b, h) => { g.fillStyle = '#4a5a74'; g.fillRect(0, 0, b, h); g.strokeStyle = '#2b3850'; g.lineWidth = 4; g.strokeRect(14, 186, b - 28, 160); }), .17);
  const l = vieleck([[-5.3, 3.4], [5.3, 3.4], [5.3, .1], [-1.7, .1], [-1.7, .6], [-5.3, .6]]), platine = mitUmriss(new THREE.Mesh(koerper(l, .12, .02), farbe(F.platine)), .03); platine.position.y = .18;
  const unten = new THREE.Group(); unten.position.z = M; gehaeuse.add(unten);
  // Kupferrohr vom Prozessor zum Lüfter
  unten.add(wand, boden, innen, platine, bemalt(l, platinenBild(1000, 320, 29, () => false), .305), kiste(1.5, .16, 1.5, F.dunkel, -.3, .3, -2.1), kiste(3, .14, .4, F.orange, -1.4, .46, -2.6), kiste(.8, .16, .8, F.metall, 1.2, .3, -.9), kiste(.8, .2, .6, F.dunkel, 4.3, .3, -.7), kiste(.6, .3, .5, F.gold, 2.4, .3, -.6));
  for (const z of [-2, -1]) unten.add(kiste(.08, .2, .6, 0x1c2130, B / 2, .4, z, 0), kiste(.08, .2, .6, 0x1c2130, -B / 2, .4, z, 0));

  // Bildschirm, nach hinten geklappt
  const deckel = new THREE.Group(), flaeche = document.createElement('canvas'); flaeche.width = 1040; flaeche.height = 640;
  const ag = flaeche.getContext('2d'), schirm = new THREE.CanvasTexture(flaeche); schirm.colorSpace = THREE.SRGBColorSpace; schirm.anisotropy = 4;
  const rahmen = mitUmriss(new THREE.Mesh(koerper(rund(B, 7.2, .5), .3, .06), farbe(BLAU))), glas = bemalt(rund(B - .8, 6.4, .2), schirm, .31); rahmen.position.z = glas.position.z = -3.75; deckel.add(rahmen, glas);
  deckel.position.set(0, .75, M - T / 2 + .1); deckel.rotation.x = .96; gehaeuse.add(deckel);
  for (const x of [-3.8, 3.8]) gehaeuse.add(kiste(1.5, .4, .5, F.dunkel, x, .6, M - T / 2 - .05));

  // Akku vorne, über die ganze Breite
  const akkuBild = bildpaar(720, 200, (g, b, h, kaputt) => {
    g.fillStyle = '#3f4658'; g.fillRect(0, 0, b, h); g.fillStyle = '#23283a'; for (const x of [238, 478]) g.fillRect(x, 0, 6, h); g.fillStyle = '#f2913d'; g.fillRect(0, h - 22, b, 8);
    g.fillStyle = '#d7dbe4'; g.font = '600 34px "Segoe UI", sans-serif'; g.fillText('Akku', 262, 96); g.font = '400 22px "Segoe UI", sans-serif'; g.fillText('3,9 Volt', 262, 128);
    if (!kaputt) return;
    for (const m of [120, 360, 600]) { const v = g.createRadialGradient(m - 8, 100, 8, m, 100, 120); v.addColorStop(0, 'rgba(200,208,226,.6)'); v.addColorStop(.5, 'rgba(120,132,156,.2)'); v.addColorStop(1, 'rgba(10,14,24,.55)'); g.fillStyle = v; g.fillRect(m - 116, 0, 232, h); g.strokeStyle = '#1c2230'; g.lineWidth = 5; for (const s of [-1, 1]) { g.beginPath(); g.moveTo(m + s * 108, 20); g.quadraticCurveTo(m + s * 60, 60, m + s * 78, 110); g.stroke(); } }
  });
  const akkuOben = bemalt(rund(10.2, 2.7, .16), akkuBild.gut, .405), kontakte = [-4.4, -2.9].map(x => kiste(.7, .06, .5, F.gold, x, .4, -.95, .03));
  const akku = nimm('akku', [0, .2, M + 2.05], mitUmriss(new THREE.Mesh(koerper(rund(10.4, 2.9, .2), .4, .07), farbe(F.dunkel))), akkuOben, ...kontakte);
  akku.add(nimm('stecker', [2.6, .2, -1.9], kiste(.42, .05, .9, F.orange, 0, .03, .5, .02), kiste(1, .24, .7, F.dunkel, 0, 0, -.1)));
  Object.assign(teile.stecker, { eltern: 'akku', klein: true, griff: new THREE.Vector3(0, .1, -.1) });

  // Lüfter links hinten
  const fluegel = bildpaar(256, 256, (g, b, h, kaputt) => { g.fillStyle = '#343c4e'; g.fillRect(0, 0, b, h); g.strokeStyle = '#576178'; g.lineWidth = 6; g.strokeRect(8, 8, b - 16, h - 16); maleLuefter(g, b / 2, h / 2, 112, kaputt); });
  const flusen = malflaeche(256, 256, g => { const z = zufall(23); for (let i = 0; i < 140; i++) { g.fillStyle = `rgba(${186 + z() * 30 | 0},${172 + z() * 25 | 0},${145 + z() * 20 | 0},${.45 + z() * .5})`; const w = z() * 6.28, r = Math.sqrt(z()) * 118; g.beginPath(); g.ellipse(128 + Math.cos(w) * r, 128 + Math.sin(w) * r, 5 + z() * 17, 3 + z() * 9, z() * 3, 0, 7); g.fill(); } });
  const luefterOben = bemalt(rund(2.7, 2.7, .3), fluegel.gut, .385), staub = bemalt(rund(2.7, 2.7, .3), flusen, .4, { transparent: true });
  nimm('luefter', [-3.6, .32, M - 1.8], mitUmriss(new THREE.Mesh(koerper(rund(2.8, 2.8, .34), .38, .05), farbe(F.dunkel))), luefterOben, staub);

  // Arbeitsspeicher rechts hinten, liegt flach
  const speicher = bildpaar(360, 150, (g, b, h, kaputt) => {
    g.fillStyle = '#2f7f78'; g.fillRect(0, 0, b, h); g.fillStyle = '#23283a'; for (let i = 0; i < 4; i++) g.fillRect(20 + i * 84 + (i > 1 ? 8 : 0), 22, 62, 66);
    for (let x = 12; x < b - 10; x += 13) { g.fillStyle = kaputt ? ['#8a5530', '#6f4022', '#a06a3c'][x % 3] : '#e3b95c'; g.fillRect(x, h - 34, 8, 34); }
    if (kaputt) { const z = zufall(8); for (let i = 0; i < 60; i++) { g.fillStyle = `rgba(${130 + z() * 40 | 0},${70 + z() * 30 | 0},36,.7)`; g.beginPath(); g.arc(z() * b, h - z() * 52, 3 + z() * 8, 0, 7); g.fill(); } }
  });
  const speicherOben = bemalt(rund(3.4, 1.42, .06), speicher.gut, .165);
  nimm('arbeitsspeicher', [3.2, .36, M - 2.35], kiste(3.5, .16, 1.5, F.platine), speicherOben, kiste(.2, .26, 1.1, F.metall, -1.9, 0, 0), kiste(.2, .26, 1.1, F.metall, 1.9, 0, 0));

  // Tastatur mit Handauflage
  const tasten = bildpaar(1140, 740, (g, b, h, kaputt) => {
    g.fillStyle = '#3d5a80'; g.fillRect(0, 0, b, h); g.fillStyle = '#23324a'; g.beginPath(); g.roundRect(46, 34, b - 92, 420, 16); g.fill();
    const weg = kaputt ? ['1-3', '2-5', '3-8', '1-4'] : []; let y = 48;
    [[14, 44], [13, 70], [13, 70], [12, 70], [12, 70], [8, 66]].forEach(([n, hoch], reihe) => {
      const breit = reihe === 5 ? [1, 1, 1, 5.4, 1, 1, 1, 1] : Array(n).fill(1), summe = breit.reduce((a, c) => a + c, 0); let x = 60;
      breit.forEach((m, i) => { const w = (b - 120) * m / summe; if (!weg.includes(`${reihe}-${i}`)) { g.fillStyle = '#151a2b'; g.beginPath(); g.roundRect(x + 2, y, w - 6, hoch - 4, 9); g.fill(); g.fillStyle = reihe === 0 && (i === 0 || i === n - 1) || reihe === 3 && i === n - 1 || reihe === 5 && i > 5 ? '#d87b3a' : '#ece1cb'; g.beginPath(); g.roundRect(x + 5, y + 2, w - 12, hoch - 13, 7); g.fill(); } else { g.fillStyle = '#6b7689'; g.fillRect(x + w / 2 - 10, y + hoch / 2 - 10, 20, 16); } x += w; });
      y += hoch;
    });
    g.fillStyle = '#334d70'; g.strokeStyle = '#23324a'; g.lineWidth = 5; g.beginPath(); g.roundRect(b / 2 - 170, 492, 340, 212, 16); g.fill(); g.stroke();
    g.fillStyle = 'rgba(255,255,255,.06)'; g.beginPath(); g.moveTo(760, 0); g.lineTo(980, 0); g.lineTo(640, h); g.lineTo(420, h); g.fill();
    if (!kaputt) return;
    // Eingetrockneter Kaffee
    const z = zufall(14); for (const [x, yy, r] of [[380, 190, 120], [520, 300, 90], [700, 330, 60], [300, 330, 46]]) { g.fillStyle = 'rgba(96,56,28,.42)'; g.strokeStyle = 'rgba(70,38,18,.7)'; g.lineWidth = 6; g.beginPath(); for (let k = 0; k <= 20; k++) { const w = k / 20 * 6.283, s = r * (.86 + z() * .2); g.lineTo(x + Math.cos(w) * s, yy + Math.sin(w) * s * .8); } g.closePath(); g.fill(); g.stroke(); }
  });
  const tastenOben = bemalt(rund(B - .3, T - .3, .4), tasten.gut, .165);
  nimm('tastatur', [0, .97, M], mitUmriss(new THREE.Mesh(koerper(rund(B - .16, T - .16, .44), .16, .04), farbe(BLAU))), tastenOben);

  schraube('v1', [-4.9, .72, M - .5]); schraube('v2', [-2.3, .72, M - 3.1]);
  let bild = '';
  return {
    gehaeuse, teile, hub: 2.4, kontakte,
    putz: { luefter: { teil: 'luefter', ort: new THREE.Vector3(0, .42, 0), gross: 3.2 } },
    ablage: {
      quer: { tastatur: [-9.1, 3.4, .46], akku: [9.1, 1.2, .48], luefter: [9, -2.6, .8], arbeitsspeicher: [9, 4.4, .9] },
      hoch: { tastatur: [-5.2, 9.7, .4], akku: [-.5, 9.7, .4], luefter: [3.1, 9.7, .66], arbeitsspeicher: [5.9, 9.7, .66] }
    },
    kante: rund(B - .1, T - .1, .45).getSpacedPoints(30).slice(1).map(p => new THREE.Vector3(p.x, 1.16, M - p.y)),
    anzeige(art, takt) { const neu = art + takt; if (neu === bild) return; bild = neu; maleAnzeige(ag, 1040, 640, art, takt, null); schirm.needsUpdate = true; },
    zustand(b) { zeigeBild(akkuOben, akkuBild, b('akku')); zeigeBild(luefterOben, fluegel, b('luefter')); staub.visible = b('luefter') === 'staub'; zeigeBild(speicherOben, speicher, b('arbeitsspeicher')); zeigeBild(tastenOben, tasten, b('tastatur')); },
    putze(anteil) { staub.material.opacity = Math.max(0, 1 - anteil); }
  };
}
