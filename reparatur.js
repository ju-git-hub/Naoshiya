// Regeln fürs Prüfen, Zerlegen, Ersetzen und Zusammenbauen, für alle Geräete. Ohne Bildschirm, damit testbar.
// Jede Funktion gibt einen neuen Zustand zurück, oder denselben, wenn der Schritt nicht geht.

const mit = (werkzeug, ...nach) => ({ werkzeug, nach }), schraube = (...nach) => mit('schraubenzieher', ...nach), hand = (...nach) => ({ nach });
// `teile`: Was in der Klammer steht, muss vorher weg sein. Teile mit `hand` zieht man heraus.
// `satz`: was beim Einsetzen von selbst mitkommt, also Schrauben und Klebekante.
// `ersatz`: Teile aus dem Regal. `unterwegs`: Die müssen auch heraus, wenn sie gut sind, weil sie im Weg liegen.
// `offen`: Ist dieses Teil weg, ist das Gerät offen. `schritte`: Hinweise der Reihe nach.
export const GERAETE = {
  handy: {
    teile: {
      s1: schraube(), s2: schraube(), rand: mit('plektrum', 's1', 's2'), bildschirm: mit('saugnapf', 'rand'),
      p1: schraube('bildschirm'), p2: schraube('bildschirm'), platte: hand('p1', 'p2'), stecker: hand('platte'), akku: hand('stecker'),
      b1: schraube('stecker'), ladebuchse: hand('b1'), chip: mit('loetkolben', 'stecker')
    },
    satz: { bildschirm: ['rand', 's1', 's2'], platte: ['p1', 'p2'], stecker: [], akku: [], ladebuchse: ['b1'], chip: [] },
    ersatz: ['bildschirm', 'akku', 'ladebuchse', 'chip'], unterwegs: ['bildschirm'], offen: 'bildschirm', messen: 'akku',
    schritte: { schrauben: ['s1', 's2'], rand: ['rand'], bildschirm: ['bildschirm'], platteSchrauben: ['p1', 'p2'], platte: ['platte'], stecker: ['stecker'] }
  },
  tablet: {
    teile: {
      rand: mit('plektrum'), bildschirm: mit('saugnapf', 'rand'),
      p1: schraube('bildschirm'), p2: schraube('bildschirm'), platte: hand('p1', 'p2'), flachkabel: hand('platte'), stecker: hand('platte'), akku: hand('stecker'),
      l1: schraube('bildschirm'), l2: schraube('bildschirm'), lautsprecher: hand('l1', 'l2')
    },
    satz: { bildschirm: ['rand'], platte: ['p1', 'p2'], flachkabel: [], stecker: [], akku: [], lautsprecher: ['l1', 'l2'] },
    ersatz: ['bildschirm', 'akku', 'flachkabel', 'lautsprecher'], unterwegs: ['bildschirm'], offen: 'bildschirm', messen: 'akku',
    schritte: { rand: ['rand'], bildschirm: ['bildschirm'], platteSchrauben: ['p1', 'p2'], platte: ['platte'] }
  },
  konsole: {
    teile: {
      c1: schraube(), c2: schraube(), deckel: hand('c1', 'c2'),
      v1: schraube('deckel'), v2: schraube('deckel'), luefter: hand('v1', 'v2'), k1: schraube('luefter'), k2: schraube('luefter'), kuehler: hand('k1', 'k2'),
      w1: schraube('deckel'), w2: schraube('deckel'), laufwerk: hand('w1', 'w2'), n1: schraube('deckel'), n2: schraube('deckel'), netzteil: hand('n1', 'n2')
    },
    satz: { deckel: ['c1', 'c2'], luefter: ['v1', 'v2'], kuehler: ['k1', 'k2'], laufwerk: ['w1', 'w2'], netzteil: ['n1', 'n2'] },
    ersatz: ['luefter', 'laufwerk', 'netzteil'], unterwegs: ['luefter'], offen: 'deckel', messen: 'netzteil',
    schritte: { deckelSchrauben: ['c1', 'c2'], deckel: ['deckel'] }
  },
  pc: {
    teile: {
      c1: schraube(), c2: schraube(), deckel: hand('c1', 'c2'),
      arbeitsspeicher: hand('deckel'), g1: schraube('deckel'), grafikkarte: hand('g1'), w1: schraube('deckel'), speicherlaufwerk: hand('w1'), stecker: hand('deckel'),
      h1: schraube('grafikkarte', 'arbeitsspeicher'), h2: schraube('grafikkarte', 'arbeitsspeicher'), hauptplatine: hand('h1', 'h2', 'stecker')
    },
    satz: { deckel: ['c1', 'c2'], arbeitsspeicher: [], grafikkarte: ['g1'], speicherlaufwerk: ['w1'], stecker: [], hauptplatine: ['h1', 'h2'] },
    ersatz: ['arbeitsspeicher', 'grafikkarte', 'speicherlaufwerk', 'hauptplatine'], unterwegs: ['arbeitsspeicher', 'grafikkarte'], offen: 'deckel', messen: null,
    schritte: { deckelSchrauben: ['c1', 'c2'], deckel: ['deckel'] }
  },
  laptop: {
    teile: {
      rand: mit('plektrum'), tastatur: hand('rand'), stecker: hand('tastatur'), akku: hand('stecker'),
      v1: schraube('tastatur'), v2: schraube('tastatur'), luefter: hand('v1', 'v2'), arbeitsspeicher: hand('tastatur')
    },
    satz: { tastatur: ['rand'], stecker: [], akku: [], luefter: ['v1', 'v2'], arbeitsspeicher: [] },
    ersatz: ['tastatur', 'akku', 'luefter', 'arbeitsspeicher'], unterwegs: ['tastatur'], offen: 'tastatur', messen: 'akku',
    schritte: { rand: ['rand'], tastatur: ['tastatur'] }
  },
  // Rechts sitzt der Lautsprecher, links unter der Abdeckung die Platine und das Kabel.
  kopfhoerer: {
    teile: {
      polster: hand(), t1: schraube('polster'), t2: schraube('polster'), treiber: hand('t1', 't2'),
      polsterlinks: hand(), p1: schraube('polsterlinks'), p2: schraube('polsterlinks'), platte: hand('p1', 'p2'),
      stecker: hand('platte'), kabel: hand('stecker'), e1: schraube('platte'), verstaerker: hand('e1', 'stecker')
    },
    satz: { polster: [], treiber: ['t1', 't2'], polsterlinks: [], platte: ['p1', 'p2'], stecker: [], kabel: [], verstaerker: ['e1'] },
    ersatz: ['polster', 'treiber', 'kabel', 'verstaerker'], unterwegs: ['polster'], offen: 'platte', messen: null,
    schritte: { polster: ['polster', 'polsterlinks'], platteSchrauben: ['p1', 'p2'], platte: ['platte'] }
  },
  kassettenspieler: {
    teile: {
      klappe: hand(), kassette: hand('klappe'), c1: schraube('kassette'), c2: schraube('kassette'), deckel: hand('c1', 'c2'),
      riemen: hand('deckel'), m1: schraube('riemen'), motor: hand('m1'), t1: schraube('deckel'), tonkopf: hand('t1'),
      stecker: hand('deckel'), b1: schraube('deckel'), batteriefach: hand('b1', 'stecker')
    },
    satz: { klappe: [], kassette: [], deckel: ['c1', 'c2'], riemen: [], motor: ['m1'], tonkopf: ['t1'], stecker: [], batteriefach: ['b1'] },
    ersatz: ['riemen', 'motor', 'tonkopf', 'batteriefach'], unterwegs: ['riemen'], offen: 'deckel', messen: 'batteriefach',
    schritte: { klappe: ['klappe'], kassette: ['kassette'], deckelSchrauben: ['c1', 'c2'], deckel: ['deckel'] }
  },
  kamera: {
    teile: {
      objektiv: hand(), c1: schraube('objektiv'), c2: schraube('objektiv'), deckel: hand('c1', 'c2'),
      v1: schraube('deckel'), v2: schraube('deckel'), verschluss: hand('v1', 'v2'), stecker: hand('deckel'), akku: hand('stecker'), z1: schraube('deckel'), blitz: hand('z1')
    },
    satz: { objektiv: [], deckel: ['c1', 'c2'], verschluss: ['v1', 'v2'], stecker: [], akku: [], blitz: ['z1'] },
    ersatz: ['objektiv', 'verschluss', 'akku', 'blitz'], unterwegs: ['objektiv'], offen: 'deckel', messen: 'akku',
    schritte: { objektiv: ['objektiv'], deckelSchrauben: ['c1', 'c2'], deckel: ['deckel'] }
  }
};
export const plan = r => GERAETE[r.geraet];
// Die Ursache «platine» sitzt beim Handy in einem einzelnen Chip. «ohne»: Kein Teil ist kaputt, schuld ist etwas anderes.
export const teilVon = ursache => ursache === 'platine' ? 'chip' : ursache === 'ohne' ? null : ursache;
export const kennt = (geraet, defekt) => GERAETE[geraet].ersatz.includes(defekt) || (geraet === 'konsole' && defekt === 'waermeleitpaste');

