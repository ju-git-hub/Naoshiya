// Was die Kunden sagen. {gruss} wird je nach Stimmung zu Guten Morgen oder Guten Abend. Pro Kunde ein eigener Ton, die Probleme sind für alle gleich.

export const GRUSS = {
  buero: ['{gruss}. Haben Sie kurz Zeit? Mein Zug fährt erst in zwanzig Minuten.', 'Entschuldigen Sie die Störung. Ich brauche leider Ihre Hilfe.'],
  studentin: ['Hallo! Zum Glück hast du offen.', 'Hey, ich bins wieder mit einem Notfall.'],
  koch: ['Na, wie läuft das Geschäft? Bei mir kocht die Suppe, also machen wir es kurz.', '{gruss}, Nachbar! Es riecht hier nach Lötzinn statt nach Brühe.'],
  grossmutter: ['{gruss}. Mein Enkel sagt, Sie können einfach alles reparieren.', 'Ach, ist das gemütlich bei Ihnen. Darf ich kurz stören?'],
  gamer: ['Äh, hallo. Bin ich hier richtig für Reparaturen?', 'Hi. Ich habe schon alles versucht. Wirklich alles.'],
  musikerin: ['Hey. In einer Stunde stehe ich auf der Bühne, und jetzt das.', 'Na, viel los heute? Ich hätte da etwas für dich.'],
  kurier: ['Hallo! Ich habe genau fünf Minuten, dann muss ich weiter.', 'Puh, geschafft. Ich bin den ganzen Weg hierher gefahren.'],
  taxi: ['{gruss}. Ich habe gerade keinen Fahrgast, das trifft sich gut.', '{gruss}. Man hat mir Ihren Wagen empfohlen.']
};

export const PROBLEM = {
  'handy-tot': ['Mein Handy geht nicht mehr an. Gestern lief es noch.', 'Das Handy bleibt einfach dunkel, auch am Ladekabel.'],
  'handy-bild': ['Mein Handy ist mir auf die Strasse gefallen. Man sieht kaum noch etwas.', 'Beim Handy flackert das Bild, seit es vom Tisch gerutscht ist.'],
  'tablet-schwarz': ['Mein Tablet bleibt schwarz, egal wie lange ich drücke.', 'Das Tablet war kurz an, und seither ist nichts mehr zu sehen.'],
  'tablet-stumm': ['Das Tablet läuft, aber ich höre keinen Ton mehr.', 'Aus dem Tablet kommt nur noch ein Kratzen, dann ist es still.'],
  'tablet-beruehrung': ['Ich tippe auf das Tablet, und nichts passiert.', 'Das Tablet reagiert nur noch, wenn es gerade Lust hat.'],
  'konsole-heiss': ['Meine Konsole wird richtig heiss und schaltet sich mitten im Spiel aus.', 'Die Konsole rauscht wie ein Föhn und geht dann einfach aus.'],
  'konsole-disc': ['Die Konsole nimmt meine Spiele nicht mehr an. Sie knackt nur.', 'Ich lege eine Disc ein, und die Konsole findet nichts.'],
  'konsole-tot': ['Meine Konsole macht keinen Wank mehr, nicht einmal das Lämpchen leuchtet.', 'Es hat kurz geknallt, und seither ist die Konsole tot.'],
  'pc-start': ['Mein PC piepst nur noch und startet nicht.', 'Der PC geht an, piepst dreimal und geht wieder aus.'],
  'pc-bild': ['Der PC läuft, ich höre ihn. Aber der Bildschirm bleibt schwarz.', 'Seit heute zeigt der PC kein Bild mehr.'],
  'pc-daten': ['Der PC sagt, er finde seine Daten nicht. Da sind alle meine Fotos drauf.', 'Mein PC startet, und dann steht da, es fehle ein Laufwerk.']
};

