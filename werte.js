// Alle Spielwerte zum Anpassen. Zeiten in Millisekunden.

export const ZEITEN = {
  ersterKunde: 1800,
  pauseMin: 2500,
  pauseMax: 5500,
  kommen: 1900,
  gehen: 1700,
  dankeZeigen: 3200,
  stimmungWechsel: 1600,
  tipp: 7000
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
export const LOHN = { handy: 3000, tablet: 3800, konsole: 4200, pc: 5000, laptop: 5600, kopfhoerer: 3400, kassettenspieler: 4000, kamera: 4600 };
export const TRINKGELD = 600; // nur ohne falsches Ersatzteil
export const ZUSCHLAG = { zweit: 1000, nass: 800, pfusch: 500 }; // für knifflige Aufträge
export const FINDERLOHN = 500; // wenn ich eine Fundsache zurückgebe
// Ab so vielen bedienten Kunden kommen knifflige Aufträge, und so häufig.
export const SONDER_AB = 3;
export const SONDER_CHANCE = .4;
export const PREISE = {
  handy: { bildschirm: 1200, akku: 600, ladebuchse: 400, chip: 500 },
  tablet: { bildschirm: 1600, akku: 900, flachkabel: 300, lautsprecher: 400 },
  konsole: { luefter: 600, laufwerk: 1400, netzteil: 1200 },
  pc: { arbeitsspeicher: 900, grafikkarte: 2200, speicherlaufwerk: 1300, hauptplatine: 2000 },
  laptop: { tastatur: 1400, akku: 1300, luefter: 700, arbeitsspeicher: 900 },
  kopfhoerer: { polster: 500, treiber: 800, kabel: 400, verstaerker: 600 },
  kassettenspieler: { riemen: 200, motor: 900, tonkopf: 700, batteriefach: 500 },
  kamera: { objektiv: 1900, verschluss: 1200, akku: 600, blitz: 900 }
};

// Der Laden am Computer. `geraet`: Danach bringen Kunden auch dieses Gerät. `braucht`: Das muss man schon haben.
export const ZERTIFIKATE = [
  { id: 'loeten', preis: 4000 },
  { id: 'kopfhoerer', preis: 6000, geraet: 'kopfhoerer' },
  { id: 'tablet', preis: 8000, geraet: 'tablet' },
  { id: 'kassettenspieler', preis: 9000, geraet: 'kassettenspieler' },
  { id: 'konsole', preis: 11000, geraet: 'konsole' },
  { id: 'kamera', preis: 12000, geraet: 'kamera' },
  { id: 'pc', preis: 14000, geraet: 'pc' },
  { id: 'laptop', preis: 16000, geraet: 'laptop' }
];
export const WERKZEUGE = [
  { id: 'pinsel', preis: 2500 },
  { id: 'lampe', preis: 4000 },
  { id: 'lupe', preis: 5000 },
  { id: 'loetspitze', preis: 5000, braucht: 'loeten' },
  { id: 'schrauber', preis: 6000 },
  { id: 'messklemmen', preis: 7000 },
  { id: 'heizmatte', preis: 9000 },
  { id: 'druckluft', preis: 12000, braucht: 'pinsel' },
  { id: 'magnetmatte', preis: 15000 },
  { id: 'akkuschrauber', preis: 18000, braucht: 'schrauber' },
  { id: 'mikroskop', preis: 20000, braucht: 'lupe' },
  { id: 'loetstation', preis: 22000, braucht: 'loetspitze' },
  { id: 'pruefgeraet', preis: 35000 }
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
// Das Lager links im Wagen. Einzelteile kosten den vollen Preis, Altgeräte sind günstiger, aber ein Risiko.
export const VORRAT_AM_ANFANG = { 'handy-bildschirm': 1, 'handy-akku': 1, 'handy-ladebuchse': 1 };
export const VORRAT_MAX = 9;
export const ABLAGE_PLAETZE = 3;
export const PLATZPREISE = [4000, 6000, 9000, 13000, 18000, 25000]; // jeder weitere Platz auf der Ablage
export const KUNDENGERAETE_MAX = 4; // so viele Kundengeräte dürfen höchstens auf der Ablage warten
// Der Gebrauchtmarkt. Wie viel es gibt, schwankt zwischen diesen Zahlen.
export const INSERATE_PRO_GERAET = [4, 9]; // von jedem Gerät, das ich reparieren darf
export const INSERATE_TEILE = [4, 9]; // einzelne Ersatzteile, alle zusammen
export const INSERATE_MIN = 10;
export const INSERATE_WEG = .25; // Chance, dass ein Inserat nach einem Kunden verschwindet
export const GANZ_CHANCE = .25; // so oft läuft ein Gerät im Inserat noch
// Was ein laufendes Gerät bei gewöhnlichem Markt wert ist
export const WERT = { handy: 3200, tablet: 4000, konsole: 4200, pc: 8000, laptop: 5600, kopfhoerer: 3000, kassettenspieler: 3000, kamera: 5800 };
// Nach jedem Kunden springen die Preise um höchstens die Hälfte von `sprung` und streben mit `zurueck` wieder gegen 1.
export const MARKT = { min: .6, max: 1.5, sprung: .4, zurueck: .15 };
export const ANGEBOTE_MAX = 3; // so viele Leute bieten gleichzeitig auf dasselbe Gerät
export const ALTPREIS = .5; // Anteil vom Wert der Teile, die laut Inserat noch gut sein könnten
// Mit besserem Werkzeug dauert ein Handgriff nur noch so lange. Zu jedem gibt es ein noch besseres.
export const SCHNELLER = .5, AM_SCHNELLSTEN = .2;
export const NOCH_BESSER = { schrauber: 'akkuschrauber', loetspitze: 'loetstation', pinsel: 'druckluft', lupe: 'mikroskop' };

// Kredite. `zins` gilt für den ganzen Kredit, eine Rate geht nach jedem Kunden weg. `ab`: So viele Kunden muss ich bedient haben.
export const KREDITE = [
  { id: 'klein', betrag: 5000, zins: .1, raten: 10, ab: 0 },
  { id: 'mittel', betrag: 20000, zins: .15, raten: 20, ab: 8 },
  { id: 'gross', betrag: 60000, zins: .2, raten: 30, ab: 20 }
];
// So viel nehme ich auf einmal aus dem versteckten Tresor. Er wird nie leer.
export const TRESOR = [1000, 10000, 100000];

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
  { id: 'pc-daten', geraet: 'pc', ursachen: ['speicherlaufwerk'] },
  { id: 'laptop-tot', geraet: 'laptop', ursachen: ['akku', 'arbeitsspeicher'] },
  { id: 'laptop-heiss', geraet: 'laptop', ursachen: ['luefter'] },
  { id: 'laptop-tasten', geraet: 'laptop', ursachen: ['tastatur'] },
  { id: 'kopfhoerer-einseitig', geraet: 'kopfhoerer', ursachen: ['treiber', 'kabel'] },
  { id: 'kopfhoerer-rauscht', geraet: 'kopfhoerer', ursachen: ['verstaerker'] },
  { id: 'kopfhoerer-dumpf', geraet: 'kopfhoerer', ursachen: ['polster'] },
  { id: 'kassette-tot', geraet: 'kassettenspieler', ursachen: ['batteriefach'] },
  { id: 'kassette-steht', geraet: 'kassettenspieler', ursachen: ['motor', 'riemen'] },
  { id: 'kassette-leiert', geraet: 'kassettenspieler', ursachen: ['riemen'] },
  { id: 'kassette-dumpf', geraet: 'kassettenspieler', ursachen: ['tonkopf'] },
  { id: 'kamera-tot', geraet: 'kamera', ursachen: ['akku', 'blitz'] },
  { id: 'kamera-dunkel', geraet: 'kamera', ursachen: ['blitz'] },
  { id: 'kamera-unscharf', geraet: 'kamera', ursachen: ['objektiv'] },
  { id: 'kamera-klemmt', geraet: 'kamera', ursachen: ['verschluss'] }
];
