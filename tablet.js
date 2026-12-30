// Das Tablet: graues Gehäuse, grosser Akku, Flachkabel und Lautsprecher.
import * as THREE from './three.module.min.js';
import { F, farbe, rund, vieleck, koerper, bemalt, mitUmriss, kiste, platinenBild, malflaeche, maleAnzeige, maleMetall, teilekasten, bildpaar, zeigeBild } from './formen.js';

export function baueTablet() {
  const B = 10.4, H = 14.6, gehaeuse = new THREE.Group(), { teile, nimm, schraube } = teilekasten();
  const ring = rund(B, H, .9); ring.holes.push(rund(B - .5, H - .5, .68));
  const wand = mitUmriss(new THREE.Mesh(koerper(ring, .72, .06), farbe(0xb4b2ab))); wand.position.y = .02;
  const boden = mitUmriss(new THREE.Mesh(koerper(rund(B - .06, H - .06, .88), .16, .03), farbe(0x85847f)));
  const innen = bemalt(rund(B - .5, H - .5, .68), malflaeche(500, 710, (g, b, h) => {
    g.fillStyle = '#9a9a96'; g.fillRect(0, 0, b, h); g.strokeStyle = '#5d6068'; g.lineWidth = 4; g.fillStyle = '#82837f';
    for (const [x, y, w, k] of [[14, 14, 472, 176], [14, 204, 372, 386], [400, 204, 86, 386], [14, 604, 472, 92]]) { g.beginPath(); g.roundRect(x, y, w, k, 14); g.fill(); g.stroke(); }
  }), .17);
  gehaeuse.add(wand, boden, innen);
  for (const x of [-1.6, 1.6]) gehaeuse.add(kiste(1, .2, .1, 0x3a3f4c, x, .3, H / 2 - .02, .02));

  // Hauptplatine oben, bleibt drin
  const l = vieleck([[-4.6, 6.9], [4.6, 6.9], [4.6, 3.5], [1, 3.5], [1, 4.4], [-4.6, 4.4]]);
  const platine = mitUmriss(new THREE.Mesh(koerper(l, .12, .02), farbe(F.platine)), .03); platine.position.y = .2;
  gehaeuse.add(platine, bemalt(l, platinenBild(900, 340, 7, () => false), .325), kiste(1.3, .2, 1.3, F.dunkel, -2.9, .32, -5.7), kiste(1, .18, 1, F.metall, -1.1, .32, -5.8), kiste(.9, .16, .9, F.dunkel, .5, .32, -5.6), kiste(1.2, .3, 1.2, F.dunkel, -4, .2, -3.6));
  gehaeuse.add(kiste(2.4, .14, 1, F.platine, -2.6, .2, 6.2), kiste(1, .2, .7, F.metall, -2.6, .32, 6.4)); // kleine Buchse unten

  // Akku mit zwei Zellen
  const akkuBild = bildpaar(512, 580, (g, b, h, kaputt) => {
    g.fillStyle = '#3f4658'; g.fillRect(0, 0, b, h); g.fillStyle = '#f2913d'; g.fillRect(0, 84, b, 12); g.fillStyle = '#23283a'; g.fillRect(b / 2 - 4, 96, 8, h);
    g.fillStyle = '#d7dbe4'; g.font = '600 38px "Segoe UI", sans-serif'; g.fillText('Akku', 28, 160); g.font = '400 24px "Segoe UI", sans-serif'; g.fillText('3,9 Volt', 28, 196);
    if (!kaputt) { g.fillStyle = 'rgba(255,255,255,.07)'; for (const x of [0, 256]) { g.beginPath(); g.moveTo(x + 130, 96); g.lineTo(x + 210, 96); g.lineTo(x + 90, h); g.lineTo(x + 10, h); g.fill(); } return; }
    for (const m of [128, 384]) {
      const v = g.createRadialGradient(m - 10, 360, 10, m, 350, 200); v.addColorStop(0, 'rgba(200,208,226,.55)'); v.addColorStop(.5, 'rgba(120,132,156,.2)'); v.addColorStop(1, 'rgba(10,14,24,.5)'); g.fillStyle = v; g.fillRect(m - 124, 100, 248, h - 100); g.lineCap = 'round';
      for (const [w, s] of [[0, 1], [1, .8], [2.2, 1], [3.1, .9], [4.1, 1], [5.3, .8]]) { g.strokeStyle = '#1c2230'; g.lineWidth = 6; g.beginPath(); g.moveTo(m + Math.cos(w) * 118, 350 + Math.sin(w) * 200); g.quadraticCurveTo(m + Math.cos(w + .2) * 90, 350 + Math.sin(w + .2) * 150, m + Math.cos(w) * 70 * s, 350 + Math.sin(w) * 110 * s); g.stroke(); }
    }
  });
  const akkuOben = bemalt(rund(7.2, 7.6, .2), akkuBild.gut, .425), kontakte = [-2.4, -.6].map(x => kiste(.62, .06, .5, F.gold, x, .42, -3.3, .03));
  const akku = nimm('akku', [-1.05, .18, 1], mitUmriss(new THREE.Mesh(koerper(rund(7.4, 7.8, .25), .42, .08), farbe(F.dunkel))), akkuOben, ...kontakte);
  akku.add(nimm('stecker', [2.6, .2, -4.4], kiste(.42, .05, 1.1, F.orange, 0, .03, .55, .02), kiste(.95, .24, .75, F.dunkel, 0, 0, -.1)));
  Object.assign(teile.stecker, { eltern: 'akku', klein: true, griff: new THREE.Vector3(0, .1, -.1) });

  // Flachkabel rechts neben dem Akku
  const band = bildpaar(96, 860, (g, b, h, kaputt) => {
    g.fillStyle = '#d87b3a'; g.fillRect(0, 0, b, h); g.strokeStyle = '#a9571f'; g.lineWidth = 3; for (let x = 14; x < b; x += 17) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); }
    if (!kaputt) return;
    // Quer eingerissen
    g.fillStyle = '#4a3a34'; g.beginPath(); g.moveTo(b, 390); g.lineTo(60, 404); g.lineTo(70, 420); g.lineTo(28, 428); g.lineTo(44, 446); g.lineTo(12, 452); g.lineTo(52, 462); g.lineTo(66, 446); g.lineTo(b, 440); g.fill();
    g.strokeStyle = '#f3c08a'; g.lineWidth = 4; g.beginPath(); g.moveTo(b, 386); g.lineTo(58, 400); g.moveTo(26, 424); g.lineTo(8, 450); g.stroke();
  });
  const bandOben = bemalt(rund(.84, 8.3, .05), band.gut, .07);
  nimm('flachkabel', [3.75, .36, .45], kiste(.9, .06, 8.4, F.orange, 0, 0, 0, .025), bandOben, kiste(1.15, .2, .6, F.dunkel, 0, 0, -4.1), kiste(1.15, .2, .6, F.dunkel, 0, 0, 4.1));
  Object.assign(teile.flachkabel, { klein: true, griff: new THREE.Vector3(0, .1, -4.1) });

  // Lautsprecher unten rechts
  const klang = bildpaar(320, 130, (g, b, h, kaputt) => {
    g.fillStyle = '#2f3542'; g.fillRect(0, 0, b, h); g.strokeStyle = '#565f73'; g.lineWidth = 5; g.strokeRect(8, 8, b - 16, h - 16);
    g.fillStyle = '#171b27'; g.beginPath(); g.ellipse(b / 2, h / 2, 92, 48, 0, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#434c60'; g.beginPath(); g.ellipse(b / 2, h / 2, 64, 32, 0, 0, 7); g.fill(); g.fillStyle = '#6a7489'; g.beginPath(); g.ellipse(b / 2, h / 2, 24, 13, 0, 0, 7); g.fill();
    if (!kaputt) return;
    g.fillStyle = '#0b0d14'; g.beginPath(); g.moveTo(108, 40); g.lineTo(150, 58); g.lineTo(172, 44); g.lineTo(200, 74); g.lineTo(224, 80); g.lineTo(190, 88); g.lineTo(160, 72); g.lineTo(140, 76); g.fill(); g.strokeStyle = '#d7dbe4'; g.lineWidth = 3; g.stroke();
  });
  const klangOben = bemalt(rund(3, 1.2, .12), klang.gut, .425);
  nimm('lautsprecher', [2.5, .2, 6.1], mitUmriss(new THREE.Mesh(koerper(rund(3.1, 1.3, .16), .42, .05), farbe(F.dunkel))), klangOben, kiste(.5, .1, .5, F.grau, -1.75, .06, 0), kiste(.5, .1, .5, F.grau, 1.75, .06, 0));

  // Metallplatte über den Steckern
  const plOben = bemalt(rund(3.9, 2.1, .12), malflaeche(390, 210, (g, b, h) => { maleMetall(g, b, h); g.strokeStyle = '#737b87'; g.lineWidth = 5; g.strokeRect(70, 34, b - 140, h - 68); }), .085);
  nimm('platte', [2.65, .66, -4.1], mitUmriss(new THREE.Mesh(koerper(rund(4, 2.2, .15), .08, .015), farbe(F.metall)), .035), plOben);

  // Bildschirm
  const flaeche = document.createElement('canvas'); flaeche.width = 740; flaeche.height = 1040;
  const ag = flaeche.getContext('2d'), schirm = new THREE.CanvasTexture(flaeche); schirm.colorSpace = THREE.SRGBColorSpace; schirm.anisotropy = 4;
  nimm('bildschirm', [0, .74, 0], mitUmriss(new THREE.Mesh(koerper(rund(B - .12, H - .12, .85), .16, .05), farbe(0x1c2130))), bemalt(rund(B - .3, H - .3, .77), schirm, .165));

  schraube('p1', [.95, .75, -4.1]); schraube('p2', [4.35, .75, -4.1]); schraube('l1', [.75, .3, 6.1]); schraube('l2', [4.25, .3, 6.1]);

  let bild = '';
  return {
    gehaeuse, teile, hub: 2.2, kontakte,
    ablage: {
      quer: { bildschirm: [-8.9, -1, .62], platte: [7.9, -6, .85], akku: [8, -1.4, .62], flachkabel: [11.2, -1.4, .7], lautsprecher: [8.4, 4.4, .95] },
      hoch: { bildschirm: [-6.55, -1, .28], platte: [6.65, -6.6, .64], akku: [6.65, -2.6, .36], flachkabel: [6.65, 2.4, .4], lautsprecher: [6.65, 6, .62] }
    },
    kante: rund(B, H, .9).getSpacedPoints(30).slice(1).map(p => new THREE.Vector3(p.x, .8, -p.y)),
    anzeige(art, takt, gesprungen) {
      const neu = [art, takt, gesprungen].join(); if (neu === bild) return; bild = neu;
      maleAnzeige(ag, 740, 1040, art, takt, gesprungen); schirm.needsUpdate = true;
    },
    zustand(b) { zeigeBild(akkuOben, akkuBild, b('akku')); zeigeBild(bandOben, band, b('flachkabel')); zeigeBild(klangOben, klang, b('lautsprecher')); }
  };
}