export const TEILNAMEN = {
  bildschirm: 'Bildschirm', akku: 'Akku', ladebuchse: 'Ladebuchse', chip: 'Chip', flachkabel: 'Flachkabel', lautsprecher: 'Lautsprecher',
  luefter: 'Lüfter', laufwerk: 'Laufwerk', netzteil: 'Netzteil',
  arbeitsspeicher: 'Arbeitsspeicher', grafikkarte: 'Grafikkarte', speicherlaufwerk: 'Festplatte', hauptplatine: 'Hauptplatine'
};
export const WERKZEUGNAMEN = {
  schraubenzieher: 'Schraubenzieher', plektrum: 'Plektrum', saugnapf: 'Saugnapf', lupe: 'Lupe',
  messgeraet: 'Messgerät', loetkolben: 'Lötkolben', pinsel: 'Pinsel'
};

export const GERAETENAMEN = { handy: 'Handy', tablet: 'Tablet', konsole: 'Konsole', pc: 'PC' };

// Was es am Computer zu kaufen gibt.
export const WAREN = {
  loeten: { name: 'Löten', text: 'Kunden bringen auch Handys mit verbranntem Chip. Der Lötkolben gehört dazu.' },
  tablet: { name: 'Tablet', text: 'Kunden bringen dir auch Tablets.' },
  konsole: { name: 'Konsole', text: 'Kunden bringen dir auch Spielkonsolen.' },
  pc: { name: 'PC', text: 'Kunden bringen dir auch PCs.' },
  pinsel: { name: 'Breiter Pinsel', text: 'Putzt doppelt so schnell.' },
  lampe: { name: 'Helle Lampe', text: 'Macht den Wagen und die Matte heller.' },
  lupe: { name: 'Grosse Lupe', text: 'Vergrössert stärker und findet Fehler schneller.' },
  loetspitze: { name: 'Feine Lötspitze', text: 'Lötet doppelt so schnell.' },
  schrauber: { name: 'Flinker Schraubenzieher', text: 'Löst Schrauben doppelt so schnell.' },
  teekanne: { name: 'Teekanne', text: 'Mit einer Tasse, noch warm.' },
  windspiel: { name: 'Windspiel', text: 'Eine Glasglocke im Holzrahmen.' },
  katze: { name: 'Winkekatze', text: 'Soll Glück und Kunden bringen.' },
  laterne: { name: 'Laterne', text: 'Hängt links über dem Vorhang.' },
  bonsai: { name: 'Bonsai', text: 'Steht links vor den Schubladen.' },
  ventilator: { name: 'Ventilator', text: 'Für schwüle Sommerabende.' },
  radio: { name: 'Radio', text: 'Ein altes Gerät mit Tragegriff.' },
  schrank: { name: 'Schubladenschrank', text: 'Fünf Schubladen für Kleinkram.' }
};

// Setzt das Gerät in einen Text ein. Ein Eintrag kann auch pro Gerät verschieden sein.
const FORMEN = {
  handy: { Wer: 'Das Handy', wen: 'das Handy', zum: 'zum Handy' },
  tablet: { Wer: 'Das Tablet', wen: 'das Tablet', zum: 'zum Tablet' },
  konsole: { Wer: 'Die Konsole', wen: 'die Konsole', zum: 'zur Konsole' },
  pc: { Wer: 'Der PC', wen: 'den PC', zum: 'zum PC' }
};
export const setzeText = (eintrag, geraet) => (typeof eintrag === 'string' ? eintrag : eintrag[geraet]).replace(/\{(\w+)\}/g, (_, f) => FORMEN[geraet][f]);