// --- Besondere Aufträge ---
// zweit: zweites kaputtes Teil. nass: Teile mit Belag nach einem Wasserschaden. fund: etwas, das nicht hineingehört.
// pfusch: was der Vorgänger angerichtet hat. Pro Auftrag kommt höchstens eines davon vor.
// Fundsachen, die selbst der Fehler sind, und was sie auslösen. Alles andere ist ein Andenken und gehört dem Kunden.
export const SCHULDIG = {
  handy: { schraube: 'dunkel', ameisen: 'dunkel' }, tablet: { schraube: 'dunkel', ameisen: 'dunkel' },
  konsole: { muenze: 'knackt', haar: 'heiss' }, pc: { schraube: 'piepst', ameisen: 'piepst' },
  laptop: { ameisen: 'dunkel', haar: 'heiss' }, kopfhoerer: { schraube: 'rauscht', ameisen: 'rauscht' },
  kassettenspieler: { muenze: 'steht', ameisen: 'dunkel' }, kamera: { schraube: 'dunkel', ameisen: 'dunkel' }
};
export const ANDENKEN = ['zettel', 'blatt', 'kranich', 'schluessel', 'muenze'];
// Klebeband klebt auf einem dieser Teile. Es verdeckt den Schaden und hält das Teil fest.
export const KLEBT = { handy: ['akku'], tablet: ['akku', 'flachkabel', 'lautsprecher'], konsole: ['laufwerk', 'netzteil', 'luefter'], pc: ['grafikkarte', 'speicherlaufwerk'], laptop: ['akku', 'luefter', 'arbeitsspeicher'], kopfhoerer: ['kabel', 'verstaerker'], kassettenspieler: ['batteriefach', 'tonkopf'], kamera: ['akku', 'blitz'] };
export const PFUSCH = ['klebeband', 'schraube', 'stecker', 'lot'];
export const WASSERTEILE = { handy: ['akku', 'ladebuchse', 'chip'], tablet: ['akku', 'flachkabel', 'lautsprecher'], konsole: ['luefter', 'laufwerk', 'netzteil'], pc: ['arbeitsspeicher', 'grafikkarte', 'speicherlaufwerk', 'hauptplatine'], laptop: ['akku', 'luefter', 'arbeitsspeicher'], kopfhoerer: ['kabel', 'verstaerker'], kassettenspieler: ['motor', 'tonkopf', 'batteriefach'], kamera: ['akku', 'verschluss', 'blitz'] };
// Diese Teile hält eine zu lange Schraube oder ein Lötklumpen fest.
const SPERRT = { handy: { schraube: 'platte' }, tablet: { schraube: 'platte' }, pc: { schraube: 'hauptplatine', lot: 'hauptplatine' }, kopfhoerer: { schraube: 'verstaerker', lot: 'verstaerker' } };

