// Was sonst noch im Gerät steckt: Fundsachen, Pfusch vom Vorgänger und der Belag nach einem Wasserschaden. Nur Aussehen.
import * as THREE from './three.module.min.js';
import { F, TINTE, farbe, mitUmriss, malflaeche, zufall } from './formen.js';
import { WASSERTEILE } from './reparatur.js';

// Wo es liegt: x, y, z im Gerät, dazu die Grösse. Ein eigener Eintrag für eine Fundsache geht vor.
const FUNDORT = {
  handy: { alle: [2.05, .56, 1.9, 1.9] }, tablet: { alle: [-1, .56, -5.6, 1.7] }, pc: { alle: [3.9, .32, -.6, 2] },
  laptop: { alle: [.6, .62, 1.3, 1.8], haar: [-3.6, .95, 1.6, 2.7] }, kopfhoerer: { alle: [-4.9, .75, 3.4, 1.5] },
  kassettenspieler: { alle: [2.1, .72, -.3, 1.7], muenze: [1.6, 1.42, 2.7, 1.8] }, kamera: { alle: [4.2, .62, 1.8, 1.9] },
  konsole: { alle: [.25, .6, -3.2, 1.9], haar: [-2.7, 1.11, -1.9, 2.8], muenze: [-1.6, .36, 2.75, 1.9] }
};
const PFUSCHORT = {
  laptop: { schraube: [1.2, .4, 2.6], lot: [1, .36, .8] }, kopfhoerer: { schraube: [-4.4, .6, 1.4], lot: [-3.6, .62, 1.7] },
  kassettenspieler: { schraube: [1, .45, .1], lot: [2, .36, .1] }, kamera: { schraube: [4.3, .4, 2.6], lot: [4, .36, 1.7] },
  handy: { schraube: [1.95, .76, 1.2], lot: [2.05, .34, 1.9] }, tablet: { schraube: [2.65, .76, -4.1], lot: [-.3, .34, -5.6] },
  konsole: { schraube: [1.4, .34, .65], lot: [1.4, .34, .65] }, pc: { schraube: [-4.5, .45, -2.8], lot: [-4.5, .44, -2.8] }
};
// Höhe des Belags, wo Aufbauten über das flache Teil hinausragen
const BELAGHOEHE = { 'pc-hauptplatine': .14, 'pc-grafikkarte': .62, 'handy-ladebuchse': .14 };

const flach = (b, t, bild) => new THREE.Mesh(new THREE.PlaneGeometry(b, t).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: bild, transparent: true, depthWrite: false }));

// Pudriger weisser und türkiser Belag in Flecken, mit einem Wasserrand und etwas Rost. Die Fläche hat das Seitenverhältnis des Teils.
const belagBild = (b, t, saat) => { const mass = 70, w = Math.max(48, Math.round(b * mass)), h = Math.max(48, Math.round(t * mass)); return malflaeche(w, h, g => {
  const z = zufall(saat), flecken = Math.max(2, Math.round(b * t / 3.2)), tupfe = (x, y, r, c) => { g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); };
  for (let i = 0; i < flecken; i++) {
    const x = z() * w, y = z() * h, r = Math.min(w, h, 170) * (.24 + z() * .2), punkte = [];
    for (let k = 0; k < 16; k++) { const a = k / 16 * 6.283, s = r * (.75 + z() * .45); punkte.push([x + Math.cos(a) * s, y + Math.sin(a) * s]); }
    const umriss = () => { g.beginPath(); punkte.forEach(([x, y], k) => { const [nx, ny] = punkte[(k + 1) % 16]; g[k ? 'quadraticCurveTo' : 'moveTo'](...(k ? [x, y, (x + nx) / 2, (y + ny) / 2] : [(x + nx) / 2, (y + ny) / 2])); }); g.closePath(); };
    umriss(); g.fillStyle = 'rgba(206,222,220,.42)'; g.fill(); g.strokeStyle = 'rgba(232,240,238,.6)'; g.lineWidth = 2.5; g.stroke();
    // Körner, zur Mitte hin dichter
    for (let k = 0; k < r * 5; k++) { const a = z() * 6.283, s = r * z() * (.55 + z() * .5); tupfe(x + Math.cos(a) * s, y + Math.sin(a) * s, 1 + z() * 2.6, ['rgba(240,246,244,.7)', 'rgba(150,208,202,.6)', 'rgba(214,234,231,.7)'][k % 3]); }
    if (i % 2) for (let k = 0; k < r; k++) { const a = i + z() * 1.6, s = r * (.8 + z() * .3); tupfe(x + Math.cos(a) * s, y + Math.sin(a) * s, 1 + z() * 2.4, 'rgba(158,96,52,.6)'); }
  }
}); };
// Zwei Streifen braunes Klebeband mit gezackten Enden und Falten
const bandBild = () => malflaeche(512, 256, g => {
  const z = zufall(17);
  for (const [dreh, y] of [[-.16, 0], [.2, 6]]) {
    g.save(); g.translate(256, 128 + y); g.rotate(dreh); g.beginPath();
    for (let i = 0; i <= 8; i++) g.lineTo(-226 + (i % 2) * 14, -44 + i * 11);
    for (let i = 8; i >= 0; i--) g.lineTo(226 - (i % 2) * 14, -44 + i * 11);
    g.closePath(); g.fillStyle = '#c79a62'; g.fill(); g.strokeStyle = '#4a3420'; g.lineWidth = 7; g.stroke(); g.clip();
    g.lineWidth = 4; for (let i = 0; i < 13; i++) { const x = -210 + z() * 420; g.strokeStyle = i % 2 ? 'rgba(246,222,178,.75)' : 'rgba(120,80,42,.55)'; g.beginPath(); g.moveTo(x, -46); g.lineTo(x + (z() - .5) * 70, 46); g.stroke(); }
    g.restore();
  }
});