// Was als Nächstes möglich ist, siehe naechsterHinweis in reparatur.js.
export const HINWEIS = {
  anfang: {
    handy: 'Schalte das Handy ein und schau es mit der Lupe an. Öffnen kannst du es mit dem Schraubenzieher.',
    tablet: 'Schalte das Tablet ein und schau es mit der Lupe an. Öffnen kannst du es mit dem Plektrum.',
    konsole: 'Schalte die Konsole ein und achte darauf, was passiert. Öffnen kannst du sie mit dem Schraubenzieher.',
    pc: 'Schalte den PC ein und achte darauf, was passiert. Öffnen kannst du ihn mit dem Schraubenzieher.'
  },
  schrauben: 'Halte den Schraubenzieher auf die Schrauben unten am Handy.',
  deckelSchrauben: 'Halte den Schraubenzieher auf die beiden Schrauben des Deckels.',
  deckel: 'Zieh den Deckel weg.',
  rand: 'Fahre mit dem Plektrum rundherum der Kante entlang.',
  bildschirm: 'Setze den Saugnapf auf den Bildschirm und zieh nach oben.',
  platteSchrauben: {
    handy: 'Den Akku kannst du jetzt messen. Für alles andere löse die beiden Schrauben der Metallplatte.',
    tablet: 'Akku und Lautsprecher kannst du jetzt prüfen. Für alles andere löse die beiden Schrauben der Metallplatte.'
  },
  platte: 'Zieh die Metallplatte weg.',
  stecker: 'Zieh den Stecker des Akkus ab.',
  suchen: {
    handy: 'Such den Fehler mit Lupe und Messgerät. Was defekt ist, baust du aus.',
    tablet: 'Such den Fehler mit Lupe und Messgerät. Was defekt ist, baust du aus.',
    konsole: 'Such den Fehler mit Lupe und Messgerät. Unter Lüfter und Kühler sitzt der Prozessor.',
    pc: 'Such den Fehler mit der Lupe. Was defekt ist, baust du aus.'
  },
  ausloeten: 'Halte den Lötkolben auf den Chip gedrückt, bis der Ring voll ist.',
  wegwerfen: 'Nimm das defekte Teil und zieh es nach unten in den Eimer. Ist es noch gut, tippe es an, dann sitzt es wieder.',
  ersatz: 'Hol das neue Teil links aus dem Regal.',
  einsetzen: 'Tippe auf das neue Teil, um es einzusetzen.',
  anloeten: 'Halte den Lötkolben auf den Chip gedrückt, bis er fest sitzt.',
  zusammenbauen: 'Tippe die Teile der Reihe nach an, um {wen} zusammenzubauen.',
  einschalten: 'Alles sitzt. Schalte {wen} ein.'
};

// Die Einführung beim ersten Kunden, siehe einfuehrung.js.
export const LERNEN = {
  anfang: 'Drück auf «Einschalten» und schau, was passiert.',
  nimm: {
    schraubenzieher: 'Nimm rechts den Schraubenzieher.',
    plektrum: 'Nimm das Plektrum.',
    saugnapf: 'Nimm den Saugnapf.',
    messgeraet: 'Jetzt siehst du hinein. Nimm das Messgerät und prüfe den Akku.'
  },
  s1: 'Halte ihn auf die Schraube gedrückt, bis der Ring voll ist.',
  s2: 'Und jetzt die zweite Schraube.',
  rand: 'Fahre mit gedrückter Taste oder dem Finger rundherum der Kante entlang.',
  bildschirm: 'Setz den Saugnapf auf den Bildschirm und zieh nach oben.',
  messen: 'Tippe nacheinander auf die beiden hellen Kreise am Akku.',
  p1: 'Löse die beiden Schrauben der Metallplatte.',
  p2: 'Noch eine Schraube.',
  platte: 'Zieh die Metallplatte zur Seite weg.',
  stecker: 'Zieh den Stecker des Akkus ab.',
  akku: 'Zieh den Akku heraus.',
  wegwerfen: 'Nimm den alten Akku und zieh ihn nach unten in den Eimer.',
  regal: 'Neue Teile liegen links im Regal. Tippe unten auf «Ersatzteile».',
  kiste: 'Tippe auf die Kiste mit den Akkus.',
  einsetzen: 'Tippe auf den neuen Akku, dann sitzt er.',
  zusammenbauen: 'Tippe die Teile an, um das Handy wieder zusammenzubauen. Die Schrauben drehen sich von selbst ein.',
  einschalten: 'Alles sitzt. Schalte das Handy ein.',
  zurueck: 'Gib es jetzt zurück.',
  schluss: 'Mit dem Lohn kaufst du rechts am Computer ein. Mit einem Zertifikat bringen dir die Kunden auch Tablets, Konsolen und PCs.'
};

