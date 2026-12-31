// Fotos für den Computer und die Ablage. Sie entstehen aus denselben 3D-Formen wie auf der Matte,
// darum sieht ein Gerät im Inserat genau so aus wie nachher in der Hand.
import * as THREE from './three.module.min.js';
import { BAU } from './werkbank.js';
import { befund } from './reparatur.js';
import { neueZerlegung } from './altgeraete.js';
import { zufall } from './formen.js';
import { WERKZEUGFORMEN } from './werkzeugformen.js';

const B = 480, H = 360, MERKEN = 160;
const heil = geraet => ({ geraet, kaputt: [], text: '' });

let studio = null;
function baueStudio() {
  const bild = new THREE.WebGLRenderer({ alpha: true, antialias: true }); bild.setSize(B, H, false); bild.shadowMap.enabled = true;
  const szene = new THREE.Scene(), kamera = new THREE.PerspectiveCamera(20, B / H, 1, 200), lampe = new THREE.DirectionalLight(0xffe2b8, 2.3);
  lampe.position.set(-9, 26, -8); lampe.castShadow = true; lampe.shadow.mapSize.set(1024, 1024); lampe.shadow.radius = 5;
  Object.assign(lampe.shadow.camera, { left: -18, right: 18, top: 14, bottom: -14, near: 4, far: 50 });
  const tisch = new THREE.Mesh(new THREE.PlaneGeometry(200, 200).rotateX(-Math.PI / 2), new THREE.ShadowMaterial({ opacity: .34 })); tisch.receiveShadow = true;
  szene.add(new THREE.HemisphereLight(0xfff1dc, 0x8a94b8, 1.5), lampe, tisch);
  return { bild, szene, kamera, tisch, geraete: {}, werkzeuge: {} };
}
function holeGeraet(art) {
  return studio.geraete[art] ??= (() => {
    const geraet = BAU[art](), gruppe = new THREE.Group(); gruppe.add(geraet.gehaeuse);
    for (const t of Object.values(geraet.teile)) {
      t.obj.position.copy(t.heim); if (t.dreh) t.dreh.rotation.x = t.achse.z ? Math.PI / 2 : 0;
      if (!t.eltern) gruppe.add(t.obj);
    }
    return { geraet, gruppe };
  })();
}

// Worauf die Leute ihre Sachen fotografieren
const streifen = (g, breit, farbe, dicke = 3) => { g.strokeStyle = farbe; g.lineWidth = dicke; for (let i = -900; i < 900; i += breit) { g.beginPath(); g.moveTo(-900, i); g.lineTo(900, i); g.stroke(); } };
const UNTERGRUND = [
  g => { g.fillStyle = '#C08A55'; g.fillRect(-900, -900, 1800, 1800); streifen(g, 74, '#96643A', 4); streifen(g, 19, '#B67F4B', 2); },
  g => { g.fillStyle = '#6B4630'; g.fillRect(-900, -900, 1800, 1800); streifen(g, 92, '#432A1C', 5); streifen(g, 23, '#75503A', 2); },
  g => { g.fillStyle = '#C5BE8C'; g.fillRect(-900, -900, 1800, 1800); streifen(g, 8, '#B1A974', 2); g.fillStyle = '#3F5A4A'; g.fillRect(-900, 96, 1800, 26); },
  g => { g.fillStyle = '#E8E2D2'; g.fillRect(-900, -900, 1800, 1800); g.globalAlpha = .4; for (let i = -900; i < 900; i += 84) { g.fillStyle = '#5B7DA6'; g.fillRect(i, -900, 42, 1800); g.fillRect(-900, i, 1800, 42); } g.globalAlpha = 1; },
  g => { g.fillStyle = '#A9B0B4'; g.fillRect(-900, -900, 1800, 1800); streifen(g, 150, '#8D959B', 3); g.rotate(Math.PI / 2); streifen(g, 150, '#8D959B', 3); },
  g => { g.fillStyle = '#A65445'; g.fillRect(-900, -900, 1800, 1800); streifen(g, 60, '#C98A6A', 10); streifen(g, 12, '#984A3C', 2); }
];