const aktiv = b => !!b && !b.weg;
const istNass = (r, id) => !!r.nass?.includes(id);
export const klebtAuf = r => aktiv(r.pfusch) && r.pfusch.art === 'klebeband' ? r.pfusch.teil : null;
export const steckerSchief = r => aktiv(r.pfusch) && r.pfusch.art === 'stecker';
// Welche Beigabe ich gerade sehe und anfassen kann: 'fund', 'pfusch' oder null. Einige liegen unter einem Teil versteckt.
export function sichtbar(r) {
  if (istZu(r)) return null;
  if (aktiv(r.fund)) {
    const darueber = r.geraet === 'handy' ? 'platte' : r.geraet === 'konsole' ? { haar: 'luefter', muenze: 'laufwerk' }[r.fund.id] : null;
    return !darueber || istWeg(r, darueber) ? 'fund' : null;
  }
  if (!aktiv(r.pfusch) || r.pfusch.art === 'stecker') return null;
  return r.geraet === 'handy' && r.pfusch.art === 'lot' && !istWeg(r, 'platte') ? null : 'pfusch';
}
// Womit man sie wegbekommt. null: von Hand.
export const beigabeWerkzeug = r => sichtbar(r) === 'pfusch' ? { schraube: 'schraubenzieher', lot: 'loetkolben' }[r.pfusch.art] || null : null;
const erledigt = (r, n = 1) => ({ erledigt: (r.erledigt || 0) + n });
export function nimmBeigabe(r, was) {
  if (!was || sichtbar(r) !== was) return r;
  return { ...r, [was]: { ...r[was], weg: true }, ...(was === 'fund' ? r.fund.schuld : r.pfusch.art !== 'klebeband') ? erledigt(r) : {} };
}
// Diese Teile hält eine Beigabe fest.
function gesperrt(r, id) {
  if (aktiv(r.fund) && r.fund.id === 'haar' && id === 'kuehler') return true;
  if (!aktiv(r.pfusch)) return false;
  const { art, teil } = r.pfusch;
  return id === (art === 'klebeband' ? teil : SPERRT[r.geraet]?.[art]);
}

