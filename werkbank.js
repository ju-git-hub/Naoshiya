// Die 3D-Ansicht der Matte: Licht, Kamera, Bewegung der Teile, Lupe.
// zeige(reparatur) sagt nur, wo alles hingehört. Die Teile gleiten dann von selbst dorthin.
import * as THREE from './three.module.min.js';
import { baueHandy } from './geraete.js';
import { baueTablet } from './tablet.js';
import { baueKonsole } from './konsole.js';
import { bauePc } from './pc.js';
import { befund, istWeg, imMuell, istZu, messbar, putzziele, loesbar, einsetzbar, hatFrisches } from './reparatur.js';

const BAU = { handy: baueHandy, tablet: baueTablet, konsole: baueKonsole, pc: bauePc };
const NEIGUNG = 1.13; // Blick schräg von oben, passend zur gemalten Matte
const ABSTAND = 60;
const V = (x, y, z) => new THREE.Vector3(x, y, z);

// Freier Platz fürs Gerät zwischen Zettel, Werkzeug und Knöpfen, dazu der Massstab in Punkten pro Einheit.
export function platz(b, h) {
  const hoch = b < h;
  const r = hoch ? { x: 0, y: 216, b, h: h - 216 - 156 } : h <= 480 ? { x: 208, y: 8, b: b - 208 - 72, h: h - 76 } : { x: 264, y: 40, b: b - 264 - 116, h: h - 124 };
  return { ...r, hoch, mass: Math.min(r.h / 16.6, r.b / (hoch ? 17 : 24)) };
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
    // lage: k = 0 eingebaut, 1 ausgebaut, dazu wohin das Teil gerade gezogen wird
    for (const [id, t] of Object.entries(geraet.teile)) {
      lage[id] = { k: 0, ziel: 0, zug: V(0, 0, 0), dreh: 0, fort: false, fall: 0 }; if (!t.eltern) gruppe.add(t.obj);
      if (t.dreh) ring(id, 1, { vorne: !!t.achse.z }); else if (t.klein) ring(id, 1.9); else if (id === 'chip') ring(id, 3);
    }
    geraet.kontakte?.forEach((_, i) => ring('mess' + i, 1.4));
    for (const [id, p] of Object.entries(geraet.putz || {})) ring('putz-' + id, p.gross, { vorne: p.vorne });
    // Punkte an der Kante fürs Plektrum
    const punkte = (geraet.kante || []).map(p => { const m = new THREE.Mesh(new THREE.SphereGeometry(.13, 10, 8), zeichenFarbe); m.position.copy(p); m.renderOrder = 5; m.visible = false; koerper.add(m); return m; });
    szene.add(gruppe); return { geraet, koerper, gruppe, lage, ringe, punkte };
  }
  let geraet, koerper, gruppe, lage, ringe, punkte;
  function nimmGeraet(art) {
    if (gruppe) gruppe.visible = false;
    ({ geraet, koerper, gruppe, lage, ringe, punkte } = saetze[art] ??= baueSatz(art)); gruppe.visible = true;
  }

  let r = null, werkzeug = null, w = 1, h = 1, p = platz(1, 1), bis = 0, laeuft = false, zuletzt = 0, art = 'aus', offen = false, gemessen = [];
  const haltung = { x: 0, y: 0, hoch: 0 }, soll = { x: 0, y: 0, hoch: 0 }, dreh = { x: 0, y: 0 };

  function anpassen() {
    w = flaeche.clientWidth || innerWidth; h = flaeche.clientHeight || innerHeight; p = platz(w, h);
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
    for (const [id, t] of Object.entries(geraet.teile)) {
      const l = lage[id], schritt = ruhig.matches ? 1 : dt / (t.dreh ? .5 : .42);
      l.k = l.ziel > l.k ? Math.min(l.ziel, l.k + schritt) : Math.max(l.ziel, l.k - schritt);
      if (!l.gezogen && !l.fort) l.zug.multiplyScalar(1 - f);
      l.fall = l.fort ? ruhig.matches ? 1 : Math.min(1, l.fall + dt / .24) : 0;
      const k = weich(l.k), o = t.obj;
      if (t.eltern) { o.position.copy(t.heim).add(l.zug); o.position.x -= k * .75; o.position.y += k * .35; o.rotation.z = k * .35; continue; }
      a.copy(t.heim); if (id === 'chip' && r.lose) a.y += .1;
      if (t.achse) a.addScaledVector(t.achse, l.dreh * .55);
      koerper.localToWorld(a); q.copy(koerper.quaternion);
      let gross = 1;
      if (t.dreh) b.set(-(p.hoch ? 11 : 14), .3, -3); // Schale
      else { const [x, z, s] = geraet.ablage[p.hoch ? 'hoch' : 'quer'][id]; b.set(x, t.auf || .02, z); gross = s; }
      o.position.lerpVectors(a, b, k).add(l.zug); o.position.y += Math.sin(Math.PI * k) * geraet.hub;
      o.quaternion.slerpQuaternions(q, flach, k); o.scale.setScalar(1 + (gross - 1) * k);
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
    return {
      teil,
      schraube: nahe(x, y, geht.filter(id => teile[id]?.dreh), 26),
      klein: nahe(x, y, Object.keys(teile).filter(id => teile[id].klein && (geht.includes(id) || teile[id].eltern && zurueck.includes(id))), 26),
      punkt: messbar(r) ? nahe(x, y, ['mess0', 'mess1'], 24) : null,
      putz: nahe(x, y, putzziele(r).map(id => 'putz-' + id), 40)?.slice(5) || null
    };
  }

  function zeichen() {
    if (!r) return;
    const geht = loesbar(r), frisch = hatFrisches(r);
    // Beim Zusammenbauen zeigt es das neue Teil, danach der Reihe nach die übrigen.
    const neuDraussen = r.neu.filter(id => istWeg(r, id)), zurueck = !frisch || r.lose || r.muell.length ? [] : neuDraussen.length ? neuDraussen : einsetzbar(r);
    for (const [id, t] of Object.entries(geraet.teile)) {
      if (t.dreh) ringe[id].visible = geht.includes(id) && (werkzeug ? werkzeug === 'schraubenzieher' : !frisch);
      else if (id === 'chip') ringe[id].visible = ((geht.includes(id) && !frisch || r.lose) && werkzeug === 'loetkolben') || zurueck.includes(id);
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
    geraet.kontakte?.forEach((_, i) => { const m = ringe['mess' + i]; m.visible = werkzeug === 'messgeraet' && messbar(r); m.scale.setScalar(gemessen.includes('mess' + i) ? 2 : 1.4); });
    for (const id of Object.keys(geraet.putz || {})) ringe['putz-' + id].visible = werkzeug === 'pinsel' && putzziele(r).includes(id);
    const rand = geht.includes('rand') && werkzeug === 'plektrum'; punkte.forEach(m => { m.visible = rand && !m.userData.fertig; });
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
      geraet.zustand(id => befund(r, id), r); for (const id of Object.keys(geraet.putz || {})) geraet.putze(0, id);
      zeichen(); wecke();
    },
    oeffne(typ) { nimmGeraet(typ); offen = true; art = 'aus'; dreh.x = dreh.y = 0; anpassen(); },
    schliesse() { offen = false; },
    werkzeug(id) { werkzeug = id; dreh.x = dreh.y = 0; gemessen = []; zeichen(); wecke(); },
    gemessen(liste) { gemessen = liste; zeichen(); wecke(); },
    anzeige(neu) { art = neu; wecke(); },
    triff, punktVon: id => aufBild(ort(id)),
    istKlein: id => !!geraet.teile[id].klein,
    // Ein Teil folgt dem Finger. dx und dy in Bildpunkten, `hebe` hebt es zusätzlich an.
    ziehe(id, dx, dy, hebe = 0) {
      const l = lage[id]; l.gezogen = true; l.zug.set(dx / p.mass, Math.min(geraet.hub, Math.hypot(dx, dy) / p.mass) + hebe, dy / p.mass / Math.sin(NEIGUNG)); wecke();
    },
    lass(id) { lage[id].gezogen = false; wecke(); },
    schraube(id, anteil) { lage[id].dreh = anteil; wecke(); },
    drehe(dx, dy) { dreh.y = Math.max(-.7, Math.min(.7, dreh.y + dx * .006)); dreh.x = Math.max(-1.1, Math.min(.5, dreh.x + dy * .006)); wecke(); },
    putze(anteil, id) { geraet.putze(anteil, id); wecke(); },
    // Kante fürs Plektrum: löst alle Punkte nahe beim Finger, gibt den Anteil zurück.
    kante(x, y) {
      for (const m of punkte) { const s = aufBild(m.getWorldPosition(V(0, 0, 0))); if (Math.hypot(s.x - x, s.y - y) < Math.max(24, p.mass)) m.userData.fertig = true; }
      zeichen(); wecke(); return punkte.filter(m => m.userData.fertig).length / punkte.length;
    },
    // Besseres Werkzeug: stärkere Lupe, helleres Licht.
    ausbau({ lupe, lampe: hell }) { LUPE = lupe ? 3.2 : 2.4; lampe.intensity = hell ? 2.8 : 2.3; himmel.intensity = hell ? 1.75 : 1.5; wecke(); },
    lupe(ort) { lupe = ort; wecke(ort ? 120 : 60); }
  };
}