// Ein Bild auf eine eigene Zeichenfläche. Ohne `teil` das ganze Gerät, mit `inserat` ein Foto samt Untergrund.
export function zeichneBild({ geraet: art, teil = null, inserat = null, werkzeug = null }) {
  studio ??= baueStudio();
  const { bild, szene, kamera, tisch } = studio, z = zufall(inserat ? inserat.nr % 1e6 + 1 : 1);
  for (let i = 0; i < 4; i++) z(); // die ersten Zahlen liegen bei ähnlichen Nummern nah beisammen
  const { geraet, gruppe } = werkzeug ? { gruppe: studio.werkzeuge[werkzeug] ??= WERKZEUGFORMEN[werkzeug]() } : holeGeraet(art); szene.add(gruppe);
  if (geraet) {
    const r = neueZerlegung(inserat || heil(art));
    geraet.zustand(id => befund(r, id), r); for (const id of Object.keys(geraet.putz || {})) geraet.putze(0, id);
    geraet.anzeige('aus', 0, befund(r, 'bildschirm') === 'defekt' ? 'fein' : undefined);
    geraet.gehaeuse.visible = !teil; for (const [id, t] of Object.entries(geraet.teile)) if (!t.eltern) t.obj.visible = !teil || id === teil;
  }
  for (const g of [...Object.values(studio.geraete).map(g => g.gruppe), ...Object.values(studio.werkzeuge)]) g.visible = g === gruppe;
  gruppe.rotation.y = inserat ? (z() - .5) * 1.3 : teil ? .35 : .3; gruppe.updateMatrixWorld(true);
  const ziel = teil ? geraet.teile[teil].obj : gruppe, kasten = new THREE.Box3().setFromObject(ziel), mitte = kasten.getCenter(new THREE.Vector3());
  tisch.position.y = kasten.min.y;
  const steil = inserat ? .85 + z() * .35 : .95;
  kamera.position.set(mitte.x, mitte.y + Math.sin(steil) * 60, mitte.z + Math.cos(steil) * 60); kamera.lookAt(mitte); kamera.zoom = 1; kamera.updateProjectionMatrix(); kamera.updateMatrixWorld();
  // So nah heran, dass alle Ecken noch im Bild sind
  let rand = 0;
  for (const x of [kasten.min.x, kasten.max.x]) for (const y of [kasten.min.y, kasten.max.y]) for (const t of [kasten.min.z, kasten.max.z]) { const p = new THREE.Vector3(x, y, t).project(kamera); rand = Math.max(rand, Math.abs(p.x), Math.abs(p.y)); }
  kamera.zoom = (inserat ? .84 : .96) / rand; kamera.updateProjectionMatrix();
  bild.render(szene, kamera);
  const c = document.createElement('canvas'); c.width = B; c.height = H; const g = c.getContext('2d');
  if (inserat) { g.save(); g.translate(B / 2, H / 2); g.rotate((z() - .5) * .5); UNTERGRUND[Math.floor(z() * UNTERGRUND.length)](g); g.restore(); }
  g.drawImage(bild.domElement, 0, 0); return c;
}

// --- Warteschlange: ein Bild pro Durchgang, damit das Fenster sofort aufgeht ---
const fertig = new Map(), offen = new Map();
let laeuft = false;
function naechstes() {
  // Was nicht mehr zu sehen ist, etwa nach einem Wechsel der Seite, braucht es gerade nicht.
  for (const [k, { bilder }] of offen) if (!bilder.some(b => b.isConnected)) offen.delete(k);
  const [eintrag] = offen; if (!eintrag) { laeuft = false; return; }
  const [k, { was, bilder }] = eintrag; offen.delete(k);
  const url = zeichneBild(was).toDataURL('image/webp', .85); fertig.set(k, url); if (fertig.size > MERKEN) fertig.delete(fertig.keys().next().value);
  bilder.forEach(b => { b.src = url; }); requestAnimationFrame(naechstes);
}
function foto(k, was) {
  const b = new Image(); b.alt = ''; b.draggable = false;
  if (fertig.has(k)) { b.src = fertig.get(k); return b; }
  if (offen.has(k)) offen.get(k).bilder.push(b); else offen.set(k, { was, bilder: [b] });
  if (!laeuft) { laeuft = true; requestAnimationFrame(naechstes); }
  return b;
}
export const geraetebild = geraet => foto(geraet, { geraet });
export const teilbild = (geraet, teil) => foto(`${geraet}-${teil}`, { geraet, teil });
export const werkzeugbild = werkzeug => foto('werkzeug-' + werkzeug, { werkzeug });
export const inseratfoto = inserat => foto('inserat-' + inserat.nr, { geraet: inserat.geraet, teil: inserat.teil, inserat });