// Der Einkaufszettel, siehe teileliste in reparatur.js.
export const STAND = { ausgebaut: 'ausgebaut', kaufen: 'kaufen', einbauen: 'einbauen', ersetzt: 'ersetzt' };

// Was die Lupe zeigt.
export const BEFUND = {
  bildschirm: { gut: 'Das Glas ist heil.', neu: 'Der neue Bildschirm sitzt gut.', riss: 'Das Glas ist gesprungen.', flackern: 'Am Rand des Bildschirms ist ein feiner Bruch.', defekt: 'Unten in der Ecke hat das Glas einen feinen Sprung.' },
  akku: { gut: 'Dem Akku sieht man nichts an. Das Messgerät weiss mehr.', neu: 'Der neue Akku.', defekt: 'Der Akku ist leicht gewölbt. Miss ihn nach.' },
  ladebuchse: { gut: 'Die Ladebuchse ist sauber.', neu: 'Die neue Ladebuchse glänzt.', staub: 'Die Ladebuchse ist voller Staub. Ein Pinsel hilft.', rost: 'Die Ladebuchse ist verrostet.' },
  chip: { gut: 'Der Chip sieht gut aus.', neu: 'Der neue Chip.', defekt: 'Der Chip ist verbrannt.' },
  flachkabel: { gut: 'Das Flachkabel ist unversehrt.', neu: 'Das neue Flachkabel.', defekt: 'Das Flachkabel ist eingerissen.' },
  lautsprecher: { gut: 'Die Membran des Lautsprechers ist heil.', neu: 'Der neue Lautsprecher.', defekt: 'Die Membran des Lautsprechers ist gerissen.' },
  luefter: { gut: 'Der Lüfter dreht leicht.', neu: 'Der neue Lüfter.', staub: 'Der Lüfter ist voller Staub. Ein Pinsel hilft.', defekt: 'Dem Lüfter fehlen Flügel. Er dreht nicht mehr.' },
  waermeleitpaste: { gut: 'Die Wärmeleitpaste ist frisch.', defekt: 'Die Wärmeleitpaste ist bröckelig. Mit dem Pinsel erneuerst du sie.' },
  laufwerk: { gut: 'Das Laufwerk sieht gut aus.', neu: 'Das neue Laufwerk.', defekt: 'Im Laufwerk klemmt eine Disc, die Klappe ist gebrochen.' },
  netzteil: { gut: 'Dem Netzteil sieht man nichts an. Das Messgerät weiss mehr.', neu: 'Das neue Netzteil.', defekt: 'Am Netzteil klebt Russ. Miss es nach.' },
  arbeitsspeicher: { gut: 'Die Kontakte des Arbeitsspeichers glänzen.', neu: 'Der neue Arbeitsspeicher.', defekt: 'Die Kontakte des Arbeitsspeichers sind verrostet.' },
  grafikkarte: { gut: 'Die Grafikkarte sieht gut aus.', neu: 'Die neue Grafikkarte.', defekt: 'Die Grafikkarte ist verschmort, ein Lüfter ist gebrochen.' },
  speicherlaufwerk: { gut: 'Die Festplatte sieht gut aus.', neu: 'Die neue Festplatte.', defekt: 'Die Festplatte ist eingedrückt.' },
  hauptplatine: { gut: 'Die Hauptplatine sieht gut aus.', neu: 'Die neue Hauptplatine.', defekt: 'Auf der Hauptplatine sind mehrere Kondensatoren aufgequollen.' }
};

