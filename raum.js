// Der gemalte Raum: Grösse, drei Blicke, Stimmungen, Regen und der Kunde am Fenster.
import { ZEITEN } from './werte.js';

const FORMAT = 16 / 9;
const ANSICHTEN = ['links', 'vorne', 'rechts'];
const PFOSTEN = 48; // Breite wie in style.css
const FEDER = 'cubic-bezier(.22, 1, .36, 1)';

// Auf fast quadratischen Bildschirmen (aufgeklapptes Falthandy) ist so viel der Bildbreite zu sehen,
// dass Regal, Fenster und Computer ohne Ziehen Platz haben. Darunter kommt der Tresen.
const SICHTBAR = .72;
// Auf der Matte stehen Zettel, Gerät und Werkzeug dort aber schon untereinander.
export const gestapelt = (b, h) => b < h * 1.2;

// Wie gross das Bild sein muss, damit es das Fenster füllt. Im Hochformat bleibt
// am Fenster unten Platz für den Zettel, die Regale (seitlich) füllen fast die ganze Höhe.
export function masse(b, h, seitlich = false) {
  const hoch = b < h * .8;
  const sicht = !hoch ? gestapelt(b, h) ? Math.min(h, b / SICHTBAR / FORMAT) : h : seitlich ? h - 84 : Math.min(h * .66, h - 250);
  const breite = Math.max(b, sicht * FORMAT), hoehe = breite / FORMAT;
  return { hoch, sicht, breite, hoehe, oben: (sicht - hoehe) * (seitlich ? .7 : .45) };
}

export function begrenze(schub, breite, fenster) {
  const max = Math.max(0, (breite - fenster) / 2);
  return Math.min(max, Math.max(-max, schub)) || 0;
}

export function ladeBild(url) {
  const i = new Image(); i.src = url; i.alt = ''; i.draggable = false;
  return i.decode().then(() => i);
}

