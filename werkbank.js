// Die 3D-Ansicht der Matte: Licht, Kamera, Bewegung der Teile, Lupe.
// zeige(reparatur) sagt nur, wo alles hingehört. Die Teile gleiten dann von selbst dorthin.
import * as THREE from './three.module.min.js';
import { gestapelt } from './raum.js';
import { baueHandy } from './geraete.js';
import { baueTablet } from './tablet.js';
import { baueKonsole } from './konsole.js';
import { bauePc } from './pc.js';
import { baueLaptop } from './laptop.js';
import { baueKopfhoerer } from './kopfhoerer.js';
import { baueKassettenspieler } from './kassettenspieler.js';
import { baueKamera } from './kamera.js';
import { baueBeigaben } from './beigaben.js';
import { befund, istWeg, imMuell, istZu, messbar, putzziele, loesbar, einsetzbar, hatFrisches, sichtbar, steckerSchief, loetbar } from './reparatur.js';

export const BAU = { handy: baueHandy, tablet: baueTablet, konsole: baueKonsole, pc: bauePc, laptop: baueLaptop, kopfhoerer: baueKopfhoerer, kassettenspieler: baueKassettenspieler, kamera: baueKamera };
const NEIGUNG = 1.13; // Blick schräg von oben, passend zur gemalten Matte
const ABSTAND = 60;
const V = (x, y, z) => new THREE.Vector3(x, y, z);

// Freier Platz fürs Gerät zwischen Zettel, Werkzeug und Knöpfen, dazu der Massstab in Punkten pro Einheit.
// `rand`: Abstand der Anzeigen vom oberen Bildschirmrand.
export function platz(b, h, rand = 16) {
  const stapel = gestapelt(b, h);
  const r = stapel ? { x: 0, y: 200 + rand, b, h: h - 200 - rand - 156 } : h <= 480 ? { x: 208, y: 8, b: b - 208 - 72, h: h - 76 } : { x: 264, y: 40, b: b - 264 - 116, h: h - 124 };
  // Schmal heisst: Die ausgebauten Teile liegen näher am Gerät und kleiner.
  const schmal = stapel && r.b / 24 < r.h / 16.6;
  return { ...r, schmal, mass: Math.min(r.h / 16.6, r.b / (schmal ? 17 : 24)) };
}

