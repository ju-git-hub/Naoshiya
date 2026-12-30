// Das Handy: Gehäuse und Teile, im Code gebaut.
import * as THREE from './three.module.min.js';
import { TINTE, F, farbe, rund, vieleck, koerper, bemalt, mitUmriss, kiste, malflaeche, zufall, platinenBild, maleAnzeige, teilekasten } from './formen.js';

// `teile`: lose Teile mit ihrem Platz im Handy (heim). Alles Feste steckt in `gehaeuse`.
export function baueHandy() {
  const B = 7.2, H = 14.8, gehaeuse = new THREE.Group();
  const { teile, nimm, schraube } = teilekasten();

  // Gehäuse: Wanne mit Rand
  const ring = rund(B, H, 1.05); ring.holes.push(rund(B - .5, H - .5, .82));
  const wand = mitUmriss(new THREE.Mesh(koerper(ring, .8, .06), farbe(F.blau))); wand.position.y = .02;
  const boden = mitUmriss(new THREE.Mesh(koerper(rund(B - .06, H - .06, 1.02), .16, .03), farbe(F.blauDunkel)));
  const innen = bemalt(rund(B - .5, H - .5, .82), malflaeche(360, 740, (g, b, h) => {
    g.fillStyle = '#7f8791'; g.fillRect(0, 0, b, h); g.strokeStyle = '#4c5462'; g.lineWidth = 4;
    for (const [x, y, w, k] of [[14, 16, 332, 160], [14, 192, 196, 392], [222, 192, 124, 392], [14, 600, 332, 124]]) { g.fillStyle = '#666e7a'; g.beginPath(); g.roundRect(x, y, w, k, 14); g.fill(); g.stroke(); }
  }), .17);
  gehaeuse.add(wand, boden, innen);
  gehaeuse.add(kiste(.14, .24, 1.5, F.blauDunkel, B / 2 + .03, .3, -2.4, .03), kiste(.14, .24, .8, F.blauDunkel, -B / 2 - .03, .3, -3.6, .03), kiste(.14, .24, .8, F.blauDunkel, -B / 2 - .03, .3, -2.5, .03));
  // Unterkante: Buchse und Lautsprecherlöcher
  const unten = H / 2, loch = mitUmriss(new THREE.Mesh(koerper(rund(1.25, .4, .19), .06, .01), farbe(0x10131c)), .05);
  loch.rotation.x = Math.PI / 2; loch.position.set(0, .42, unten - .02); gehaeuse.add(loch);
  for (const s of [-1, 1]) for (let i = 0; i < 4; i++) { const l = new THREE.Mesh(new THREE.CircleGeometry(.075, 10), new THREE.MeshBasicMaterial({ color: TINTE })); l.position.set(s * (1.75 + i * .27), .42, unten + .012); gehaeuse.add(l); }
  // Schmutz an der Buchse, Farbe je nach Art
  const schmutz = new THREE.Group(), zs = zufall(21);
  for (let i = 0; i < 34; i++) {
    const m = new THREE.Mesh(new THREE.IcosahedronGeometry(.04 + zs() * .085, 0), farbe(F.staub));
    m.position.set((zs() - .5) * 1.5, .42 + (zs() - .5) * .5, unten + .03 + zs() * .05); schmutz.add(m);
  }
  gehaeuse.add(schmutz);
  // Kamera
  gehaeuse.add(kiste(1.5, .3, 2.3, F.dunkel, -2.25, .17, -5.55));

  // Hauptplatine, bleibt drin
  const l = vieleck([[-1.3, 6.95], [3.2, 6.95], [3.2, -4.2], [1, -4.2], [1, 3.6], [-3.1, 3.6], [-3.1, 4.1], [-1.3, 4.1]]);
  const platine = mitUmriss(new THREE.Mesh(koerper(l, .12, .02), farbe(F.platine)), .03); platine.position.y = .2;
  const platinenflaeche = bemalt(l, platinenBild(512, 900, 4, () => false), .325);
  gehaeuse.add(platine, platinenflaeche, kiste(1.1, .2, 1.1, F.dunkel, 2.2, .32, 1.2), kiste(1.2, .18, .9, F.metall, 2.1, .32, -6), kiste(.8, .16, 1.3, F.dunkel, 2.2, .32, 3.1), kiste(.7, .2, .4, F.gold, 1.5, .32, -.35));

  // Chip mit Beinchen und Russ
  const beinchen = new THREE.Group();
  for (let i = 0; i < 6; i++) for (const s of [-1, 1]) {
    const a = kiste(.09, .06, .2, F.metall, -.55 + i * .22, 0, s * .78, 0), b = kiste(.2, .06, .09, F.metall, s * .78, 0, -.55 + i * .22, 0); beinchen.add(a, b);
  }
  const chipKoerper = kiste(1.4, .24, 1.4, F.dunkel), chipBild = art => malflaeche(128, 128, g => {
    g.fillStyle = art ? '#4a3026' : '#3a4152'; g.fillRect(0, 0, 128, 128);
    if (art) { const z = zufall(8); for (let i = 0; i < 26; i++) { g.fillStyle = ['#1a1210', '#6d3d22', '#2a1a14'][i % 3]; g.beginPath(); g.arc(64 + (z() - .5) * 90, 64 + (z() - .5) * 90, 5 + z() * 17, 0, 7); g.fill(); } }
    else { g.strokeStyle = '#8b96ab'; g.lineWidth = 4; g.beginPath(); g.arc(24, 24, 7, 0, 7); g.stroke(); g.fillStyle = '#8b96ab'; g.fillRect(40, 58, 52, 5); g.fillRect(40, 72, 34, 5); }
  });
  const chipBilder = { gut: chipBild(false), defekt: chipBild(true) };
  const chipOben = bemalt(rund(1.34, 1.34, .05), chipBilder.gut, .245);
  nimm('chip', [.75, .33, -5.1], chipKoerper, chipOben, beinchen); teile.chip.auf = .06;
  const russ = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 3.6).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, map: malflaeche(128, 128, g => { const v = g.createRadialGradient(64, 64, 14, 64, 64, 62); v.addColorStop(0, 'rgba(20,12,8,.95)'); v.addColorStop(1, 'rgba(20,12,8,0)'); g.fillStyle = v; g.fillRect(0, 0, 128, 128); }) }));
  russ.position.set(.75, .335, -5.1); gehaeuse.add(russ);

  // Akku mit Kontakten, Lasche und Stecker
  const akkuBild = gewoelbt => malflaeche(256, 548, (g, b, h) => {
    g.fillStyle = '#3a4152'; g.fillRect(0, 0, b, h); g.fillStyle = '#f2913d'; g.fillRect(0, 96, b, 14);
    g.fillStyle = '#d7dbe4'; g.font = '600 40px "Segoe UI", sans-serif'; g.fillText('Akku', 28, 176); g.font = '400 26px "Segoe UI", sans-serif'; g.fillText('3,9 Volt', 28, 214);
    if (!gewoelbt) { g.fillStyle = 'rgba(255,255,255,.07)'; g.beginPath(); g.moveTo(150, 0); g.lineTo(230, 0); g.lineTo(70, h); g.lineTo(-10, h); g.fill(); return; }
    // Aufgeblht: Glanz in der Mitte, dunkle Falten vom Rand her
    const v = g.createRadialGradient(118, 330, 10, 128, 330, 190); v.addColorStop(0, 'rgba(190,200,220,.5)'); v.addColorStop(.45, 'rgba(120,132,156,.25)'); v.addColorStop(1, 'rgba(10,14,24,.5)');
    g.fillStyle = v; g.fillRect(0, 110, b, h - 110); g.lineCap = 'round';
    for (const [x, y, mx, my, x2, y2] of [[0, 170, 40, 200, 66, 262], [b, 150, 214, 190, 196, 256], [0, 330, 34, 336, 58, 322], [b, 350, 220, 352, 200, 336], [0, 500, 44, 470, 70, 412], [b, 510, 206, 476, 188, 420], [120, h, 122, 510, 134, 470]]) {
      g.strokeStyle = '#1c2230'; g.lineWidth = 7; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(mx, my, x2, y2); g.stroke();
      g.strokeStyle = 'rgba(200,208,226,.55)'; g.lineWidth = 3; g.beginPath(); g.moveTo(x, y + 8); g.quadraticCurveTo(mx, my + 8, x2, y2 + 5); g.stroke();
    }
  }), akkuBilder = { gut: akkuBild(false), defekt: akkuBild(true) };
  const akkuForm = rund(3.7, 7.7, .25), akkuKoerper = mitUmriss(new THREE.Mesh(koerper(akkuForm, .42, .08), farbe(F.dunkel)));
  const akkuOben = bemalt(rund(3.45, 7.4, .2), akkuBilder.gut, .425);
  const kontakte = [-1.05, 1.05].map(x => kiste(.62, .06, .5, F.gold, x, .42, -3.3, .03));
  const akku = nimm('akku', [-1.35, .18, .5], akkuKoerper, akkuOben, ...kontakte);
  const band = kiste(.95, .05, .42, F.orange, -.55, .03, 0, .02), steckerKopf = kiste(.75, .24, .95, F.dunkel, .2, 0, 0);
  const steckerObj = nimm('stecker', [2.75, .2, -2.6], band, steckerKopf);
  akku.add(steckerObj); Object.assign(teile.stecker, { eltern: 'akku', klein: true, griff: new THREE.Vector3(.2, .1, 0) });

  // Ladebuchse auf kleiner Platine
  const lb = vieleck([[-3.1, -.95], [3.1, -.95], [3.1, .7], [1.6, .7], [1.6, 1.05], [-1.6, 1.05], [-1.6, .7], [-3.1, .7]]);
  const lbKoerper = mitUmriss(new THREE.Mesh(koerper(lb, .12, .02), farbe(F.platine)), .03), buchseMaterial = farbe(F.metall);
  const buchse = mitUmriss(new THREE.Mesh(koerper(rund(1.35, 1.25, .12), .4, .08), buchseMaterial)); buchse.position.set(0, .1, .42);
  const rostflecken = new THREE.Group(), zr = zufall(31);
  for (let i = 0; i < 22; i++) { const m = new THREE.Mesh(new THREE.CircleGeometry(.06 + zr() * .15, 7).rotateX(-Math.PI / 2), farbe(F.rost)); m.position.set((zr() - .5) * 1.2, .506 + i * .0004, .42 + (zr() - .5) * 1.1); rostflecken.add(m); }
  nimm('ladebuchse', [0, .2, 6.05], lbKoerper, bemalt(lb, platinenBild(512, 170, 12, (x, y) => x > .36 && x < .64), .125), buchse, rostflecken, kiste(.8, .16, .5, F.dunkel, -2, .12, -.1), kiste(.5, .12, .4, F.gold, 1.4, .12, -.55));

  // Metallplatte über Hauptplatine und Stecker
  const pl = vieleck([[-1.25, 6.9], [3.15, 6.9], [3.15, -3.4], [.75, -3.4], [.75, 3.7], [-1.25, 3.7]]);
  const fenster = new THREE.Path(); fenster.absarc(2, -1, .3, 0, 7); pl.holes.push(fenster);
  const plOben = bemalt(pl, malflaeche(300, 700, (g, b, h) => {
    g.fillStyle = '#aab0b8'; g.fillRect(0, 0, b, h); g.globalAlpha = .35; const z = zufall(3); g.strokeStyle = '#e6e9ed'; g.lineWidth = 2;
    for (let i = 0; i < 60; i++) { const y = z() * h; g.beginPath(); g.moveTo(z() * b * .5, y); g.lineTo(b * (.5 + z() * .5), y - 14); g.stroke(); }
    g.globalAlpha = 1; g.strokeStyle = '#737b87'; g.lineWidth = 5; g.strokeRect(30, 40, b - 60, 170); g.strokeRect(b * .56, 260, b * .36, 380);
  }), .085);
  nimm('platte', [0, .66, 0], mitUmriss(new THREE.Mesh(koerper(pl, .08, .015), farbe(F.metall)), .035), plOben); teile.platte.griff = new THREE.Vector3(1.95, .1, -2.5);

  // Bildschirm
  const anzeige = document.createElement('canvas'); anzeige.width = 512; anzeige.height = 1060;
  const ag = anzeige.getContext('2d'), anzeigeBild = new THREE.CanvasTexture(anzeige); anzeigeBild.colorSpace = THREE.SRGBColorSpace; anzeigeBild.anisotropy = 4;
  nimm('bildschirm', [0, .8, 0], mitUmriss(new THREE.Mesh(koerper(rund(B - .12, H - .12, 1), .16, .05), farbe(0x1c2130))), bemalt(rund(B - .3, H - .3, .92), anzeigeBild, .165));

  // Schrauben: s an der Unterkante, p auf der Platte, b an der Ladebuchse
  schraube('s1', [-1.05, .42, unten], true); schraube('s2', [1.05, .42, unten], true);
  schraube('p1', [2.75, .75, -6.5]); schraube('p2', [2.75, .75, 2.9]); schraube('b1', [2.6, .33, 5.7]);

  let bild = '';
  return {
    gehaeuse, teile, hub: 2.2,
    ablage: {
      quer: { bildschirm: [-8.2, 0, .82], platte: [6, -1.8, .82], akku: [5.9, 5, .8], ladebuchse: [9.4, 6.6, .66], chip: [9.9, 3, .95] },
      hoch: { bildschirm: [-6.2, 0, .54], platte: [4.7, -4.4, .56], akku: [5.7, 1.6, .56], ladebuchse: [6.1, 6.1, .56], chip: [7.4, -1.2, .8] }
    },
    // Zum Schrauben, Putzen und Ansehen kippt das geschlossene Handy, damit man die Unterkante sieht.
    neige: (werkzeug, zu) => !zu ? 0 : werkzeug === 'lupe' ? -.55 : ['schraubenzieher', 'pinsel'].includes(werkzeug) ? -.85 : 0,
    // Punkte zum Messen (am Akku), der Buchsenpunkt und die Kante fürs Plektrum
    kontakte, putz: { ladebuchse: { ort: new THREE.Vector3(0, .42, unten), vorne: true, gross: 2.4 } },
    kante: rund(B, H, 1.05).getSpacedPoints(28).slice(1).map(p => new THREE.Vector3(p.x, .85, -p.y)),
    anzeige(art, takt, gesprungen) {
      const neu = [art, takt, gesprungen].join(); if (neu === bild) return; bild = neu;
      maleAnzeige(ag, 512, 1060, art, takt, gesprungen); anzeigeBild.needsUpdate = true;
    },
    // Zeigt den Schaden so, wie ihn die Regeln melden.
    zustand(b, r) {
      chipOben.material.map = chipBilder[b('chip') === 'defekt' ? 'defekt' : 'gut']; russ.visible = b('chip') === 'defekt';
      akkuOben.material.map = akkuBilder[b('akku') === 'defekt' ? 'defekt' : 'gut'];
      const rost = b('ladebuchse') === 'rost'; rostflecken.visible = rost; buchseMaterial.color.set(rost ? 0x9a7a5c : F.metall);
      schmutz.visible = !r.raus.includes('ladebuchse') && (rost || b('ladebuchse') === 'staub'); schmutz.children.forEach(m => m.material.color.set(rost ? F.rost : F.staub));
    },
    putze(anteil) { schmutz.children.forEach((m, i) => { m.visible = i / schmutz.children.length >= anteil; }); }
  };
}
