// Der Kopfhörer: blaue Muscheln, cremefarbene Polster und ein Spiralkabel. Er liegt mit den Polstern nach oben.
import * as THREE from './three.module.min.js';
import { F, farbe, kreis, koerper, bemalt, mitUmriss, kiste, scheibe, malflaeche, maleMetall, maleRuss, zufall, teilekasten, bildpaar, zeigeBild } from './formen.js';

const CREME = 0xe6d3ae, BLAU = 0x3d5a80, KABEL = 0x3a3331;
export function baueKopfhoerer() {
  const X = 3.6, Z = 2.4, gehaeuse = new THREE.Group(), { teile, nimm, schraube } = teilekasten();
  const rohr = (punkte, r, c, n = 40, umriss = .03) => mitUmriss(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(punkte.map(p => new THREE.Vector3(...p))), n, r, 8), farbe(c)), umriss);
  // Muscheln, nach oben offen
  for (const x of [-X, X]) {
    const ring = kreis(2.7); ring.holes.push(kreis(2.35)); const muschel = new THREE.Group(); muschel.position.set(x, 0, Z);
    const wand = mitUmriss(new THREE.Mesh(koerper(ring, 1, .06), farbe(BLAU))); wand.position.y = .06;
    muschel.add(scheibe(2.62, .2, F.blauDunkel), wand, bemalt(kreis(2.36), malflaeche(256, 256, g => { g.fillStyle = '#39455c'; g.fillRect(0, 0, 256, 256); g.strokeStyle = '#2a3447'; g.lineWidth = 5; for (const r of [60, 95]) { g.beginPath(); g.arc(128, 128, r, 0, 7); g.stroke(); } }), .22)); gehaeuse.add(muschel);
    // Metallbügel zum Kopfband
    const s = Math.sign(x); gehaeuse.add(rohr([[x + s * 1.2, .5, Z - 2.5], [x + s * 1.35, .55, Z - 3.6], [x + s * .9, .6, Z - 4.6]], .13, F.metall), kiste(1.05, .75, 1, F.blauDunkel, x + s * .85, .2, Z - 4.6));
  }
  // Kopfband: aussen Leder, innen ein Polster
  const bogen = (gx, gz, r, n = 24) => Array.from({ length: n + 1 }, (_, i) => { const w = Math.PI * i / n; return [Math.cos(w) * gx, r, -2.4 - Math.sin(w) * gz]; });
  gehaeuse.add(rohr(bogen(4.5, 4.4, .55), .5, CREME, 60, .045), rohr(bogen(4.1, 3.85, .5), .34, 0xcdb68c, 60));
  const lampe = new THREE.Mesh(new THREE.SphereGeometry(.13, 12, 8), new THREE.MeshBasicMaterial({ color: 0x5b4a3c })); lampe.position.set(-X - 2.55, 1.05, Z); gehaeuse.add(lampe);

  // Rechts: Lautsprecher
  const membran = bildpaar(360, 360, (g, b, h, kaputt) => {
    maleMetall(g, b, h, '#a3a9b2'); g.fillStyle = '#2a2f3b'; g.beginPath(); g.arc(180, 180, 180, 0, 7); g.arc(180, 180, 160, 0, 7, true); g.fill(); g.strokeStyle = '#d9a441'; g.lineWidth = 6; g.beginPath(); g.arc(180, 180, 158, 0, 7); g.stroke();
    g.strokeStyle = '#6d7582'; g.lineWidth = 3; for (let i = 0; i < 44; i++) { const w = i / 44 * 6.283; g.beginPath(); g.moveTo(180 + Math.cos(w) * 72, 180 + Math.sin(w) * 72); g.quadraticCurveTo(180 + Math.cos(w + .15) * 110, 180 + Math.sin(w + .15) * 110, 180 + Math.cos(w + .2) * 150, 180 + Math.sin(w + .2) * 150); g.stroke(); }
    g.fillStyle = '#ccd1d8'; g.strokeStyle = '#d87b3a'; g.lineWidth = 6; g.beginPath(); g.arc(180, 180, 66, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#8b939d'; g.beginPath(); g.arc(180, 180, 22, 0, 7); g.fill();
    if (!kaputt) return;
    g.fillStyle = '#0b0d14'; g.strokeStyle = '#eef1f5'; g.lineWidth = 4; g.beginPath(); g.moveTo(90, 96); g.lineTo(150, 140); g.lineTo(196, 130); g.lineTo(230, 176); g.lineTo(286, 204); g.lineTo(222, 206); g.lineTo(196, 172); g.lineTo(158, 170); g.lineTo(140, 208); g.lineTo(132, 160); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = 'rgba(20,24,36,.4)'; g.beginPath(); g.ellipse(170, 196, 48, 34, .4, 0, 7); g.fill();
  });
  const membranOben = bemalt(kreis(1.66), membran.gut, .455);
  nimm('treiber', [X, .26, Z], scheibe(1.72, .44, F.dunkel), membranOben, kiste(.6, .12, .6, F.grau, -1.95, .1, 0), kiste(.6, .12, .6, F.grau, 1.95, .1, 0));

  // Polster: dicke Ringe mit Stoff in der Mitte
  const stoff = malflaeche(200, 200, g => { g.fillStyle = '#5f5648'; g.fillRect(0, 0, 200, 200); g.fillStyle = '#4b4338'; for (let y = 6; y < 200; y += 12) for (let x = y % 24 ? 6 : 12; x < 200; x += 12) { g.beginPath(); g.arc(x, y, 2.4, 0, 7); g.fill(); } });
  const polster = () => { const m = mitUmriss(new THREE.Mesh(new THREE.TorusGeometry(1.9, .78, 14, 48).rotateX(-Math.PI / 2).scale(1, .78, 1), farbe(CREME)), .045); m.position.y = .6; return [m, bemalt(kreis(1.5), stoff, .32)]; };
  // Rissiges Leder, aus dem der Schaumstoff schaut
  const leder = malflaeche(1024, 256, (g, b, h) => {
    const z = zufall(9); g.fillStyle = '#e6d3ae'; g.fillRect(0, 0, b, h);
    for (let i = 0; i < 90; i++) { g.strokeStyle = 'rgba(122,92,54,.6)'; g.lineWidth = 2 + z() * 2; let x = z() * b, y = z() * h; g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 4; k++) { x += (z() - .5) * 44; y += (z() - .3) * 22; g.lineTo(x, y); } g.stroke(); }
    for (const [x, y, w, k] of [[80, 186, 74, 40], [270, 200, 46, 26], [450, 180, 96, 46], [690, 196, 58, 32], [880, 184, 80, 38]]) {
      const zacken = f => { g.beginPath(); for (let i = 0; i < 22; i++) { const a = i / 22 * 6.283, s = (i % 2 ? .78 : 1.08) * f; g.lineTo(x + Math.cos(a) * w * s, y + Math.sin(a) * k * s); } g.closePath(); };
      zacken(1); g.fillStyle = '#5a4326'; g.fill(); zacken(.76); g.fillStyle = '#d9a35c'; g.fill(); g.fillStyle = '#b57c38'; for (let i = 0; i < 26; i++) { g.beginPath(); g.arc(x + (z() - .5) * w * 1.1, y + (z() - .5) * k * .9, 2 + z() * 3, 0, 7); g.fill(); }
    }
  }), rissig = farbe(0xffffff, { map: leder }), rechts = polster(), heilesLeder = rechts[0].material;
  nimm('polster', [X, 1.02, Z], ...rechts); nimm('polsterlinks', [-X, 1.02, Z], ...polster());

  // Links: Abdeckung, darunter Platine und Kabel
  const gitter = malflaeche(300, 300, (g, b, h) => { maleMetall(g, b, h, '#b4bac2'); g.fillStyle = '#4c5462'; for (let i = 1; i < 5; i++) for (let k = 0; k < i * 7; k++) { const w = k / (i * 7) * 6.283; g.beginPath(); g.arc(150 + Math.cos(w) * i * 24, 150 + Math.sin(w) * i * 24, 6, 0, 7); g.fill(); } });
  nimm('platte', [-X, .92, Z], scheibe(2.3, .1, F.metall), bemalt(kreis(2.26), gitter, .11));
  const platine = bildpaar(260, 260, (g, b, h, kaputt) => {
    g.fillStyle = '#2f7f78'; g.fillRect(0, 0, b, h); g.strokeStyle = '#6fae8d'; g.lineWidth = 4; for (let i = 0; i < 8; i++) { const w = i / 8 * 6.283; g.beginPath(); g.moveTo(130 + Math.cos(w) * 50, 130 + Math.sin(w) * 50); g.lineTo(130 + Math.cos(w) * 100, 130 + Math.sin(w) * 100); g.stroke(); g.fillStyle = '#d9b45a'; g.beginPath(); g.arc(130 + Math.cos(w) * 102, 130 + Math.sin(w) * 102, 9, 0, 7); g.fill(); }
    g.fillStyle = '#23283a'; g.strokeStyle = '#11151f'; g.fillRect(92, 92, 76, 76); g.strokeRect(92, 92, 76, 76); g.fillStyle = '#d8a06a'; g.fillRect(186, 116, 26, 40); g.fillStyle = '#e8dcc0'; g.fillRect(48, 112, 22, 40);
    if (kaputt) { maleRuss(g, 150, 126, 92); g.strokeStyle = '#e8824a'; g.lineWidth = 4; g.beginPath(); g.moveTo(110, 110); g.lineTo(134, 128); g.lineTo(128, 144); g.lineTo(152, 158); g.stroke(); }
  });
  const platineOben = bemalt(kreis(1.22), platine.gut, .215); nimm('verstaerker', [-X, .3, Z - .75], scheibe(1.26, .2, F.platine), platineOben);

  // Spiralkabel: vom Halter in der Muschel nach vorne in die Mitte, am Ende der Stecker für die Buchse
  const spirale = []; for (let i = 0; i <= 840; i++) { const w = -2.6 - i / 840 * 10.36, d = i / 840 * 6.283 * 52, r = 1.05 + i / 840 * .5 + Math.cos(d) * .22; spirale.push([3.55 + Math.cos(w) * r, -.02 + Math.sin(d) * .22, 4.9 + Math.sin(w) * r]); }
  const [ax, ay, az] = spirale[0], [ex, ey, ez] = spirale[840];
  const bruch = new THREE.Group(); for (let i = 0; i < 5; i++) bruch.add(rohr([[-.05 + i * .02, .2, 2.7], [-.24 + i * .12, .34 + (i % 2) * .12, 3.05], [-.3 + i * .16, .3, 3.4]], .035, F.orange, 8, .012)); bruch.add(kiste(.5, .3, .12, 0xc9673a, 0, .05, 2.86));
  const heil = rohr([[0, .16, 2.5], [.05, .12, 3.1], [.3, .05, 3.7]], .16, KABEL, 12);
  // Geflickt: zwei glänzende Lötstellen auf dem Kabel
  const zinn = new THREE.Group(); for (const [x, z] of [[.03, 2.95], [.14, 3.32]]) { const m = mitUmriss(new THREE.Mesh(new THREE.SphereGeometry(.27, 14, 10), farbe(0xd5dae1)), .03); m.scale.set(1, .85, .8); m.position.set(x, .15, z); zinn.add(m); }
  const halter = nimm('kabel', [-X, .3, Z], zinn, kiste(1.5, .3, .8, F.dunkel, 0, 0, 1.5), kiste(.5, .34, .8, KABEL, 0, .02, 2.2), heil, bruch, rohr([[.25, .06, 3.6], [.9, 0, 4.6], [1.6, 0, 4.7], [ax, ay, az]], .16, KABEL), mitUmriss(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(spirale.map(p => new THREE.Vector3(...p))), 1700, .1, 6), farbe(KABEL)), .02),
    rohr([[ex, ey, ez], [ex + .5, 0, ez - .3], [ex + 1.2, 0, ez + .1]], .15, KABEL, 16), kiste(.9, .36, .36, F.dunkel, ex + 1.6, -.18, ez + .1), kiste(.8, .17, .17, F.gold, ex + 2.4, -.09, ez + .1));
  teile.kabel.mass = [0, .34, 1.5, 1.6, 1.1];
  halter.add(nimm('stecker', [.75, .2, .75], kiste(.3, .06, .7, F.orange, 0, .04, .3, .02), kiste(.75, .28, .55, 0xece1cb, 0, 0, -.1)));
  Object.assign(teile.stecker, { eltern: 'kabel', klein: true, griff: new THREE.Vector3(0, .1, 0) });

  schraube('t1', [X - 2, .5, Z]); schraube('t2', [X + 2, .5, Z]); schraube('p1', [-X - 1.85, 1.02, Z]); schraube('p2', [-X + 1.85, 1.02, Z]); schraube('e1', [-X, .54, Z - 1.72]);
  return {
    gehaeuse, teile, hub: 2.6, loetstelle: new THREE.Vector3(.02, .3, 3.05),
    ablage: {
      quer: { polster: [9.2, -4.6, .75], polsterlinks: [-9.2, -4.6, .75], platte: [-9.2, -.2, .8], verstaerker: [-9.2, 3.4, 1], treiber: [9.2, -.4, .85], kabel: [7.4, 2.6, .62] },
      hoch: { polster: [5.8, -9.4, .62], polsterlinks: [-5.8, -9.4, .62], platte: [-2, -9.4, .66], verstaerker: [5.4, 7.6, .9], treiber: [2, -9.4, .75], kabel: [-4.2, 5.6, .72] }
    },
    anzeige(art) { lampe.material.color.set(art === 'aus' ? 0x5b4a3c : 0xffb060); },
    zustand(b) { zeigeBild(membranOben, membran, b('treiber')); zeigeBild(platineOben, platine, b('verstaerker')); rechts[0].material = b('polster') === 'defekt' ? rissig : heilesLeder; bruch.visible = b('kabel') === 'defekt'; heil.visible = !bruch.visible; zinn.visible = b('kabel') === 'geloetet'; }
  };
}