export function baueBeigaben(art, geraet, koerper, beiBild) {
  const markiere = (o, id) => { o.traverse(m => { m.userData.teil = id; }); return o; };
  // Vor dem Zusammenbau liegt jedes Teil im Ursprung, darum stimmen die Masse hier direkt.
  const masse = Object.fromEntries(Object.entries(geraet.teile).map(([id, t]) => { const b = new THREE.Box3().setFromObject(t.obj); if (t.mass) { const [x, y, z, w, h] = t.mass; return [id, { mitte: new THREE.Vector3(x, y, z), gross: new THREE.Vector3(w, 0, h), oben: y }]; } return [id, { mitte: b.getCenter(new THREE.Vector3()), gross: b.getSize(new THREE.Vector3()), oben: b.max.y }]; }));

  // --- Fundsache: das gemalte Bild liegt flach im Gerät ---
  const fund = new THREE.Group(), fundBild = flach(1, 1, null), laden = new THREE.TextureLoader(), bilder = {}; fund.add(fundBild); markiere(fund, 'fund'); koerper.add(fund);
  function setzeFund(id) {
    const [x, y, z, gross] = FUNDORT[art][id] || FUNDORT[art].alle; fund.userData.ort = new THREE.Vector3(x, y, z);
    const t = bilder[id] ??= laden.load(`fund-${id}.webp`, t => { passe(t); beiBild(); }); t.colorSpace = THREE.SRGBColorSpace;
    const passe = b => { const { width: w, height: h } = b.image, n = Math.max(w, h); if (fundBild.material.map === b) fundBild.scale.set(gross * w / n, 1, gross * h / n); };
    fundBild.material.map = t; fundBild.material.needsUpdate = true; if (t.image?.width) passe(t);
  }

  // --- Pfusch: zu lange Schraube, Lötklumpen oder Klebeband ---
  const pfusch = new THREE.Group(), formen = {}; koerper.add(pfusch);
  const teil = (form, c, x = 0, y = 0, z = 0) => { const m = mitUmriss(new THREE.Mesh(form, farbe(c)), .04); m.position.set(x, y, z); return m; };
  formen.schraube = new THREE.Group(); formen.schraube.add(teil(new THREE.CylinderGeometry(.13, .1, .8, 10), F.grau, 0, .4), teil(new THREE.CylinderGeometry(.36, .36, .16, 18), F.metall, 0, .86));
  for (let i = 0; i < 4; i++) { const w = new THREE.Mesh(new THREE.TorusGeometry(.13, .035, 6, 16).rotateX(Math.PI / 2 + .15), farbe(F.metall)); w.position.y = .14 + i * .16; formen.schraube.add(w); }
  for (const w of [0, Math.PI / 2]) { const k = new THREE.Mesh(new THREE.BoxGeometry(.46, .02, .1), new THREE.MeshBasicMaterial({ color: TINTE })); k.position.y = .945; k.rotation.y = w; formen.schraube.add(k); }
  formen.schraube.rotation.z = -.16;
  formen.lot = new THREE.Group();
  for (const [x, z, r] of [[0, 0, .52], [.42, .2, .34], [-.4, .26, .36], [.12, -.44, .32], [-.3, -.3, .28]]) { const m = teil(new THREE.SphereGeometry(r, 16, 10), 0xa4abb5, x, .02, z); m.scale.y = .42; formen.lot.add(m); }
  formen.klebeband = new THREE.Group(); const band = flach(1, 1, bandBild()); band.renderOrder = 2; formen.klebeband.add(band);
  for (const o of Object.values(formen)) pfusch.add(o); markiere(pfusch, 'pfusch');
  function setzePfusch({ art: was, teil: id }) {
    for (const [n, o] of Object.entries(formen)) o.visible = n === was;
    if (was === 'klebeband') {
      const { mitte, gross, oben } = masse[id], b = Math.max(3.2, Math.min(4.4, gross.x * 1.1)); geraet.teile[id].obj.add(pfusch);
      pfusch.userData.ort = new THREE.Vector3(mitte.x, oben + .03, mitte.z); band.scale.set(b, 1, b / 2);
    } else if (PFUSCHORT[art][was]) { koerper.add(pfusch); pfusch.userData.ort = new THREE.Vector3(...PFUSCHORT[art][was]); }
  }

  // --- Belag nach einem Wasserschaden, auf jedem Teil einzeln ---
  const belag = {}; let saat = 40;
  for (const id of WASSERTEILE[art]) {
    const { mitte, gross, oben } = masse[id], m = flach(gross.x * .96, gross.z * .96, belagBild(gross.x, gross.z, saat++)); m.renderOrder = 1;
    m.position.set(mitte.x, BELAGHOEHE[`${art}-${id}`] ?? oben + .012, mitte.z); m.userData.teil = id; m.visible = false; geraet.teile[id].obj.add(m); belag[id] = m;
  }
  return { fund, pfusch, belag, setzeFund, setzePfusch };
}