export function neueReparatur(auftrag) {
  return { geraet: auftrag.geraet, defekt: teilVon(auftrag.ursache), art: auftrag.art || null, raus: [], muell: [], neu: [], gereinigt: false, lose: false, falsch: 0, ...auftrag.sonder };
}
export const istWeg = (r, id) => r.raus.includes(id);
export const imMuell = (r, id) => r.muell.includes(id);
export const istZu = r => !istWeg(r, plan(r).offen);
export const istGanz = r => r.raus.length === 0;

export function loesbar(r) {
  const { teile } = plan(r);
  return Object.keys(teile).filter(id => !istWeg(r, id) && !gesperrt(r, id) && teile[id].nach.every(n => istWeg(r, n)));
}
export function loese(r, id) {
  if (!loesbar(r).includes(id)) return r;
  // Ein schiefer Stecker sitzt nach dem Ausziehen und Einstecken wieder richtig.
  const gerade = id === 'stecker' && steckerSchief(r) ? { pfusch: { ...r.pfusch, weg: true }, ...erledigt(r) } : {};
  return { ...r, raus: [...r.raus, id], ...gerade };
}
// Welches Werkzeug bringt mich diesem Teil näher? null: geht von Hand.
export function werkzeugFuer(r, id) {
  const t = plan(r).teile[id];
  if (!t || istWeg(r, id)) return null;
  const davor = t.nach.find(n => !istWeg(r, n));
  return davor ? werkzeugFuer(r, davor) : t.werkzeug || null;
}

