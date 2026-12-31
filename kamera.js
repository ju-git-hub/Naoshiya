// Die Fotokamera: Metall mit blauem Leder. Sie liegt auf dem Rücken, das Objektiv schaut nach oben.
import * as THREE from './three.module.min.js';
import { F, farbe, rund, kreis, koerper, bemalt, mitUmriss, kiste, scheibe, malflaeche, platinenBild, zufall, maleMetall, maleRuss, teilekasten, bildpaar, zeigeBild } from './formen.js';

const SILBER = 0xc9c0b2;
export function baueKamera() {
  const B = 12, H = 7.6, HOCH = 1.7, OX = .5, OZ = .5, gehaeuse = new THREE.Group(), { teile, nimm, schraube } = teilekasten();
  const ring = rund(B, H, .8); ring.holes.push(rund(B - .5, H - .5, .58));
  const sockel = mitUmriss(new THREE.Mesh(koerper(rund(B, H, .8), .3, .05), farbe(F.blauDunkel))), wand = mitUmriss(new THREE.Mesh(koerper(ring, HOCH - .3, .05), farbe(SILBER))); wand.position.y = .3;
  gehaeuse.add(sockel, wand, bemalt(rund(B - .5, H - .5, .58), platinenBild(1150, 710, 37, () => false), .32), kiste(.9, .16, .9, F.dunkel, 4.9, .33, 1), kiste(1, .16, .7, F.metall, 4.2, .33, 2.9), kiste(.7, .2, .7, F.dunkel, -1.9, .33, -2.9));
  // Oben an der Kamera: Räder, Auslöser und Blitzschuh, an der Seite die Ösen
  const hinten = -H / 2; gehaeuse.add(kiste(1.7, 1.1, .5, SILBER, -4.2, .4, hinten - .25), kiste(1.4, .9, .4, F.metall, -2.1, .5, hinten - .2), kiste(.7, .7, .55, F.orange, -5.6, .6, hinten + .1), kiste(1.9, .9, .28, F.dunkel, 1, .45, hinten - .15), kiste(1.5, 1, .45, SILBER, 3.8, .4, hinten - .22));
  for (const x of [-1, 1]) { const o = mitUmriss(new THREE.Mesh(new THREE.TorusGeometry(.3, .09, 8, 20), farbe(F.metall)), .025); o.rotation.x = Math.PI / 2; o.position.set(x * (B / 2 + .28), .9, -2.4); gehaeuse.add(o); }
  const lampe = new THREE.Mesh(new THREE.SphereGeometry(.15, 12, 8), new THREE.MeshBasicMaterial({ color: 0x5b4a3c })); lampe.position.set(5.1, HOCH - .6, H / 2 + .02); gehaeuse.add(lampe);

  // Akku links im Griff
  const akkuBild = bildpaar(260, 440, (g, b, h, kaputt) => {
    g.fillStyle = '#3f4658'; g.fillRect(0, 0, b, h); g.fillStyle = '#f2913d'; g.fillRect(0, 92, b, 10); g.fillStyle = '#d7dbe4'; g.font = '600 40px "Segoe UI", sans-serif'; g.fillText('Akku', 28, 164); g.font = '400 27px "Segoe UI", sans-serif'; g.fillText('3,9 Volt', 28, 202);
    if (!kaputt) return; const v = g.createRadialGradient(120, 270, 8, 130, 270, 190); v.addColorStop(0, 'rgba(200,208,226,.6)'); v.addColorStop(.5, 'rgba(120,132,156,.2)'); v.addColorStop(1, 'rgba(10,14,24,.55)'); g.fillStyle = v; g.fillRect(0, 102, b, h);
    g.strokeStyle = '#1c2230'; g.lineWidth = 6; g.lineCap = 'round'; for (const [x, y, k] of [[8, 150, 60], [252, 190, -60], [10, 390, 56], [250, 410, -70]]) { g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + k * .4, y + 30, x + k, y + 24); g.stroke(); }
  });
  const akkuOben = bemalt(rund(2.4, 4.2, .16), akkuBild.gut, .705), kontakte = [-.65, .65].map(x => kiste(.55, .06, .45, F.gold, x, .7, -1.7, .03));
  const akku = nimm('akku', [-4.1, .33, .9], mitUmriss(new THREE.Mesh(koerper(rund(2.6, 4.4, .2), .7, .07), farbe(F.dunkel))), akkuOben, ...kontakte);
  akku.add(nimm('stecker', [0, .2, -2.85], kiste(.36, .05, .7, F.orange, 0, .06, .4, .02), kiste(.95, .3, .6, F.dunkel, 0, 0, -.1)));
  Object.assign(teile.stecker, { eltern: 'akku', klein: true, griff: new THREE.Vector3(0, .15, -.1) });

  // Verschluss mit sechs Lamellen
  const lamellen = bildpaar(400, 400, (g, b, h, kaputt) => {
    maleMetall(g, b, h, '#8b939d'); g.fillStyle = '#1b2130'; g.beginPath(); g.arc(200, 200, 160, 0, 7); g.fill();
    for (let i = 0; i < 6; i++) { g.save(); g.translate(200, 200); g.rotate(i / 6 * 6.283 + (kaputt && i === 1 ? .32 : kaputt && i === 2 ? -.2 : 0)); g.fillStyle = i % 2 ? '#5d687e' : '#6b768c'; g.strokeStyle = '#11151f'; g.lineWidth = 5; g.beginPath(); g.moveTo(34, -20); g.quadraticCurveTo(120, -70, 156, -10); g.quadraticCurveTo(140, 70, 70, 128); g.quadraticCurveTo(70, 60, 34, 20); g.closePath(); g.fill(); g.stroke(); if (kaputt && (i === 1 || i === 2)) { g.strokeStyle = '#e9edf3'; g.lineWidth = 5; g.beginPath(); g.moveTo(60, 0); g.lineTo(96, 18); g.lineTo(88, 44); g.lineTo(124, 52); g.stroke(); } g.restore(); }
    g.fillStyle = '#05070c'; g.beginPath(); if (kaputt) { g.moveTo(170, 176); g.lineTo(262, 150); g.lineTo(244, 226); g.lineTo(196, 236); } else for (let i = 0; i < 6; i++) g.lineTo(200 + Math.cos(i / 6 * 6.283) * 36, 200 + Math.sin(i / 6 * 6.283) * 36); g.fill();
  });
  const lamellenOben = bemalt(kreis(2.16), lamellen.gut, .505);
  nimm('verschluss', [OX, .34, OZ], scheibe(2.2, .5, F.dunkel), lamellenOben, kiste(.7, .12, .7, F.grau, -1.75, 0, -1.75), kiste(.7, .12, .7, F.grau, 1.75, 0, 1.75));

  // Blitz rechts oben, mit dem kleinen Speicher daneben
  const roehre = bildpaar(260, 160, (g, b, h, kaputt) => { g.fillStyle = '#e9edf2'; g.fillRect(0, 0, b, h); g.strokeStyle = '#b7bfca'; g.lineWidth = 4; for (let x = 12; x < b; x += 20) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); } g.fillStyle = '#fff7df'; g.strokeStyle = '#8b939d'; g.beginPath(); g.roundRect(26, 60, b - 52, 40, 20); g.fill(); g.stroke(); if (kaputt) { maleRuss(g, 150, 76, 120); maleRuss(g, 70, 90, 80); } g.strokeStyle = '#23283a'; g.lineWidth = 10; g.strokeRect(5, 5, b - 10, h - 10); });
  const roehreOben = bemalt(rund(2.5, 1.5, .1), roehre.gut, .655), speicher = mitUmriss(new THREE.Mesh(new THREE.CylinderGeometry(.32, .32, 1.5, 18).rotateZ(Math.PI / 2), farbe(F.blau)), .03); speicher.position.set(0, .32, 1.25);
  nimm('blitz', [4.1, .34, -2.35], kiste(2.6, .65, 1.6, F.dunkel), roehreOben, speicher, kiste(.6, .1, .6, F.grau, -1.55, 0, .3));

  // Vorderseite: oben Metall mit Fenstern, unten Leder, in der Mitte die Fassung
  const front = malflaeche(1180, 740, (g, b, h) => {
    const z = zufall(5); g.fillStyle = '#34537c'; g.fillRect(0, 0, b, h); for (let i = 0; i < 2600; i++) { g.fillStyle = i % 2 ? 'rgba(20,34,58,.35)' : 'rgba(120,150,190,.2)'; g.beginPath(); g.arc(z() * b, 200 + z() * 480, 2 + z() * 3, 0, 7); g.fill(); }
    g.save(); g.beginPath(); g.rect(0, 0, b, 200); g.rect(0, 682, b, 58); g.clip(); maleMetall(g, b, h, '#cfc6b7'); g.restore(); g.strokeStyle = '#151a2b'; g.lineWidth = 5; for (const y of [200, 682]) { g.beginPath(); g.moveTo(0, y); g.lineTo(b, y); g.stroke(); }
    g.fillStyle = '#10141f'; g.beginPath(); g.roundRect(110, 40, 190, 124, 12); g.fill(); g.fillStyle = '#6d5b44'; g.fillRect(148, 66, 112, 72); g.fillStyle = 'rgba(255,255,255,.3)'; g.fillRect(156, 72, 40, 26);
    g.fillStyle = '#f4f1e6'; g.beginPath(); g.roundRect(890, 60, 190, 74, 8); g.fill(); g.stroke(); g.strokeStyle = '#c3bca9'; g.lineWidth = 3; for (let x = 906; x < 1076; x += 14) { g.beginPath(); g.moveTo(x, 64); g.lineTo(x, 130); g.stroke(); }
    const x = 590 + OX * 100, y = 370 + OZ * 100; for (const [r, c] of [[262, '#d87b3a'], [250, '#c9c0b2'], [196, '#4c5462'], [180, '#141824']]) { g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }
  });
  nimm('deckel', [0, HOCH, 0], mitUmriss(new THREE.Mesh(koerper(rund(B, H, .8), .24, .06), farbe(SILBER))), bemalt(rund(B - .2, H - .2, .7), front, .245));

  // Objektiv
  const glas = bildpaar(360, 360, (g, b, h, kaputt) => {
    g.fillStyle = '#151923'; g.fillRect(0, 0, b, h); const v = g.createRadialGradient(140, 130, 10, 180, 180, 130); v.addColorStop(0, '#c9d6ea'); v.addColorStop(.35, '#5a6f9c'); v.addColorStop(.75, '#4a3b5c'); v.addColorStop(1, '#1a1d2c'); g.fillStyle = v; g.beginPath(); g.arc(180, 180, 128, 0, 7); g.fill();
    g.strokeStyle = '#3a4152'; g.lineWidth = 8; for (const r of [132, 156]) { g.beginPath(); g.arc(180, 180, r, 0, 7); g.stroke(); } g.fillStyle = 'rgba(255,240,214,.75)'; g.beginPath(); g.ellipse(134, 124, 34, 18, -.7, 0, 7); g.fill(); g.fillStyle = 'rgba(216,123,58,.45)'; g.beginPath(); g.ellipse(222, 236, 40, 20, -.7, 0, 7); g.fill();
    if (!kaputt) return; g.strokeStyle = 'rgba(240,244,250,.95)'; g.lineCap = 'round'; const z = zufall(18); for (let i = 0; i < 15; i++) { g.lineWidth = 2 + z() * 4; const x = 90 + z() * 150, y = 90 + z() * 150; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 24 + z() * 60, y + (z() - .3) * 70); g.stroke(); }
  });
  const flusen = malflaeche(300, 300, g => { const z = zufall(33); for (let i = 0; i < 150; i++) { const w = z() * 6.283, r = Math.sqrt(z()) * 138; g.fillStyle = `rgba(${200 + z() * 30 | 0},${188 + z() * 25 | 0},${164 + z() * 20 | 0},${.4 + z() * .5})`; g.beginPath(); g.ellipse(150 + Math.cos(w) * r, 150 + Math.sin(w) * r, 4 + z() * 13, 2 + z() * 8, z() * 3, 0, 7); g.fill(); } });
  const glasOben = bemalt(kreis(2.05), glas.gut, 1.905), staub = bemalt(kreis(1.7), flusen, 1.92, { transparent: true }), rillen = new THREE.Group();
  for (let i = 0; i < 40; i++) { const w = i / 40 * 6.283, k = new THREE.Mesh(new THREE.BoxGeometry(.1, .5, .18), farbe(0x4c5462)); k.position.set(Math.cos(w) * 2.42, 1.05, Math.sin(w) * 2.42); k.rotation.y = -w; rillen.add(k); }
  nimm('objektiv', [OX, HOCH + .24, OZ], scheibe(2.5, .6, SILBER), scheibe(2.52, .12, F.orange, 0, .6), scheibe(2.4, .66, F.dunkel, 0, .72), rillen, scheibe(2.25, .5, SILBER, 0, 1.4), glasOben, staub);

  schraube('c1', [-5.3, HOCH + .24, 3.2]); schraube('c2', [5.3, HOCH + .24, 3.2]); schraube('v1', [OX - 1.75, .48, OZ - 1.75]); schraube('v2', [OX + 1.75, .48, OZ + 1.75]); schraube('z1', [2.5, .46, -2.05]);
  return {
    gehaeuse, teile, hub: 2.8, kontakte,
    putz: { objektiv: { teil: 'objektiv', ort: new THREE.Vector3(0, 1.95, 0), gross: 4.4 } },
    ablage: {
      quer: { deckel: [-9.3, -3, .45], akku: [-9.2, 2.6, .9], objektiv: [9.2, -4.4, .75], verschluss: [9.2, .2, .8], blitz: [9.2, 4.4, .95] },
      hoch: { deckel: [-5, -7.8, .5], akku: [-3.6, 7.6, .85], objektiv: [5.6, -7.8, .72], verschluss: [.9, -7.8, .72], blitz: [2.4, 7.4, .95] }
    },
    anzeige(art) { lampe.material.color.set(art === 'aus' ? 0x5b4a3c : 0xffb060); },
    zustand(b) { zeigeBild(akkuOben, akkuBild, b('akku')); zeigeBild(lamellenOben, lamellen, b('verschluss')); zeigeBild(roehreOben, roehre, b('blitz')); zeigeBild(glasOben, glas, b('objektiv')); staub.visible = b('objektiv') === 'staub'; },
    putze(anteil) { staub.material.opacity = Math.max(0, 1 - anteil); }
  };
}
