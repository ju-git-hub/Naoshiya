// Der PC: dunkler Turm mit Holzfront. Er liegt auf der Seite, die Seitenwand zeigt nach oben.
import * as THREE from './three.module.min.js';
import { F, TINTE, farbe, rund, koerper, bemalt, mitUmriss, kiste, malflaeche, platinenBild, maleMetall, maleRuss, maleLuefter, teilekasten, bildpaar, zeigeBild } from './formen.js';

export function bauePc() {
  const B = 11.4, T = 10.6, HOCH = 2.3, gehaeuse = new THREE.Group(), { teile, nimm, schraube } = teilekasten(), GRAU = 0x474e5b;
  const ring = rund(B, T, .4); ring.holes.push(rund(B - .5, T - .5, .22));
  const boden = mitUmriss(new THREE.Mesh(koerper(rund(B, T, .4), .22, .04), farbe(0x363c48))), wand = mitUmriss(new THREE.Mesh(koerper(ring, HOCH - .22, .04), farbe(GRAU))); wand.position.y = .22;
  const blech = bemalt(rund(B - .6, T - .6, .2), malflaeche(800, 740, (g, b, h) => { maleMetall(g, b, h, '#6c7482'); g.fillStyle = '#4a515e'; for (const [x, y, w, k] of [[24, 24, 480, 30], [530, 470, 230, 24], [530, 330, 24, 130]]) { g.beginPath(); g.roundRect(x, y, w, k, 10); g.fill(); } }), .25);
  gehaeuse.add(boden, wand, blech);
  // Front rechts, mit Holz und Leuchtring
  const holz = bemalt(rund(.7, 4.6, .06), malflaeche(70, 460, (g, b, h) => { g.fillStyle = '#9a5f34'; g.fillRect(0, 0, b, h); g.strokeStyle = '#6e4022'; g.lineWidth = 3; for (let x = 8; x < b; x += 13) { g.beginPath(); g.moveTo(x, 0); g.bezierCurveTo(x + 9, h * .3, x - 9, h * .6, x + 4, h); g.stroke(); } }), HOCH + .03); holz.position.x = B / 2 + .5; holz.position.z = -1.6;
  const lampe = new THREE.Mesh(new THREE.TorusGeometry(.24, .06, 8, 24).rotateX(Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0x5b4a3c })); lampe.position.set(B / 2 + .5, HOCH + .06, 2.2);
  gehaeuse.add(kiste(.95, HOCH, T - .1, 0x3a4150, B / 2 + .5, 0, 0), holz, lampe);

  // Netzteil hinten rechts, bleibt drin
  const netz = bemalt(rund(3.3, 3, .08), malflaeche(330, 300, (g, b, h) => { maleMetall(g, b, h, '#9aa1ab'); maleLuefter(g, b / 2, h / 2, 118, false); g.strokeStyle = '#c9ced6'; g.lineWidth = 5; for (const r of [50, 84, 118]) { g.beginPath(); g.arc(b / 2, h / 2, r, 0, 7); g.stroke(); } }), 1.68); netz.position.x = 3.6; netz.position.z = -3.4;
  gehaeuse.add(kiste(3.4, 1.42, 3.1, F.metall, 3.6, .25, -3.4), netz);

  // Hauptplatine mit Kühler, Kondensatoren und Steckplätzen
  const HX = -1.95, HZ = -.7, brettForm = rund(6.7, 8, .12), brettGut = platinenBild(840, 1000, 23, (x, y) => x > .2 && x < .6 && y > .1 && y < .45);
  const brettKaputt = malflaeche(840, 1000, g => { g.drawImage(brettGut.image, 0, 0); maleRuss(g, 170, 520, 190); });
  const brettOben = bemalt(brettForm, brettGut, .125), kuehlerBild = malflaeche(220, 220, (g, b, h) => { g.fillStyle = '#343c4e'; g.fillRect(0, 0, b, h); maleLuefter(g, b / 2, h / 2, 98, false); });
  const kuehler = bemalt(rund(2.3, 2.3, .08), kuehlerBild, .86); kuehler.position.x = -.6; kuehler.position.z = -1.9;
  const kondensatoren = [[-2.7, -.5], [-2.7, .2], [-2.1, .2], [-2.1, -.5], [2.8, 2.9], [2.2, 2.9]].map(([x, z], i) => {
    const m = mitUmriss(new THREE.Mesh(new THREE.CylinderGeometry(.24, .24, .5, 16), farbe(0x35527a)), .035), d = new THREE.Mesh(new THREE.SphereGeometry(.235, 14, 8, 0, 7, 0, Math.PI / 2), farbe(F.metall)); m.position.set(x, .36, z); d.position.y = .24; d.scale.y = .15; m.add(d); m.userData.kuppe = d; m.userData.schwach = i < 4; return m;
  });
  nimm('hauptplatine', [HX, .3, HZ], mitUmriss(new THREE.Mesh(koerper(brettForm, .12, .02), farbe(F.platine)), .035), brettOben, kiste(2.4, .74, 2.4, F.dunkel, -.6, .12, -1.9), kuehler, ...kondensatoren,
    kiste(.3, .14, 3.6, TINTE, 1.75, .12, -1.7, 0), kiste(.3, .14, 3.6, TINTE, 2.45, .12, -1.7, 0), kiste(5, .16, .3, 0xd8cfb8, -.4, .12, 1.7, .02), kiste(1, .16, 1, F.dunkel, 1.2, .12, 2.9), kiste(.5, .3, 1.1, 0xd8cfb8, 3, .12, .9, .02));

  // Zwei Speicherriegel, schräg, damit man die Seite sieht
  const riegel = bildpaar(360, 110, (g, b, h, kaputt) => {
    g.fillStyle = kaputt ? '#4f6a55' : '#2f7f78'; g.fillRect(0, 0, b, h); g.fillStyle = '#232838'; for (let i = 0; i < 6; i++) g.fillRect(18 + i * 56, 18, 42, 46);
    for (let i = 0; i < 24; i++) { g.fillStyle = kaputt ? ['#5a3d22', '#3a2a1c', '#7a5a2c'][i % 3] : '#e0b24c'; g.fillRect(8 + i * 14.6, h - 24, 10, 24); }
    if (kaputt) { maleRuss(g, 120, 90, 60); maleRuss(g, 270, 96, 46); }
  });
  const riegelOben = [], speicher = new THREE.Group();
  for (const x of [-.35, .35]) {
    const o = new THREE.Group(), bild = bemalt(rund(3.4, 1.05, .02), riegel.gut, .065); bild.rotation.y = -Math.PI / 2; bild.position.y = .065; riegelOben.push(bild); o.add(kiste(1.1, .06, 3.5, F.platine, 0, 0, 0, .03), bild); o.rotation.z = .62; o.position.set(x, .38, 0); speicher.add(o);
  }
  nimm('arbeitsspeicher', [HX + 2.1, .42, HZ - 1.7], speicher); Object.assign(teile.arbeitsspeicher, { klein: true, griff: new THREE.Vector3(0, .5, 0) });

  // Grafikkarte mit zwei Lüftern
  const karte = bildpaar(620, 220, (g, b, h, kaputt) => {
    g.fillStyle = '#2b3140'; g.fillRect(0, 0, b, h); g.strokeStyle = '#d87b3a'; g.lineWidth = 6; g.beginPath(); g.moveTo(0, 26); g.lineTo(220, 26); g.lineTo(250, 10); g.lineTo(b, 10); g.stroke();
    maleLuefter(g, 180, 116, 88, kaputt); maleLuefter(g, 430, 116, 88, false); if (kaputt) { maleRuss(g, 306, 120, 90); maleRuss(g, 150, 160, 60); }
  });
  const karteOben = bemalt(rund(6.1, 2.1, .08), karte.gut, .605);
  nimm('grafikkarte', [HX - .1, .5, HZ + 2.7], kiste(6.2, .6, 2.2, F.dunkel), karteOben, kiste(.14, .9, 2.4, F.metall, -3.15, -.1, 0), kiste(.6, .08, .6, F.metall, -2.95, .74, -1.35));

  // Festplatte vorne rechts
  const platte = bildpaar(240, 320, (g, b, h, kaputt) => {
    maleMetall(g, b, h, '#b4bac2'); g.strokeStyle = '#6d7582'; g.lineWidth = 5; g.strokeRect(12, 12, b - 24, h - 24); g.fillStyle = '#efe6d2'; g.fillRect(36, 40, b - 72, 110); g.fillStyle = '#2a2f3b'; g.font = '600 27px "Segoe UI", sans-serif'; g.fillText('Festplatte', 50, 82); g.fillStyle = '#d87b3a'; g.fillRect(50, 102, 90, 12); g.beginPath(); g.strokeStyle = '#8a919c'; g.arc(b / 2, 232, 50, 0, 7); g.stroke();
    if (!kaputt) return;
    // Eingedrückt und gerissen
    const v = g.createRadialGradient(130, 210, 6, 130, 210, 96); v.addColorStop(0, 'rgba(20,24,36,.85)'); v.addColorStop(.6, 'rgba(60,66,80,.45)'); v.addColorStop(1, 'rgba(60,66,80,0)'); g.fillStyle = v; g.fillRect(20, 110, 210, 200);
    g.strokeStyle = '#171b27'; g.lineWidth = 5; for (const w of [.3, 1.4, 2.5, 3.7, 5]) { g.beginPath(); g.moveTo(130, 210); g.lineTo(130 + Math.cos(w) * 50, 210 + Math.sin(w + .2) * 48); g.lineTo(130 + Math.cos(w + .15) * 92, 210 + Math.sin(w) * 88); g.stroke(); }
  });
  const platteOben = bemalt(rund(2.4, 3.2, .1), platte.gut, .605);
  nimm('speicherlaufwerk', [3.6, .26, 2.7], kiste(2.5, .6, 3.3, F.metall), platteOben, kiste(.6, .08, .6, F.grau, 0, 0, -1.9));

  // Stromkabel vom Netzteil zur Hauptplatine
  const kabel = new THREE.Group(); [-.24, 0, .24].forEach((z, i) => kabel.add(kiste(1.5, .16, .18, [F.orange, F.dunkel, 0xe0b24c][i], .75, .1, z, .025)));
  nimm('stecker', [HX + 3.05, .5, HZ + .9], kiste(.6, .42, 1.1, 0xe9dfc8), kabel); Object.assign(teile.stecker, { klein: true, griff: new THREE.Vector3(0, .3, 0) });

  // Seitenwand
  const deckelOben = bemalt(rund(B - .14, T - .14, .34), malflaeche(860, 800, (g, b, h) => {
    g.fillStyle = '#4d5463'; g.fillRect(0, 0, b, h); g.fillStyle = 'rgba(255,255,255,.06)'; g.beginPath(); g.moveTo(b * .45, 0); g.lineTo(b * .7, 0); g.lineTo(b * .25, h); g.lineTo(0, h); g.fill();
    g.fillStyle = '#2b303c'; for (let y = 0; y < 9; y++) for (let x = 0; x < 9; x++) { g.beginPath(); g.arc(230 + x * 26, 230 + y * 26, 8, 0, 7); g.fill(); }
    g.strokeStyle = '#363c49'; g.lineWidth = 5; g.beginPath(); g.roundRect(26, 26, b - 52, h - 52, 20); g.stroke();
  }), .185);
  nimm('deckel', [0, HOCH + .02, 0], mitUmriss(new THREE.Mesh(koerper(rund(B, T, .4), .18, .04), farbe(GRAU))), deckelOben);

  schraube('c1', [-5.2, HOCH + .2, -4.6]); schraube('c2', [-5.2, HOCH + .2, 4.6]);
  schraube('g1', [HX - 3.05, 1.32, HZ + 1.35]); schraube('w1', [3.6, .34, .8]); schraube('h1', [HX - 3, .44, HZ - 3.6]); schraube('h2', [HX + 2.9, .44, HZ + 3.6]);

  return {
    gehaeuse, teile, hub: 3.4,
    ablage: {
      quer: { deckel: [-9.1, -3.6, .5], hauptplatine: [9.4, -4.2, .7], grafikkarte: [9.4, .9, .7], arbeitsspeicher: [8.1, 4.8, .95], speicherlaufwerk: [10.6, 4.8, .85], stecker: [-9.2, 2.6, 1] },
      hoch: { deckel: [-5.5, -8.3, .42], hauptplatine: [.1, -8.3, .54], grafikkarte: [-5, 7.6, .75], arbeitsspeicher: [.6, 7.8, .95], speicherlaufwerk: [4.8, 7.8, .9], stecker: [4.8, -8.3, 1] }
    },
    anzeige(art) { lampe.material.color.set(art === 'aus' ? 0x5b4a3c : 0xffb060); },
    zustand(b) {
      zeigeBild(karteOben, karte, b('grafikkarte')); zeigeBild(platteOben, platte, b('speicherlaufwerk')); riegelOben.forEach(m => zeigeBild(m, riegel, b('arbeitsspeicher')));
      const kaputt = b('hauptplatine') === 'defekt'; brettOben.material.map = kaputt ? brettKaputt : brettGut;
      kondensatoren.forEach(m => { if (!m.userData.schwach) return; const d = m.userData.kuppe; d.scale.y = kaputt ? .8 : .15; d.material.color.set(kaputt ? 0x9a5a2c : F.metall); });
    }
  };
}