// Einsetzen geht, wenn alles, was darunter liegt, wieder drin ist.
export function einsetzbar(r) {
  const { teile, satz } = plan(r);
  return Object.keys(satz).filter(id => {
    const alle = [id, ...satz[id]];
    if (!alle.some(x => istWeg(r, x)) || imMuell(r, id) || (id === 'chip' && r.lose)) return false;
    return Object.keys(teile).every(x => alle.includes(x) || !istWeg(r, x) || !teile[x].nach.some(n => alle.includes(n)));
  });
}
export function setzeEin(r, id) {
  if (!einsetzbar(r).includes(id)) return r;
  if (id === 'chip') return { ...r, lose: true }; // liegt nur auf, muss noch angelötet werden
  const alle = [id, ...plan(r).satz[id]];
  return { ...r, raus: r.raus.filter(x => !alle.includes(x)) };
}
export function loeteAn(r) {
  return r.lose ? { ...r, lose: false, raus: r.raus.filter(x => x !== 'chip') } : r;
}

// Das Kopfhörerkabel lässt sich flicken, eingebaut oder auf der Matte. Klebeband und Belag müssen vorher weg sein.
export const loetbar = r => r.geraet === 'kopfhoerer' && !r.alt && !istZu(r) && !imMuell(r, 'kabel') && !r.neu.includes('kabel') && klebtAuf(r) !== 'kabel' && !istNass(r, 'kabel');
export function loeteKabel(r) {
  return loetbar(r) && befund(r, 'kabel') === 'defekt' ? { ...r, geloetet: true, ...erledigt(r) } : r;
}

// Ein ausgebautes altes Teil in den Mülleimer. Ein neues behält man, sonst wäre das Geld weg.
export function wirfWeg(r, id) {
  return hindernis(r, id) === 'nochDa' ? { ...r, muell: [...r.muell, id] } : r;
}
// Beim Altgerät ist jedes Teil gut oder kaputt. Ein gutes kommt ins Lager und ist damit weg von der Matte.
// Auch ein neues Teil darf wieder zurück, solange es nicht eingebaut ist.
const neuDraussen = (r, id) => r.neu.includes(id) && istWeg(r, id) && !(id === 'chip' && r.lose);
export const lagert = (r, id) => !!r.alt && (neuDraussen(r, id) || hindernis(r, id) === 'nochDa' && !r.kaputt.includes(id));
export function insLager(r, id) {
  if (!lagert(r, id)) return r;
  const neu = { ...r, muell: [...r.muell, id], neu: r.neu.filter(x => x !== id) };
  return { ...neu, getestet: Math.min(r.getestet || 0, anzahl(neu)) };
}
// Der Einkaufszettel: nur Teile, die ich ausgebaut oder ersetzt habe.
export function teileliste(r) {
  return plan(r).ersatz.filter(id => istWeg(r, id) || r.neu.includes(id))
    .map(id => ({ id, stand: imMuell(r, id) ? 'kaufen' : !r.neu.includes(id) ? 'ausgebaut' : istWeg(r, id) ? 'einbauen' : 'ersetzt' }));
}

// Warum ein Ersatzteil gerade nicht passt. null heisst: nehmen erlaubt.
export function hindernis(r, id) {
  if (!plan(r).ersatz.includes(id)) return 'fremd';
  if (r.neu.includes(id)) return 'schonNeu';
  if (!istWeg(r, id) || (id === 'chip' && r.lose)) return 'nochDrin';
  return imMuell(r, id) ? null : 'nochDa';
}
export function tausche(r, id) {
  if (hindernis(r, id)) return r;
  return { ...r, muell: r.muell.filter(x => x !== id), neu: [...r.neu, id], falsch: r.falsch + (r.alt || fehlerVon(r).some(f => f.teil === id) ? 0 : 1), ...(r.nass && { nass: r.nass.filter(x => x !== id) }) };
}

// Alle kaputten Teile mit ihrer Art.
export const fehlerVon = r => [r.defekt && { teil: r.defekt, art: r.art }, r.zweit].filter(Boolean);
const putzbar = f => f.art === 'staub' || f.teil === 'waermeleitpaste';
const behoben = (r, f) => r.neu.includes(f.teil) || r.gereinigt && putzbar(f) || !!r.geloetet && f.teil === 'kabel';

// Das Teil, an dem es gerade liegt. null: kein Teil ist schuld.
export const diagnose = r => r.alt ? altFehler(r)[0]?.teil || null : fehlerVon(r).find(f => !behoben(r, f))?.teil || null;

