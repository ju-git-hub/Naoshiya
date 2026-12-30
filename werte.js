// Alle Spielwerte zum Anpassen. Zeiten in Millisekunden.

export const ZEITEN = {
  ersterKunde: 1800,
  pauseMin: 2500,
  pauseMax: 5500,
  kommen: 1900,
  gehen: 1700,
  dankeZeigen: 3200,
  stimmungWechsel: 1600
};

// Nach so vielen Kunden wechselt die Stimmung.
export const KUNDEN_PRO_STIMMUNG = 3;

export const STIMMUNGEN = [
  { id: 'morgen', name: 'Morgen' },
  { id: 'abend', name: 'Abend' },
  { id: 'nacht', name: 'Nacht' },
  { id: 'regennacht', name: 'Regennacht' }
];
export const ERSTE_STIMMUNG = 'abend';

// `bilder`: vorhandene Ausdrücke. Fehlt einer, zeigt das Spiel «normal».
// `gern`: In diesen Stimmungen kommt der Kunde häufiger.
const ALLE = ['normal', 'besorgt', 'erfreut'];
export const KUNDEN = [
  { id: 'buero', name: 'Herr Sato', bilder: ALLE, gern: ['morgen', 'abend'] },
  { id: 'studentin', name: 'Yui', bilder: ALLE, gern: ['morgen', 'abend'] },
  { id: 'koch', name: 'Meister Kenji', bilder: ALLE, gern: ['nacht', 'regennacht'] },
  { id: 'grossmutter', name: 'Frau Nakamura', bilder: ALLE, gern: ['morgen'] },
  { id: 'gamer', name: 'Ren', bilder: ALLE, gern: ['abend', 'nacht'] },
  { id: 'musikerin', name: 'Mika', bilder: ['normal'], gern: ['nacht', 'regennacht'] },
  { id: 'kurier', name: 'Aoi', bilder: ['normal'], gern: ['morgen', 'regennacht'] },
  { id: 'taxi', name: 'Herr Watanabe', bilder: ['normal'], gern: ['nacht', 'regennacht'] }
];
export const GERN_GEWICHT = 3;

// So viele Kunden kommen dazwischen, bis derselbe wieder kommen kann.
export const KUNDE_PAUSE = 3;

// Weitere Geräte kommen mit den Zertifikaten.
export const GERAETE_AM_ANFANG = ['handy'];

// Geld in Yen.
export const STARTGELD = 2000;
export const LOHN = { handy: 3000, tablet: 3800, konsole: 4200, pc: 5000 };
export const TRINKGELD = 600; // nur ohne falsches Ersatzteil
export const PREISE = {
  handy: { bildschirm: 1200, akku: 600, ladebuchse: 400, chip: 500 },
  tablet: { bildschirm: 1600, akku: 900, flachkabel: 300, lautsprecher: 400 },
  konsole: { luefter: 600, laufwerk: 1400, netzteil: 1200 },
  pc: { arbeitsspeicher: 900, grafikkarte: 2200, speicherlaufwerk: 1300, hauptplatine: 2000 }
};

// Der Laden am Computer. `geraet`: Danach bringen Kunden auch dieses Gerät. `braucht`: Das muss man schon haben.
export const ZERTIFIKATE = [
  { id: 'loeten', preis: 4000 },
  { id: 'tablet', preis: 8000, geraet: 'tablet' },
  { id: 'konsole', preis: 11000, geraet: 'konsole' },
  { id: 'pc', preis: 14000, geraet: 'pc' }
];
export const WERKZEUGE = [
  { id: 'pinsel', preis: 2500 },
  { id: 'lampe', preis: 4000 },
  { id: 'lupe', preis: 5000 },
  { id: 'loetspitze', preis: 5000, braucht: 'loeten' },
  { id: 'schrauber', preis: 6000 }
];
export const DEKO = [
  { id: 'teekanne', preis: 1500 },
  { id: 'windspiel', preis: 2000 },
  { id: 'katze', preis: 2500 },
  { id: 'laterne', preis: 3000 },
  { id: 'bonsai', preis: 3500 },
  { id: 'ventilator', preis: 4000 },
  { id: 'radio', preis: 5000 },
  { id: 'schrank', preis: 6000 }
];
export const VORRAT_RABATT = .2; // so viel günstiger ist ein Teil auf Vorrat
export const VORRAT_MAX = 9;
export const SCHNELLER = .5; // mit besserem Werkzeug dauert ein Handgriff nur noch so lange

// Würfeln am Computer. Bei 1,9 kommen von 100 gesetzten Yen im Schnitt 95 zurück.
export const EINSAETZE = [100, 500, 1000, 2000];
export const WUERFEL_QUOTE = 1.9;

// Handgriffe. Dauer in Millisekunden, Wege in Bildpunkten.
export const HANDGRIFF = {
  schraube: 750,
  loeten: 1500,
  lupe: 350,    // so lange bleibt die Lupe auf einem Teil, bis der Befund erscheint
  ziehen: 64,
  stecker: 28,
  heben: 80,
  pinsel: 480
};

// Was der Kunde merkt und welche Teile schuld sein können (laut Bauplan).
export const ANZEICHEN = [
  { id: 'handy-tot', geraet: 'handy', ursachen: ['akku', 'ladebuchse', 'platine'] },
  { id: 'handy-bild', geraet: 'handy', ursachen: ['bildschirm'] },
  { id: 'tablet-schwarz', geraet: 'tablet', ursachen: ['akku', 'flachkabel'] },
  { id: 'tablet-stumm', geraet: 'tablet', ursachen: ['lautsprecher'] },
  { id: 'tablet-beruehrung', geraet: 'tablet', ursachen: ['bildschirm', 'flachkabel'] },
  { id: 'konsole-heiss', geraet: 'konsole', ursachen: ['luefter', 'waermeleitpaste'] },
  { id: 'konsole-disc', geraet: 'konsole', ursachen: ['laufwerk'] },
  { id: 'konsole-tot', geraet: 'konsole', ursachen: ['netzteil'] },
  { id: 'pc-start', geraet: 'pc', ursachen: ['arbeitsspeicher', 'hauptplatine'] },
  { id: 'pc-bild', geraet: 'pc', ursachen: ['grafikkarte', 'arbeitsspeicher'] },
  { id: 'pc-daten', geraet: 'pc', ursachen: ['speicherlaufwerk'] }
];