const AKKU_TOT = 'Das Messgerät zeigt 0,0 Volt. Der Akku ist tot.', AKKU_GUT = 'Das Messgerät zeigt 3,9 Volt. Der Akku ist in Ordnung.', AKKU_ZU = 'An den Akku kommst du erst, wenn der Bildschirm weg ist.';
export const MELDUNG = {
  volt0: { handy: AKKU_TOT, tablet: AKKU_TOT, konsole: 'Das Messgerät zeigt 0,0 Volt. Das Netzteil ist tot.' },
  voltSchwach: 'Das Messgerät zeigt 3,4 Volt. Der Akku ist gesund, wurde aber lange nicht geladen.',
  voltGut: { handy: AKKU_GUT, tablet: AKKU_GUT, konsole: 'Das Messgerät zeigt 12,0 Volt. Das Netzteil ist in Ordnung.' },
  messen1: 'Eine Messspitze sitzt. Setze die zweite auf den anderen Punkt.',
  messenZu: { handy: AKKU_ZU, tablet: AKKU_ZU, konsole: 'Ans Netzteil kommst du erst, wenn der Deckel weg ist.', pc: 'Am PC gibt es nichts zu messen. Nimm die Lupe.' },
  dunkel: '{Wer} bleibt dunkel.',
  riss: 'Das Handy läuft, aber durch die Sprünge erkennt man kaum etwas.',
  flackern: 'Das Bild flackert.',
  stumm: 'Das Tablet läuft, aber der Testton bleibt stumm.',
  taub: 'Das Tablet läuft, reagiert aber nicht auf den Finger.',
  heiss: 'Die Konsole läuft kurz, wird heiss und schaltet sich aus.',
  knackt: 'Die Konsole läuft. Sobald eine Disc drin ist, knackt es.',
  piepst: 'Der PC piepst dreimal und geht wieder aus.',
  schwarz: 'Der PC läuft, aber es kommt kein Bild.',
  daten: 'Der PC startet und meldet, dass ein Laufwerk fehlt.',
  gut: '{Wer} läuft wieder.',
  sauberLadebuchse: 'Die Ladebuchse ist sauber.',
  sauberLuefter: 'Der Lüfter ist sauber und dreht wieder.',
  sauberWaermeleitpaste: 'Die alte Paste ist weg, die neue ist aufgetragen.',
  weiterPutzen: 'Streiche noch etwas länger hin und her.',
  nichtsZuPutzen: 'Hier gibt es nichts zu putzen.',
  nochDrin: 'Baue zuerst das alte Teil aus.',
  nochDa: 'Wirf zuerst das alte Teil in den Eimer.',
  neuBehalten: 'Dieses Teil ist neu, das wirfst du nicht weg.',
  nochNicht: 'Das geht noch nicht. Zuerst muss hinein, was darunter liegt.',
  zuKurz: 'Zu kurz. Halte gedrückt, bis der Ring voll ist.',
  schonNeu: 'Dieses Teil hast du schon ersetzt.',
  passt: 'Passt {zum} auf der Matte.',
  seitlich: 'Zieh das Teil zur Seite heraus.',
  naeher: 'Das Werkzeug stimmt. Setze es auf einen der hellen Kreise.',
  davor: 'Hier liegt noch etwas darüber. Baue das zuerst aus.',
  hierNicht: 'Hier hilft dieses Werkzeug nicht.',
  ohneLoeten: 'Für den Chip brauchst du das Zertifikat Löten vom Computer. Bis dahin ist der Chip nie das Problem.',
  imVorrat: 'Liegt schon bereit und passt {zum} auf der Matte.'
};
export const DANKE = {
  buero: ['Sie retten meinen Tag. Vielen Dank.', 'Hervorragend. Ich werde Sie im Büro weiterempfehlen.'],
  studentin: ['Du bist super! Bis bald!', 'Juhu, das ging ja schnell!'],
  koch: ['So lob ich mir das. Komm nachher auf eine Schüssel vorbei.', 'Gute Arbeit. Das erkennt ein Handwerker sofort.'],
  grossmutter: ['Wie lieb von Ihnen. Das nächste Mal bringe ich Mandarinen mit.', 'Ach, wunderbar. Mein Enkel hatte recht.'],
  gamer: ['Oh, wow. Danke. Echt.', 'Es läuft wieder? Das ist ja grossartig!'],
  musikerin: ['Stark. Dafür widme ich dir heute ein Lied.', 'Perfekt. Du hast etwas gut bei mir.'],
  kurier: ['Super, das reicht mir gerade noch! Danke!', 'Schneller als ich mit dem Velo. Merci!'],
  taxi: ['Ich danke Ihnen. Eine saubere Arbeit.', 'Sehr freundlich. Ich fahre Sie gern einmal nach Hause.']
};