// Was der Pinsel gerade erreicht: Buchse, Lüfter, Tonkopf und Objektiv, alte Paste auf dem Prozessor und den Belag nach einem Wasserschaden (nass-Teil).
export function putzziele(r) {
  if (r.alt) return [];
  const nass = istZu(r) ? [] : (r.nass || []).filter(id => !imMuell(r, id) && (id !== 'chip' || istWeg(r, 'platte')));
  return [...trocken(r), ...nass.map(id => 'nass-' + id)];
}
function trocken(r) {
  if (r.geraet === 'handy') return istWeg(r, 'ladebuchse') ? [] : ['ladebuchse'];
  if (r.geraet === 'kamera') return imMuell(r, 'objektiv') ? [] : ['objektiv'];
  if (istZu(r)) return [];
  if (r.geraet === 'laptop') return imMuell(r, 'luefter') ? [] : ['luefter'];
  if (r.geraet === 'kassettenspieler') return imMuell(r, 'tonkopf') ? [] : ['tonkopf'];
  if (r.geraet !== 'konsole') return [];
  return [...(imMuell(r, 'luefter') ? [] : ['luefter']), ...(istWeg(r, 'kuehler') ? ['waermeleitpaste'] : [])];
}
export function reinige(r, id) {
  if (!putzziele(r).includes(id)) return r;
  if (id.startsWith('nass-')) return { ...r, nass: r.nass.filter(x => 'nass-' + x !== id), ...erledigt(r) };
  return fehlerVon(r).some(f => f.teil === id && putzbar(f) && !behoben(r, f)) ? { ...r, gereinigt: true } : r;
}

// Volt am Akku oder am Netzteil. Kann ein Akku nicht laden, ist er schwach, aber gesund. null: Belag auf den Kontakten.
export const messbar = r => !!plan(r).messen && !istZu(r) && !imMuell(r, plan(r).messen);
export function messwert(r) {
  const teil = plan(r).messen, gut = { netzteil: 12, batteriefach: 3 }[teil] || 3.9;
  if (r.neu.includes(teil)) return gut;
  if (r.alt) return r.kaputt.includes(teil) ? 0 : gut;
  if (istNass(r, teil)) return null;
  const kaputt = fehlerVon(r).map(f => f.teil);
  return kaputt.includes(teil) ? 0 : kaputt.includes('ladebuchse') ? 3.4 : gut;
}
// Was die Lupe an einem Teil zeigt.
const SICHTBAR = ['riss', 'flackern', 'staub', 'rost'];
export function befund(r, id) {
  if (r.neu.includes(id)) return 'neu';
  if (r.alt) return !r.kaputt.includes(id) ? 'gut' : id === 'ladebuchse' ? 'rost' : 'defekt';
  if (id === 'stecker') return steckerSchief(r) ? 'schief' : 'gut';
  if (istNass(r, id)) return 'nass';
  if (klebtAuf(r) === id) return 'band';
  if (id === 'kabel' && r.geloetet) return 'geloetet';
  const f = fehlerVon(r).find(f => f.teil === id);
  if (!f || behoben(r, f)) return 'gut';
  return SICHTBAR.includes(f.art) ? f.art : 'defekt';
}
// Was beim Einschalten passiert. null: noch nicht zusammengebaut. Fehlt ein Teil hier, entscheidet die Art.
const WIRKUNG = { akku: 'dunkel', ladebuchse: 'dunkel', chip: 'dunkel', lautsprecher: 'stumm', luefter: 'heiss', waermeleitpaste: 'heiss', laufwerk: 'knackt', netzteil: 'dunkel', hauptplatine: 'piepst', grafikkarte: 'schwarz', speicherlaufwerk: 'daten',
  tastatur: 'tasten', polster: 'dumpf', treiber: 'einseitig', kabel: 'einseitig', verstaerker: 'rauscht', motor: 'steht', tonkopf: 'dumpf', batteriefach: 'dunkel', objektiv: 'unscharf', verschluss: 'klemmt' };