export function erstelleRaum(spiel, beiBlick) {
  const blick = spiel.querySelector('#blick'), streifen = spiel.querySelector('#streifen');
  const welten = Object.fromEntries(ANSICHTEN.map(a => [a, spiel.querySelector(`[data-ansicht="${a}"] .welt`)]));
  const ruhig = matchMedia('(prefers-reduced-motion: reduce)');
  const schub = { links: 0, vorne: 0, rechts: 0 };
  let m, ansicht = 'vorne', zug = null;

  // --- Grösse und Blick ---
  const weg = () => -(ANSICHTEN.indexOf(ansicht) - 1) * (innerWidth + PFOSTEN);
  function setzeSchub(a, x) { schub[a] = begrenze(x, m[a].breite, innerWidth); welten[a].style.setProperty('--schub', schub[a] + 'px'); }
  function anpassen() {
    m = Object.fromEntries(ANSICHTEN.map(a => [a, masse(innerWidth, innerHeight, a !== 'vorne')]));
    spiel.classList.toggle('hoch', m.vorne.hoch); spiel.classList.toggle('stapel', gestapelt(innerWidth, innerHeight));
    // Die Masse vom Fenster gelten auch für den Zettel, die Regale haben eigene.
    for (const [el, w] of [[spiel, m.vorne], [welten.links.parentNode, m.links], [welten.rechts.parentNode, m.rechts]])
      for (const n of ['sicht', 'breite', 'hoehe', 'oben']) el.style.setProperty('--' + n, w[n] + 'px');
    ANSICHTEN.forEach(a => setzeSchub(a, schub[a]));
    streifen.classList.remove('gleitet');
    streifen.style.setProperty('--weg', weg() + 'px');
  }
  function schaue(a, mittig = true) {
    if (!ANSICHTEN.includes(a)) return;
    ansicht = a;
    streifen.classList.add('gleitet');
    // Auf schmalen Bildschirmen steht rechts der Computer in der Mitte, sonst wäre er nicht zu sehen.
    if (mittig) setzeSchub(a, a === 'rechts' && m.vorne.hoch ? -.176 * m.rechts.breite : 0);
    streifen.style.setProperty('--weg', weg() + 'px');
    beiBlick(a);
  }
  // Rückt eine Stelle im Regal in die Mitte, soweit das Bild reicht. 0 ist ganz links, 1 ganz rechts.
  const rueckeRegal = anteil => setzeSchub('links', (.5 - anteil) * m.links.breite);
  const drehe = r => schaue(ANSICHTEN[Math.min(2, Math.max(0, ANSICHTEN.indexOf(ansicht) + r))]);

  // Ziehen verschiebt zuerst das Bild. Ist der Rand erreicht, dreht sich der Kopf.
  blick.addEventListener('pointerdown', e => {
    if (zug || e.button || e.target.closest('button')) return;
    zug = { id: e.pointerId, x: e.clientX, start: schub[ansicht], rest: 0 };
    blick.setPointerCapture(e.pointerId); blick.classList.add('zieht'); streifen.classList.remove('gleitet');
  });
  blick.addEventListener('pointermove', e => {
    if (!zug || e.pointerId !== zug.id) return;
    const ziel = zug.start + e.clientX - zug.x;
    setzeSchub(ansicht, ziel);
    zug.rest = ziel - schub[ansicht];
    const amEnde = (ansicht === 'links' && zug.rest > 0) || (ansicht === 'rechts' && zug.rest < 0);
    streifen.style.setProperty('--weg', weg() + zug.rest * (amEnde ? .15 : .6) + 'px');
  });
  const loslassen = e => {
    if (!zug || e.pointerId !== zug.id) return;
    const rest = zug.rest; zug = null; blick.classList.remove('zieht');
    const genug = e.type === 'pointerup' && Math.abs(rest) > Math.min(90, innerWidth * .15);
    genug ? drehe(rest > 0 ? -1 : 1) : schaue(ansicht, false);
  };
  blick.addEventListener('pointerup', loslassen);
  blick.addEventListener('pointercancel', loslassen);
  addEventListener('keydown', e => {
    if (e.ctrlKey || e.metaKey || e.altKey || document.querySelector('dialog[open], #titel:not([hidden])')) return;
    if (e.key === 'ArrowLeft') drehe(-1); else if (e.key === 'ArrowRight') drehe(1); else return;
    e.preventDefault();
  });
  addEventListener('resize', anpassen);

  // Am PC verschiebt sich die Gasse leicht mit der Maus, das gibt Tiefe.
  let maus = [0, 0], ist = [0, 0], mausLaeuft = false;
  function folge() {
    ist = ist.map((v, i) => v + (maus[i] - v) * .08);
    spiel.style.setProperty('--mx', ist[0].toFixed(4)); spiel.style.setProperty('--my', ist[1].toFixed(4));
    mausLaeuft = Math.hypot(maus[0] - ist[0], maus[1] - ist[1]) > .002;
    if (mausLaeuft) requestAnimationFrame(folge);
  }
  addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse' || zug || ruhig.matches) return;
    maus = [e.clientX / innerWidth * 2 - 1, e.clientY / innerHeight * 2 - 1];
    if (!mausLaeuft) { mausLaeuft = true; requestAnimationFrame(folge); }
  });

  // --- Stimmung ---
  let stimmungNr = 0;
  async function setzeStimmung(id, sofort) {
    const nr = ++stimmungNr, url = `gasse-${id}.webp`;
    await ladeBild(url);
    if (nr !== stimmungNr) return;
    spiel.dataset.stimmung = id;
    for (const g of spiel.querySelectorAll('.gasse')) {
      const alt = [...g.children], neu = document.createElement('div');
      neu.style.backgroundImage = `url(${url})`; g.append(neu);
      if (sofort) { alt.forEach(x => x.remove()); continue; }
      neu.animate([{ opacity: 0 }, { opacity: 1 }], { duration: ZEITEN.stimmungWechsel, easing: 'ease-in-out' }).finished.then(() => alt.forEach(x => x.remove()), () => {});
    }
    if (id === 'regennacht') starteRegen();
  }

  // --- Regen, auf einer Zeichenfläche pro Blick ---
  const flaechen = ANSICHTEN.map(a => { const c = welten[a].querySelector('.regen'); c.width = 960; c.height = 540; return [a, c.getContext('2d')]; });
  const tropfen = Array.from({ length: 190 }, () => { const nah = Math.random(); return { x: Math.random() * 1040, y: Math.random() * 540, nah, tempo: 620 + nah * 520 }; });
  let regnet = false, zuletzt = 0;
  function zeichneRegen(g, dt) {
    g.clearRect(0, 0, 960, 540); g.lineCap = 'round';
    for (const t of tropfen) {
      t.y += t.tempo * dt; t.x -= t.tempo * .09 * dt;
      if (t.y > 560) { t.y = -30; t.x = Math.random() * 1040; }
      const l = 10 + t.nah * 16;
      g.strokeStyle = `rgba(200, 216, 240, ${.14 + t.nah * .26})`; g.lineWidth = .6 + t.nah * .7;
      g.beginPath(); g.moveTo(t.x, t.y); g.lineTo(t.x + l * .09, t.y - l); g.stroke();
    }
  }
  function regenBild(zeit) {
    if (spiel.dataset.stimmung !== 'regennacht') { regnet = false; return; }
    const dt = Math.min(.05, (zeit - zuletzt) / 1000); zuletzt = zeit;
    flaechen.forEach(([a, g]) => { if (a === ansicht) zeichneRegen(g, dt); });
    requestAnimationFrame(regenBild);
  }
  function starteRegen() {
    if (ruhig.matches) { flaechen.forEach(([, g]) => zeichneRegen(g, 0)); return; }
    if (regnet) return;
    regnet = true; zuletzt = performance.now(); requestAnimationFrame(regenBild);
  }

  // --- Kunde ---
  const kunde = spiel.querySelector('.kunde'), schritt = kunde.querySelector('.schritt'), atem = kunde.querySelector('.atem');
  schritt.style.cssText = 'position:absolute;inset:0';
  // Läuft von der Seite ans Fenster (nachInnen) oder wieder weg, mit leichtem Auf und Ab.
  function gehe(seite, nachInnen, dauer) {
    if (ruhig.matches) return kunde.animate([{ opacity: nachInnen ? 0 : 1 }, { opacity: nachInnen ? 1 : 0 }], { duration: 300, fill: 'forwards' }).finished;
    const aussen = `translate3d(${seite * m.vorne.breite * .66}px, 0, 0)`, innen = 'translate3d(0, 0, 0)';
    const schritte = 5, wippen = Array.from({ length: schritte * 2 + 1 }, (_, i) => ({ transform: `translate3d(0, ${i % 2 ? -1.1 : 0}%, 0)`, easing: 'ease-in-out' }));
    schritt.animate(wippen, { duration: dauer * .85 });
    return kunde.animate([{ transform: nachInnen ? aussen : innen }, { transform: nachInnen ? innen : aussen }],
      { duration: dauer, easing: nachInnen ? 'cubic-bezier(.3, .5, .45, 1)' : 'cubic-bezier(.5, 0, .75, .6)', fill: 'forwards' }).finished;
  }
  function zeige(bild) {
    const alt = [...atem.children]; if (alt.includes(bild)) return;
    atem.append(bild);
    if (!alt.length) return;
    // Das alte Bild bleibt darunter, bis das neue ganz da ist, sonst scheint die Gasse durch.
    bild.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 240, easing: FEDER }).finished.then(() => alt.forEach(x => x.remove()), () => {});
  }
  let seite = 1;
  async function kundeKommt(bild, sofort) {
    seite = Math.random() < .5 ? -1 : 1;
    atem.replaceChildren(bild); kunde.hidden = false;
    if (sofort) return;
    await gehe(seite, true, ZEITEN.kommen);
  }
  async function kundeGeht() {
    await gehe(-seite, false, ZEITEN.gehen);
    kundeWeg();
  }

  anpassen();
  function kundeWeg() { kunde.hidden = true; kunde.getAnimations().forEach(a => a.cancel()); atem.replaceChildren(); }
  return { schaue, rueckeRegal, kundeWeg, setzeStimmung, kundeKommt, kundeGeht, zeige, get ansicht() { return ansicht; } };
}