export function erstelleWerkbank(flaeche, linse) {
  const ruhig = matchMedia('(prefers-reduced-motion: reduce)');
  const bild = new THREE.WebGLRenderer({ canvas: flaeche, alpha: true, antialias: true });
  bild.setPixelRatio(Math.min(2, devicePixelRatio)); bild.shadowMap.enabled = true;
  const szene = new THREE.Scene(), kamera = new THREE.PerspectiveCamera(20, 1, 10, 120), g2 = linse.getContext('2d');
  kamera.position.set(0, Math.sin(NEIGUNG) * ABSTAND, Math.cos(NEIGUNG) * ABSTAND); kamera.lookAt(0, 0, 0);
  const himmel = new THREE.HemisphereLight(0xfff1dc, 0x8a94b8, 1.5), lampe = new THREE.DirectionalLight(0xffe2b8, 2.3);
  lampe.position.set(-9, 26, -8); lampe.castShadow = true; lampe.shadow.mapSize.set(1024, 1024); lampe.shadow.radius = 5;
  Object.assign(lampe.shadow.camera, { left: -18, right: 18, top: 14, bottom: -14, near: 4, far: 50 });
  const tisch = new THREE.Mesh(new THREE.PlaneGeometry(80, 60).rotateX(-Math.PI / 2), new THREE.ShadowMaterial({ opacity: .34 })); tisch.receiveShadow = true;
  szene.add(himmel, lampe, tisch);
  const ringForm = new THREE.RingGeometry(.3, .4, 28), zeichenFarbe = new THREE.MeshBasicMaterial({ color: 0xffac61, depthTest: false, transparent: true, side: THREE.DoubleSide });

  // Jedes Gerät wird erst gebaut, wenn es zum ersten Mal auf der Matte liegt.
  const saetze = {};
  function baueSatz(art) {
    const geraet = BAU[art](), koerper = new THREE.Group(), gruppe = new THREE.Group(), lage = {}, ringe = {};
    koerper.add(geraet.gehaeuse); gruppe.add(koerper);
    const ring = (id, gross, daten) => { const m = new THREE.Mesh(ringForm, zeichenFarbe); m.renderOrder = 5; m.visible = false; m.scale.setScalar(gross); Object.assign(m.userData, daten); gruppe.add(m); ringe[id] = m; };
    const beigaben = baueBeigaben(art, geraet, koerper, () => wecke()), extra = {};
    for (const id of ['fund', 'pfusch']) { extra[id] = { obj: beigaben[id], zug: V(0, 0, 0), dreh: 0, k: 0 }; ring(id, 3); }
    for (const id of Object.keys(beigaben.belag)) ring('putz-nass-' + id, 3);
    // lage: k = 0 eingebaut, 1 ausgebaut, dazu wohin das Teil gerade gezogen wird
    for (const [id, t] of Object.entries(geraet.teile)) {
      lage[id] = { k: 0, ziel: 0, zug: V(0, 0, 0), dreh: 0, fort: false, fall: 0 }; if (!t.eltern) gruppe.add(t.obj);
      if (t.dreh) ring(id, 1, { vorne: !!t.achse.z }); else if (t.klein) ring(id, 1.9); else if (id === 'chip') ring(id, 3);
    }
    geraet.kontakte?.forEach((_, i) => ring('mess' + i, 1.4));
    for (const [id, p] of Object.entries(geraet.putz || {})) ring('putz-' + id, p.gross, { vorne: p.vorne });
    if (geraet.loetstelle) ring('loet', 2.4);
    // Punkte an der Kante fürs Plektrum
    const punkte = (geraet.kante || []).map(p => { const m = new THREE.Mesh(new THREE.SphereGeometry(.13, 10, 8), zeichenFarbe); m.position.copy(p); m.renderOrder = 5; m.visible = false; koerper.add(m); return m; });
    szene.add(gruppe); return { geraet, koerper, gruppe, lage, ringe, punkte, beigaben, extra };
  }
  let geraet, koerper, gruppe, lage, ringe, punkte, beigaben, extra;
  function nimmGeraet(art) {
    if (gruppe) gruppe.visible = false;
    ({ geraet, koerper, gruppe, lage, ringe, punkte, beigaben, extra } = saetze[art] ??= baueSatz(art)); gruppe.visible = true;
  }

  let r = null, werkzeug = null, w = 1, h = 1, p = platz(1, 1), bis = 0, laeuft = false, zuletzt = 0, art = 'aus', offen = false, gemessen = [], hilfe = false;
  const haltung = { x: 0, y: 0, hoch: 0 }, soll = { x: 0, y: 0, hoch: 0 }, dreh = { x: 0, y: 0 };

  function anpassen() {
    w = flaeche.clientWidth || innerWidth; h = flaeche.clientHeight || innerHeight; p = platz(w, h, document.getElementById('oben')?.offsetTop);
    bild.setSize(w, h, false); kamera.aspect = w / h; kamera.fov = 2 * Math.atan(h / p.mass / 2 / ABSTAND) * 180 / Math.PI;
    // Die gemalte Matte liegt immer unter dem Gerät, und so gross, dass am Rand nichts durchscheint.
    const neben = -mitte()[0], stil = flaeche.parentNode.style;
    stil.setProperty('--matte', neben + 'px'); stil.setProperty('--gross', Math.max(1.12, 1.01 + 2 * Math.abs(neben) / w));
    ansicht(); wecke();
  }
  const mitte = () => [w / 2 - (p.x + p.b / 2), h / 2 - (p.y + p.h / 2)];
  function ansicht() { const [x, y] = mitte(); kamera.setViewOffset(w, h, x, y, w, h); kamera.updateMatrixWorld(); }
  function wecke(ms = 900) { bis = Math.max(bis, performance.now() + ms); if (!laeuft && offen) { laeuft = true; zuletzt = performance.now(); requestAnimationFrame(rahmen); } }

  // --- Bewegung ---
  const a = V(0, 0, 0), b = V(0, 0, 0), q = new THREE.Quaternion(), flach = new THREE.Quaternion();
  const weich = k => k * k * (3 - 2 * k);
  function stelle(dt) {
    const f = ruhig.matches ? 1 : 1 - Math.exp(-dt * 9);
    soll.x = (geraet.neige?.(werkzeug, istZu(r)) || 0) + dreh.x; soll.y = dreh.y; soll.hoch = Math.abs(soll.x) * 6.5 + Math.abs(soll.y) * 1.2;
    for (const n of ['x', 'y', 'hoch']) haltung[n] += (soll[n] - haltung[n]) * f;
    koerper.rotation.set(haltung.x, haltung.y, 0); koerper.position.set(0, haltung.hoch, haltung.hoch * .55); koerper.updateMatrixWorld(true);
    // Fundsache und Pfusch: folgen dem Finger, beim Lösen werden sie kleiner und verschwinden.
    for (const [id, e] of Object.entries(extra)) {
      const da = !!r[id] && r[id].art !== 'stecker' && !istZu(r), weg = !!r[id]?.weg;
      e.k = weg ? ruhig.matches ? 1 : Math.min(1, e.k + dt / .24) : 0; e.obj.visible = da && e.k < 1; if (!e.obj.visible) continue;
      if (!e.gezogen && !weg) e.zug.multiplyScalar(1 - f);
      const lot = r[id].art === 'lot'; e.obj.position.copy(e.obj.userData.ort).add(e.zug); e.obj.position.y += lot ? 0 : e.dreh * .5; e.obj.rotation.y = lot ? 0 : e.dreh * 14;
      e.obj.scale.setScalar(Math.max(.01, (1 - weich(e.k)) * (lot ? 1 - e.dreh * .7 : 1)));
    }
    for (const [id, t] of Object.entries(geraet.teile)) {
      const l = lage[id], schritt = ruhig.matches ? 1 : dt / (t.dreh ? .5 : .42);
      l.k = l.ziel > l.k ? Math.min(l.ziel, l.k + schritt) : Math.max(l.ziel, l.k - schritt);
      if (!l.gezogen && !l.fort) l.zug.multiplyScalar(1 - f);
      l.fall = l.fort ? ruhig.matches ? 1 : Math.min(1, l.fall + dt / .24) : 0;
      const k = weich(l.k), o = t.obj, schief = id === 'stecker' && steckerSchief(r) ? .4 : 0;
      if (t.eltern) { o.position.copy(t.heim).add(l.zug); o.position.x -= k * .75; o.position.y += k * .35; o.rotation.set(0, schief, k * .35); continue; }
      a.copy(t.heim); if (id === 'chip' && r.lose) a.y += .1;
      if (t.achse) a.addScaledVector(t.achse, l.dreh * .55);
      koerper.localToWorld(a); q.copy(koerper.quaternion);
      let gross = 1;
      if (t.dreh) b.set(-(p.schmal ? 11 : 14), .3, -3); // Schale
      else { const [x, z, s] = geraet.ablage[p.schmal ? 'hoch' : 'quer'][id]; b.set(x, t.auf || .02, z); gross = s; }
      o.position.lerpVectors(a, b, k).add(l.zug); o.position.y += Math.sin(Math.PI * k) * geraet.hub;
      o.quaternion.slerpQuaternions(q, flach, k); o.scale.setScalar(1 + (gross - 1) * k); if (schief) o.rotateY(schief);
      if (t.dreh) { t.dreh.rotation.set(t.achse.z ? Math.PI / 2 : 0, 0, 0); t.dreh.rotateY(l.dreh * 14 + k * 9); o.visible = l.k < 1; }
      else { o.visible = l.fall < 1; if (l.fall) o.scale.multiplyScalar(Math.max(.01, 1 - weich(l.fall))); }
    }
    szene.updateMatrixWorld(true);
    for (const [id, m] of Object.entries(ringe)) if (m.visible) {
      ort(id, m.position); m.quaternion.copy(koerper.quaternion);
      if (m.userData.vorne) m.position.addScaledVector(a.set(0, 0, 1).applyQuaternion(koerper.quaternion), .12);
      else { m.rotateX(-Math.PI / 2); m.position.y += .3; }
    }
  }
  // Ort eines kleinen Ziels in der Welt: Messpunkt, Putzstelle, Griff oder Teil
  function ort(id, ziel = V(0, 0, 0)) {
    if (id.startsWith('mess')) return geraet.kontakte[+id[4]].getWorldPosition(ziel);
    if (id === 'loet') return geraet.teile.kabel.obj.localToWorld(ziel.copy(geraet.loetstelle));
    if (extra[id]) return extra[id].obj.getWorldPosition(ziel);
    if (id.startsWith('putz-nass-')) return beigaben.belag[id.slice(10)].getWorldPosition(ziel);
    if (id.startsWith('putz-')) { const s = geraet.putz[id.slice(5)]; return (s.teil ? geraet.teile[s.teil].obj : koerper).localToWorld(ziel.copy(s.ort)); }
    const t = geraet.teile[id];
    return t.griff ? t.obj.localToWorld(ziel.copy(t.griff)) : t.obj.getWorldPosition(ziel);
  }
  function aufBild(v) { const s = v.clone().project(kamera); return { x: (s.x + 1) / 2 * w, y: (1 - s.y) / 2 * h }; }

  function rahmen(zeit) {
    if (!offen || !r) { laeuft = false; return; }
    const dt = Math.min(.05, (zeit - zuletzt) / 1000); zuletzt = zeit;
    stelle(dt); male(zeit);
    if (zeit < bis || art === 'flackern' && !ruhig.matches) requestAnimationFrame(rahmen); else laeuft = false;
  }
  function male(zeit = performance.now()) {
    // Das Flackern bleibt langsam, damit es niemandem schadet.
    geraet.anzeige(art, art === 'flackern' && !ruhig.matches ? Math.floor(zeit / 420) % 2 : 0, { riss: 'ganz', defekt: 'fein' }[befund(r, 'bildschirm')]);
    if (lupe) maleLupe();
    bild.render(szene, kamera);
  }

  // --- Lupe: derselbe Ausschnitt, vergrössert gerendert ---
  let lupe = null, LUPE = 2.4;
  function maleLupe() {
    const d = linse.clientWidth, [x, y] = mitte(), dichte = bild.getPixelRatio(), n = Math.min(d, w, h);
    linse.width = linse.height = Math.round(n * dichte);
    kamera.setViewOffset(w, h, x + lupe.x - w / 2 / LUPE, y + lupe.y - h / 2 / LUPE, w / LUPE, h / LUPE);
    bild.render(szene, kamera);
    g2.fillStyle = '#35566f'; g2.fillRect(0, 0, linse.width, linse.height);
    const kante = linse.width; g2.drawImage(flaeche, (flaeche.width - kante) / 2, (flaeche.height - kante) / 2, kante, kante, 0, 0, kante, kante);
    ansicht();
  }

  // --- Treffen ---
  const strahl = new THREE.Raycaster(), zeiger = new THREE.Vector2();
  // Von den kleinen Zielen das nächste. Finger sind ungenau, darum zählt auch knapp daneben.
  function nahe(x, y, liste, grenze) {
    let bestes = null, weite = 1e9;
    for (const id of liste) { const s = aufBild(ort(id)), d = Math.hypot(s.x - x, s.y - y); if (d < Math.max(grenze, p.mass * .6) && d < weite) { bestes = id; weite = d; } }
    return bestes;
  }
  function triff(x, y) {
    const { teile } = geraet, geht = loesbar(r), zurueck = einsetzbar(r);
    zeiger.set(x / w * 2 - 1, 1 - y / h * 2); strahl.setFromCamera(zeiger, kamera);
    const treffer = strahl.intersectObjects([koerper, ...Object.values(teile).filter(t => !t.eltern && t.obj.visible).map(t => t.obj)], true).find(t => t.object.visible && !punkte.includes(t.object));
    let teil = treffer ? treffer.object.userData.teil || 'gehaeuse' : null;
    if (teile[teil]?.eltern && istWeg(r, teile[teil].eltern)) teil = teile[teil].eltern;
    if (teile[teil]?.dreh) teil = null;
    const da = sichtbar(r), ziele = putzziele(r);
    return {
      teil, extra: da && (teil === da || nahe(x, y, [da], 26)) ? da : null,
      schraube: nahe(x, y, geht.filter(id => teile[id]?.dreh), 26),
      klein: nahe(x, y, Object.keys(teile).filter(id => teile[id].klein && (geht.includes(id) || teile[id].eltern && zurueck.includes(id))), 26),
      punkt: messbar(r) ? nahe(x, y, ['mess0', 'mess1'], 24) : null,
      loet: loetbar(r) && !!nahe(x, y, ['loet'], 36),
      putz: ziele.includes('nass-' + teil) ? 'nass-' + teil : nahe(x, y, ziele.filter(id => !id.startsWith('nass-')).map(id => 'putz-' + id), 40)?.slice(5) || null
    };
  }

  function zeichen() {
    if (!r) return;
    // Ohne Tipp zeigt die Matte nur, was ich selber schon berührt habe.
    const geht = hilfe ? loesbar(r) : [], frisch = hatFrisches(r);
    // Beim Zusammenbauen zeigt es das neue Teil, danach der Reihe nach die übrigen.
    const neuDraussen = r.neu.filter(id => istWeg(r, id)), zurueck = !hilfe || !frisch || r.lose || r.muell.length ? [] : neuDraussen.length ? neuDraussen : einsetzbar(r);
    for (const [id, t] of Object.entries(geraet.teile)) {
      if (t.dreh) ringe[id].visible = geht.includes(id) && (werkzeug ? werkzeug === 'schraubenzieher' : !frisch);
      else if (id === 'chip') ringe[id].visible = ((geht.includes(id) && !frisch || hilfe && r.lose) && werkzeug === 'loetkolben') || zurueck.includes(id);
      else if (t.klein) ringe[id].visible = (geht.includes(id) && !frisch && !['messgeraet', 'lupe'].includes(werkzeug)) || zurueck.includes(id);
      else {
        // Nächstes Teil von Hand oder mit dem Saugnapf: leicht heller
        const hell = zurueck.includes(id) ? .5 : geht.includes(id) && !frisch ? .16 : 0;
        t.obj.traverse(m => {
          if (m.userData.teil !== id) return;
          if (m.material?.emissive) { m.material.emissive.set(0xffac61); m.material.emissiveIntensity = hell; }
          else if (m.material?.map) m.material.color.set(hell > .3 ? 0xffd9a0 : 0xffffff);
        });
      }
    }
    geraet.kontakte?.forEach((_, i) => { const m = ringe['mess' + i]; m.visible = werkzeug === 'messgeraet' && messbar(r) && (hilfe || gemessen.includes('mess' + i)); m.scale.setScalar(gemessen.includes('mess' + i) ? 2 : 1.4); });
    for (const id of Object.keys(geraet.putz || {})) ringe['putz-' + id].visible = hilfe && werkzeug === 'pinsel' && putzziele(r).includes(id);
    for (const id of Object.keys(beigaben.belag)) ringe['putz-nass-' + id].visible = hilfe && werkzeug === 'pinsel' && putzziele(r).includes('nass-' + id);
    if (ringe.loet) ringe.loet.visible = hilfe && !frisch && werkzeug === 'loetkolben' && loetbar(r);
    for (const id of Object.keys(extra)) ringe[id].visible = hilfe && sichtbar(r) === id;
    const rand = loesbar(r).includes('rand') && werkzeug === 'plektrum'; punkte.forEach(m => { m.visible = rand && !!m.userData.fertig !== hilfe; });
  }
  new ResizeObserver(anpassen).observe(flaeche);

  return {
    // `sofort` setzt alles ohne Bewegung hin, zum Beispiel nach dem Laden.
    zeige(neu, sofort) {
      r = neu;
      for (const [id, l] of Object.entries(lage)) {
        l.ziel = istWeg(r, id) && !(id === 'chip' && r.lose) ? 1 : 0; l.gezogen = false;
        if (l.fort !== imMuell(r, id)) { l.fort = !l.fort; if (!l.fort) l.zug.set(0, 0, 0); }
        if (!l.ziel || sofort) l.dreh = 0;
        if (sofort) { l.k = l.ziel; l.fall = l.fort ? 1 : 0; l.zug.set(0, 0, 0); }
      }
      if (!istWeg(r, 'rand')) punkte.forEach(m => { m.userData.fertig = false; });
      if (r.fund) beigaben.setzeFund(r.fund.id); if (r.pfusch) beigaben.setzePfusch(r.pfusch);
      for (const [id, e] of Object.entries(extra)) { e.gezogen = false; if (!r[id]?.weg) e.dreh = 0; if (sofort) { e.k = r[id]?.weg ? 1 : 0; e.zug.set(0, 0, 0); } }
      for (const [id, m] of Object.entries(beigaben.belag)) { m.visible = !!r.nass?.includes(id); m.material.opacity = 1; }
      geraet.zustand(id => befund(r, id), r); for (const id of Object.keys(geraet.putz || {})) geraet.putze(0, id);
      zeichen(); wecke();
    },
    oeffne(typ) { nimmGeraet(typ); offen = true; art = 'aus'; dreh.x = dreh.y = 0; anpassen(); },
    schliesse() { offen = false; },
    werkzeug(id) { werkzeug = id; dreh.x = dreh.y = 0; gemessen = []; zeichen(); wecke(); },
    hilfe(an) { if (hilfe === an) return; hilfe = an; zeichen(); wecke(); },
    gemessen(liste) { gemessen = liste; zeichen(); wecke(); },
    anzeige(neu) { art = neu; wecke(); },
    triff, punktVon: id => aufBild(ort(id)),
    istKlein: id => !!extra[id] || !!geraet.teile[id].klein,
    // Ein Teil folgt dem Finger. dx und dy in Bildpunkten, `hebe` hebt es zusätzlich an.
    ziehe(id, dx, dy, hebe = 0) {
      const l = lage[id] || extra[id]; l.gezogen = true; l.zug.set(dx / p.mass, Math.min(geraet.hub, Math.hypot(dx, dy) / p.mass) + hebe, dy / p.mass / Math.sin(NEIGUNG)); wecke();
    },
    lass(id) { (lage[id] || extra[id]).gezogen = false; wecke(); },
    schraube(id, anteil) { (lage[id] || extra[id]).dreh = anteil; wecke(); },
    drehe(dx, dy) { dreh.y = Math.max(-.7, Math.min(.7, dreh.y + dx * .006)); dreh.x = Math.max(-1.1, Math.min(.5, dreh.x + dy * .006)); wecke(); },
    putze(anteil, id) { if (id.startsWith('nass-')) beigaben.belag[id.slice(5)].material.opacity = Math.max(0, 1 - anteil); else geraet.putze(anteil, id); wecke(); },
    // Kante fürs Plektrum: löst alle Punkte nahe beim Finger, gibt den Anteil zurück.
    kante(x, y) {
      for (const m of punkte) { const s = aufBild(m.getWorldPosition(V(0, 0, 0))); if (Math.hypot(s.x - x, s.y - y) < Math.max(24, p.mass)) m.userData.fertig = true; }
      zeichen(); wecke(); return punkte.filter(m => m.userData.fertig).length / punkte.length;
    },
    // Besseres Werkzeug: stärkere Lupe, helleres Licht.
    ausbau({ lupe, lampe: hell }) { LUPE = lupe; lampe.intensity = hell ? 2.8 : 2.3; himmel.intensity = hell ? 1.75 : 1.5; wecke(); },
    lupe(ort) { lupe = ort; wecke(ort ? 120 : 60); }
  };
}