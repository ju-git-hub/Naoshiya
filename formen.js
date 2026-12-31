// Bausteine f#ur alle Geräte: gemalt wirkende Flächen mit dunklem Umriss.
// Masse: 1 Einheit ist etwa 1 cm beim Handy. x nach rechts, y nach oben, z zum Betrachter.
import * as THREE from './three.module.min.js';

export const TINTE = 0x151a2b;
export const F = { blau: 0x44688f, blauDunkel: 0x2d4767, grau: 0x8b939d, metall: 0xb9bec4, dunkel: 0x2a2f3b, platine: 0x2f7f78, gold: 0xd9a441, orange: 0xd87b3a, rost: 0x8a5530, staub: 0xb7a993 };

// Drei Helligkeitsstufen statt weicher Verläufe, das wirkt gemalt.
const stufen = new THREE.DataTexture(new Uint8Array([120, 120, 120, 255, 195, 195, 195, 255, 255, 255, 255, 255]), 3, 1);
stufen.needsUpdate = true;
export const farbe = (c, mehr) => new THREE.MeshToonMaterial({ color: c, gradientMap: stufen, ...mehr });

export function rund(b, h, r) {
  const s = new THREE.Shape(), x = b / 2, y = h / 2;
  s.moveTo(-x + r, -y); s.lineTo(x - r, -y); s.absarc(x - r, -y + r, r, -Math.PI / 2, 0);
  s.lineTo(x, y - r); s.absarc(x - r, y - r, r, 0, Math.PI / 2);
  s.lineTo(-x + r, y); s.absarc(-x + r, y - r, r, Math.PI / 2, Math.PI);
  s.lineTo(-x, -y + r); s.absarc(-x + r, -y + r, r, Math.PI, Math.PI * 1.5);
  return s;
}
export const vieleck = punkte => new THREE.Shape(punkte.map(([x, y]) => new THREE.Vector2(x, y)));
export const kreis = r => { const s = new THREE.Shape(); s.absarc(0, 0, r, 0, Math.PI * 2); return s; };
// Liegende Platte aus einem Umriss, Unterseite auf y = 0.
export function koerper(umriss, dicke, fase = .05) {
  const g = new THREE.ExtrudeGeometry(umriss, { depth: dicke - 2 * fase, bevelEnabled: fase > 0, bevelThickness: fase, bevelSize: fase, bevelOffset: -fase, bevelSegments: 2, curveSegments: 10 });
  g.translate(0, 0, fase); g.rotateX(-Math.PI / 2); return g;
}
// Bemalte Fläche obenauf, das Bild füllt den Umriss ganz.
export function bemalt(umriss, bild, y, mehr) {
  const g = new THREE.ShapeGeometry(umriss, 10); g.computeBoundingBox();
  const { min, max } = g.boundingBox, p = g.attributes.position, uv = g.attributes.uv;
  for (let i = 0; i < p.count; i++) uv.setXY(i, (p.getX(i) - min.x) / (max.x - min.x), (p.getY(i) - min.y) / (max.y - min.y));
  g.rotateX(-Math.PI / 2);
  const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ map: bild, ...mehr })); m.position.y = y; return m;
}
export function mitUmriss(mesh, dicke = .045) {
  mesh.geometry.computeBoundingBox();
  const b = mesh.geometry.boundingBox, mitte = b.getCenter(new THREE.Vector3()), gross = b.getSize(new THREE.Vector3());
  const u = new THREE.Mesh(mesh.geometry, new THREE.MeshBasicMaterial({ color: TINTE, side: THREE.BackSide }));
  u.scale.set(...['x', 'y', 'z'].map(a => (gross[a] + 2 * dicke) / gross[a]));
  u.position.copy(mitte).sub(mitte.clone().multiply(u.scale)); u.raycast = () => {};
  mesh.add(u); mesh.castShadow = true; return mesh;
}
export function kiste(b, h, t, c, x = 0, y = 0, z = 0, umriss = .035) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(b, h, t), farbe(c)); m.position.set(x, y + h / 2, z);
  return umriss ? mitUmriss(m, umriss) : m;
}
// Runde Scheibe, Unterseite auf y
export function scheibe(r, h, c, x = 0, y = 0, z = 0, umriss = .035) { const m = mitUmriss(new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 36), farbe(c)), umriss); m.position.set(x, y + h / 2, z); return m; }
export function malflaeche(b, h, malen) {
  const c = document.createElement('canvas'); c.width = b; c.height = h; const g = c.getContext('2d'); malen(g, b, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}
export function zufall(s) { return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }

export function platinenBild(b, h, saat, frei) {
  return malflaeche(b, h, g => {
    const z = zufall(saat); g.fillStyle = '#2f7f78'; g.fillRect(0, 0, b, h);
    g.lineWidth = 3; g.strokeStyle = '#6fae8d';
    for (let i = 0; i < 26; i++) {
      let x = z() * b, y = z() * h; g.beginPath(); g.moveTo(x, y);
      for (let k = 0; k < 3; k++) { if (k % 2) x += (z() - .5) * 220; else y += (z() - .5) * 220; g.lineTo(x, y); }
      g.stroke(); g.fillStyle = '#d9b45a'; g.beginPath(); g.arc(x, y, 6, 0, 7); g.fill();
    }
    for (let i = 0; i < 34; i++) {
      const x = z() * b, y = z() * h, w = 14 + z() * 22; if (frei(x / b, y / h)) continue;
      g.fillStyle = ['#d8a06a', '#e8dcc0', '#2b303c'][i % 3]; g.strokeStyle = '#17202c'; g.lineWidth = 3;
      g.fillRect(x, y, w, 13); g.strokeRect(x, y, w, 13);
    }
  });
}

// --- Anzeige auf dem Bildschirm ---
const SPRUNG = (() => {
  const z = zufall(77), m = [300, 390], strahlen = [], ringe = [];
  for (let i = 0; i < 15; i++) {
    let w = i / 15 * 6.283 + (z() - .5) * .25, x = m[0], y = m[1]; const l = [[x, y]];
    for (let k = 0; k < 9; k++) { w += (z() - .5) * .3; x += Math.cos(w) * 100; y += Math.sin(w) * 100; l.push([x, y]); }
    strahlen.push(l);
  }
  for (let k = 1; k < 5; k++) for (let i = 0; i < 15; i++) if (z() < .72) ringe.push([strahlen[i][k], strahlen[(i + 1) % 15][k]]);
  return { m, strahlen, ringe };
})();
export function maleAnzeige(g, b, h, art, takt, gesprungen) {
  g.fillStyle = '#10131c'; g.fillRect(0, 0, b, h);
  if (art !== 'aus') {
    const v = g.createLinearGradient(0, 0, 0, h); v.addColorStop(0, '#2b3a63'); v.addColorStop(.55, '#8a5a6a'); v.addColorStop(1, '#e79a5b');
    g.fillStyle = v; g.beginPath(); g.roundRect(20, 20, b - 40, h - 40, 52); g.fill();
    g.fillStyle = '#1b2038'; g.beginPath(); g.moveTo(20, h * .8); g.lineTo(b * .29, h * .66); g.lineTo(b * .53, h * .75); g.lineTo(b * .76, h * .62); g.lineTo(b - 20, h * .77); g.lineTo(b - 20, h - 72); g.arcTo(b - 20, h - 20, b - 72, h - 20, 52); g.lineTo(72, h - 20); g.arcTo(20, h - 20, 20, h - 72, 52); g.fill();
    g.fillStyle = '#f6eedc'; g.textAlign = 'center'; g.font = '300 118px "Segoe UI", sans-serif'; g.fillText('18:42', b / 2, 250);
    ['#f2913d', '#6fae8d', '#c65a4a', '#f6eedc'].forEach((c, i) => { g.fillStyle = c; g.beginPath(); g.roundRect(b / 2 - 198 + i * 104, h - 170, 84, 84, 22); g.fill(); });
    if (art === 'flackern') {
      g.fillStyle = `rgba(16,19,28,${takt ? .82 : .3})`; g.fillRect(20, 20, b - 40, h - 40);
      const z = zufall(takt ? 5 : 9); g.fillStyle = '#a9c4c0';
      for (let i = 0; i < 9; i++) { g.globalAlpha = .25 + z() * .4; g.fillRect(20, 40 + z() * (h - 90), b - 40, 4 + z() * 26); }
      g.globalAlpha = 1;
    }
  }
  g.fillStyle = 'rgba(255,255,255,.07)'; g.beginPath(); g.moveTo(b * .5, 0); g.lineTo(b * .86, 0); g.lineTo(b * .2, h); g.lineTo(0, h); g.lineTo(0, h * .9); g.fill();
  g.fillStyle = '#05070c'; g.beginPath(); g.arc(b / 2, 62, 15, 0, 7); g.fill();
  if (!gesprungen) return;
  g.save(); if (gesprungen === 'fein') { g.translate(b * .66, h * .7); g.scale(.36, .36); } // nur in der Ecke
  g.strokeStyle = 'rgba(235,240,248,.9)'; g.lineWidth = gesprungen === 'fein' ? 6 : 3; g.lineJoin = 'round';
  for (const l of [...SPRUNG.strahlen, ...SPRUNG.ringe]) { g.beginPath(); l.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.stroke(); }
  g.fillStyle = 'rgba(235,240,248,.55)'; g.beginPath(); SPRUNG.strahlen.forEach(l => { const x = SPRUNG.m[0] + (l[1][0] - SPRUNG.m[0]) * .3, y = SPRUNG.m[1] + (l[1][1] - SPRUNG.m[1]) * .3; g.lineTo(x, y); }); g.fill(); g.restore();
}

// --- Teile und Schrauben ---
// `teile`: lose Teile mit ihrem Platz im Gerät (heim).
export function teilekasten() {
  const teile = {};
  const nimm = (id, heim, ...stuecke) => { const o = new THREE.Group(); o.add(...stuecke); teile[id] = { obj: o, heim: new THREE.Vector3(...heim) }; o.traverse(m => { m.userData.teil = id; }); return o; };
  function schraube(id, heim, unterkante) {
    const o = new THREE.Group(), kopf = mitUmriss(new THREE.Mesh(new THREE.CylinderGeometry(.2, .2, .1, 16), farbe(F.metall)), .04), schaft = mitUmriss(new THREE.Mesh(new THREE.CylinderGeometry(.09, .07, .5, 10), farbe(F.grau)), .03);
    kopf.position.y = .05; schaft.position.y = -.25; o.add(kopf, schaft);
    for (const w of [0, Math.PI / 2]) { const k = new THREE.Mesh(new THREE.BoxGeometry(.26, .02, .06), new THREE.MeshBasicMaterial({ color: TINTE })); k.position.y = .102; k.rotation.y = w; o.add(k); }
    const halter = nimm(id, heim, o); teile[id].dreh = o; if (unterkante) halter.children[0].rotation.x = Math.PI / 2;
    teile[id].achse = unterkante ? new THREE.Vector3(0, 0, 1) : new THREE.Vector3(0, 1, 0);
  }
  return { teile, nimm, schraube };
}
// Zwei Bilder derselben Fläche: heil und defekt.
export const bildpaar = (b, h, malen) => ({ gut: malflaeche(b, h, (g, x, y) => malen(g, x, y, false)), defekt: malflaeche(b, h, (g, x, y) => malen(g, x, y, true)) });
export const zeigeBild = (mesh, paar, befund) => { mesh.material.map = paar[befund === 'defekt' ? 'defekt' : 'gut']; };
// Metall mit feinen Kratzern
export function maleMetall(g, b, h, grund = '#aab0b8') {
  const z = zufall(3); g.fillStyle = grund; g.fillRect(0, 0, b, h); g.globalAlpha = .35; g.strokeStyle = '#e6e9ed'; g.lineWidth = 2;
  for (let i = 0; i < 50; i++) { const y = z() * h; g.beginPath(); g.moveTo(z() * b * .5, y); g.lineTo(b * (.5 + z() * .5), y - 14); g.stroke(); }
  g.globalAlpha = 1;
}
export function maleRuss(g, x, y, r) {
  const v = g.createRadialGradient(x, y, r * .15, x, y, r); v.addColorStop(0, 'rgba(24,12,6,.95)'); v.addColorStop(.6, 'rgba(70,36,18,.6)'); v.addColorStop(1, 'rgba(70,36,18,0)'); g.fillStyle = v; g.fillRect(x - r, y - r, 2 * r, 2 * r);
}
// Lüfter von oben. `kaputt`: Ein Fl#ugel fehlt, einer hängt schief.
export function maleLuefter(g, x, y, r, kaputt) {
  g.save(); g.translate(x, y); g.fillStyle = '#10141f'; g.beginPath(); g.arc(0, 0, r, 0, 7); g.fill();
  for (let i = 0; i < 9; i++) {
    if (kaputt && (i === 2 || i === 3)) continue;
    g.save(); g.rotate(i / 9 * 6.283 + (kaputt && i === 5 ? .3 : 0)); g.fillStyle = '#4a5468'; g.strokeStyle = '#151a2b'; g.lineWidth = r * .03;
    g.beginPath(); g.moveTo(r * .25, -r * .08); g.quadraticCurveTo(r * .7, -r * .3, r * .93, r * .02); g.quadraticCurveTo(r * .7, r * .22, r * .25, r * .14); g.closePath(); g.fill(); g.stroke(); g.restore();
  }
  if (kaputt) { g.strokeStyle = '#d7dbe4'; g.lineWidth = r * .03; g.beginPath(); g.moveTo(r * .2, r * .3); g.lineTo(r * .45, r * .5); g.lineTo(r * .4, r * .7); g.stroke(); }
  g.fillStyle = '#5d687e'; g.strokeStyle = '#151a2b'; g.lineWidth = r * .04; g.beginPath(); g.arc(0, 0, r * .32, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#d87b3a'; g.beginPath(); g.arc(0, 0, r * .13, 0, 7); g.fill(); g.restore();
}