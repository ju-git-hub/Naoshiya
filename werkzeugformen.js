// Das teure Werkzeug aus dem Laden, nur für die Bilder am Computer. Gleiche Bausteine wie bei den Geräten.
import * as THREE from './three.module.min.js';
import { F, farbe, rund, kreis, koerper, mitUmriss, kiste, scheibe } from './formen.js';

const ROT = 0xb5533f, CREME = 0xe9dfc8;
const gruppe = (...teile) => { const g = new THREE.Group(); g.add(...teile); return g; };
const platte = (b, h, r, dicke, c, x = 0, y = 0, z = 0) => { const m = mitUmriss(new THREE.Mesh(koerper(rund(b, h, r), dicke), farbe(c))); m.position.set(x, y, z); return m; };
// Runder Stab von a nach b, hinten mit Radius r1, vorne mit r2
function stab(a, b, r1, r2, c) {
  const von = new THREE.Vector3(...a), nach = new THREE.Vector3(...b), weg = nach.clone().sub(von);
  const m = mitUmriss(new THREE.Mesh(new THREE.CylinderGeometry(r2, r1, weg.length(), 24), farbe(c)));
  m.position.copy(von).addScaledVector(weg, .5); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), weg.normalize()); return m;
}
function kabel(c, dicke, ...punkte) {
  return mitUmriss(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(punkte.map(p => new THREE.Vector3(...p))), 48, dicke, 10), farbe(c)), .03);
}
const schraube = (x, z) => gruppe(scheibe(.28, .16, F.metall, x, .3, z), kiste(.36, .03, .07, F.dunkel, x, .46, z, 0));

export const WERKZEUGFORMEN = {
  akkuschrauber: () => gruppe(stab([-3.4, .8, 0], [1.6, .8, 0], .8, .8, F.orange), stab([-3.9, .8, 0], [-3.4, .8, 0], .6, .8, F.dunkel), stab([-1.6, .8, 0], [-.4, .8, 0], .86, .86, F.dunkel), stab([1.6, .8, 0], [2.5, .8, 0], .7, .36, F.dunkel), stab([2.5, .8, 0], [4.6, .8, 0], .16, .12, F.metall), kiste(.9, .12, .4, CREME, .4, 1.55, 0)),
  loetstation: () => gruppe(kiste(3.6, 2.6, 2.6, F.blau, -1.4), kiste(1.8, .8, .08, F.dunkel, -1.7, 1.4, 1.32), stab([-.2, 1.1, 1.3], [-.2, 1.1, 1.55], .36, .36, F.metall), stab([-2.6, .6, 1.3], [-2.6, .6, 1.5], .2, .2, F.orange), stab([-1.7, .6, 1.3], [-1.7, .6, 1.5], .2, .2, F.gold),
    kiste(2.2, .4, 1.8, F.dunkel, 2.2, 0, .3), kiste(1, .2, .8, F.gold, 2.7, .4, .5), stab([1.8, .5, 0], [2.9, 2.2, 0], .34, .4, F.metall), stab([2.9, 2.2, 0], [3.9, 3.7, 0], .28, .34, F.orange), kabel(F.dunkel, .12, [3.9, 3.7, 0], [4.7, 3.6, .4], [4.5, .2, 1.8], [1.4, .14, 2.4], [-.2, .8, 1.6])),
  druckluft: () => gruppe(scheibe(1, 4.2, F.blau), scheibe(1.02, 1.3, CREME, 0, 1.3), scheibe(.72, .3, F.metall, 0, 4.2), scheibe(.4, .7, F.dunkel, 0, 4.5), stab([.3, 4.95, 0], [3.4, 4.5, .4], .1, .08, ROT)),
  mikroskop: () => gruppe(platte(3.6, 3, .6, .4, F.dunkel), scheibe(.8, .1, CREME, 0, .4, .3), kiste(.7, 4.2, .7, F.metall, 0, .4, -1.1), kiste(1.3, 1.1, 2.2, F.blau, 0, 3.2, 0), scheibe(.5, 1.1, F.dunkel, 0, 2.1, .4), stab([-.42, 4.2, .2], [-.55, 5.3, 1], .32, .36, F.dunkel), stab([.42, 4.2, .2], [.55, 5.3, 1], .32, .36, F.dunkel), stab([-.9, 1.9, -1.1], [.9, 1.9, -1.1], .34, .34, F.orange)),
  heizmatte: () => gruppe(platte(5.4, 3.8, .5, .3, F.dunkel), platte(4.6, 3, .3, .1, ROT, 0, .3), ...[-1, 0, 1].map(z => kabel(F.gold, .07, [-1.8, .44, z], [-.9, .44, z - .3], [0, .44, z], [.9, .44, z + .3], [1.8, .44, z])), kabel(F.dunkel, .12, [2.7, .15, 1], [3.6, .14, 1.4], [4, .14, .2], [4.4, .3, -.4]), kiste(1, .5, 1.5, CREME, 4.5, 0, -1), scheibe(.26, .15, F.orange, 4.5, .5, -1)),
  magnetmatte: () => gruppe(platte(5.6, 4, .4, .3, F.blauDunkel), ...[-1.4, 0, 1.4].map(x => kiste(.05, .02, 3.4, CREME, x, .3, 0, 0)), ...[-.7, .7].map(z => kiste(5, .02, .05, CREME, 0, .3, z, 0)), schraube(-2.1, -1.2), schraube(-.7, 0), schraube(.6, -1.3), schraube(2.1, .1), schraube(-2, 1.3), schraube(.8, 1.4)),
  messklemmen: () => gruppe(kabel(ROT, .13, [-3, .14, -1], [-1.4, .14, -1.8], [.2, .14, -.6], [1.4, .3, -.9]), kabel(F.dunkel, .13, [-3, .14, 1.2], [-1.2, .14, .3], [.2, .14, 1.4], [1.4, .3, 1.1]),
    ...[[-.9, ROT], [1.1, F.dunkel]].flatMap(([z, c]) => [stab([1.4, .35, z], [2.8, .5, z], .36, .3, c), kiste(1.5, .14, .34, F.metall, 3.4, .5, z), kiste(1.5, .14, .34, F.metall, 3.4, .16, z), stab([-3.7, .14, z * 1.05], [-3, .14, z * 1.05], .1, .26, c)])),
  pruefgeraet: () => gruppe(platte(4.2, 5.4, .6, .8, F.orange), platte(3.6, 2.5, .3, .1, F.dunkel, 0, .8, -1), ...[.5, 1.1, .8, 1.6, .6].map((l, i) => kiste(.36, .04, l, i === 3 ? ROT : 0x6fae8d, -1.2 + i * .6, .9, -.1 - l / 2, 0)),
    ...[-1.1, 0, 1.1].map(x => scheibe(.36, .2, x ? CREME : F.gold, x, .8, 1.4)), kabel(F.dunkel, .14, [0, .4, -2.7], [.4, .3, -3.6], [2.4, .2, -3.4], [3.2, .14, -1.6]), kiste(.7, .3, 1, F.metall, 3.2, 0, -1.1))
};