export const wirkungVon = (teil, art) => WIRKUNG[teil] || art;
// Beim Altgerät sind oft mehrere Teile kaputt. Bleibt es dunkel, merkt man vom Rest noch nichts.
const ALTART = { 'handy-bildschirm': 'flackern', 'tablet-bildschirm': 'taub', 'tablet-flachkabel': 'dunkel', 'pc-arbeitsspeicher': 'piepst', 'laptop-arbeitsspeicher': 'dunkel', 'kassettenspieler-riemen': 'leiert', 'kamera-blitz': 'blitzlos' };
const ZUERST = ['dunkel', 'piepst', 'heiss', 'schwarz', 'steht'], rang = w => (ZUERST.indexOf(w) + 1 || 9);
const altFehler = r => r.kaputt.filter(t => !r.neu.includes(t)).map(teil => ({ teil, wirkung: wirkungVon(teil, ALTART[`${r.geraet}-${teil}`]) })).sort((a, b) => rang(a.wirkung) - rang(b.wirkung));
export function einschalten(r) {
  if (!istGanz(r)) return null;
  if (r.alt) return altFehler(r)[0]?.wirkung || 'gut';
  // Belag und Pfusch machen das ganze Gerät tot. Erst danach zeigt sich, was sonst noch kaputt ist.
  if (r.nass?.length || aktiv(r.pfusch) && r.pfusch.art !== 'klebeband') return 'dunkel';
  if (aktiv(r.fund) && r.fund.schuld) return SCHULDIG[r.geraet][r.fund.id];
  const f = fehlerVon(r).find(f => !behoben(r, f));
  return f ? wirkungVon(f.teil, f.art) : 'gut';
}

// Wurde seit dem letzten erfolglosen Einschalten etwas repariert? Wenn nicht, geht die Suche weiter.
const anzahl = r => r.neu.length + (r.gereinigt ? 1 : 0) + (r.erledigt || 0);
export const hatFrisches = r => anzahl(r) > (r.getestet || 0);
export const merkeFehlversuch = r => ({ ...r, getestet: anzahl(r) });

// Welcher Hinweis gerade passt. Verrät nie, was defekt ist.
export function naechsterHinweis(r) {
  if (r.alt) {
    const { schritte, ersatz } = plan(r), geht = loesbar(r);
    if (r.lose) return 'anloeten';
    if (istGanz(r) && r.geprueft && !altFehler(r).length) return 'altLaeuft';
    if (istGanz(r) && hatFrisches(r)) return 'einschalten';
    if (ersatz.some(id => istWeg(r, id) && !imMuell(r, id) && !r.neu.includes(id))) return 'altSortieren';
    if (r.neu.some(id => istWeg(r, id))) return 'einsetzen';
    if (hatFrisches(r) && !r.muell.length) return 'zusammenbauen';
    return Object.keys(schritte).find(h => schritte[h].some(id => geht.includes(id))) || (ersatz.some(id => id !== 'chip' && !istWeg(r, id)) ? r.muell.length ? 'altErsatz' : 'altSuchen' : 'altLeer');
  }
  if (r.lose) return 'anloeten';
  if (istGanz(r)) return hatFrisches(r) ? 'einschalten' : 'anfang';
  if (r.muell.length) return 'ersatz';
  // Was offen daliegt, darf der Tipp nennen.
  const da = sichtbar(r); if (da) return da === 'fund' ? 'fund' : r.pfusch.art;
  if (putzziele(r).some(id => id.startsWith('nass-'))) return 'nass';
  if (hatFrisches(r)) return r.neu.some(id => istWeg(r, id)) ? 'einsetzen' : 'zusammenbauen';
  const { ersatz, unterwegs, schritte } = plan(r), geht = loesbar(r);
  if (ersatz.some(id => !unterwegs.includes(id) && istWeg(r, id) && !r.neu.includes(id))) return 'wegwerfen';
  return Object.keys(schritte).find(h => schritte[h].some(id => geht.includes(id))) || 'suchen';
}