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
  'pc-daten': ['Der PC sagt, er finde seine Daten nicht. Da sind alle meine Fotos drauf.', 'Mein PC startet, und dann steht da, es fehle ein Laufwerk.'],
  'laptop-tot': ['Mein Laptop geht nicht mehr an. Morgen muss ich damit arbeiten.', 'Der Laptop bleibt schwarz, auch wenn er eingesteckt ist.'],
  'laptop-heiss': ['Mein Laptop wird so heiss, dass ich ihn nicht mehr auf den Knien haben kann. Dann geht er aus.', 'Der Laptop schaltet sich nach fünf Minuten von selbst ab.'],
  'laptop-tasten': ['Der Laptop schreibt kein E mehr. Versuchen Sie einmal, ohne E zu schreiben.', 'Seit gestern fehlen in all meinen Mails Buchstaben. Der Laptop verschluckt sie einfach.'],
  'kopfhoerer-einseitig': ['Mein Kopfhörer spielt nur noch auf einer Seite.', 'Ich höre im Kopfhörer nur noch die halbe Band.'],
  'kopfhoerer-rauscht': ['Im Kopfhörer rauscht es, als sässe ich am Meer. Leider auch ohne Meer.', 'Mein Kopfhörer rauscht so laut, dass ich die Musik kaum noch höre.'],
  'kopfhoerer-dumpf': ['Mein Kopfhörer klingt ganz dünn, und an den Ohren bröselt etwas.', 'Der Kopfhörer hält nicht mehr dicht. Der ganze Bus hört meine Musik mit.'],
  'kassette-tot': ['Mein alter Kassettenspieler macht nichts mehr, auch mit neuen Batterien.', 'Der Kassettenspieler lag zehn Jahre im Schrank. Jetzt will er nicht mehr.'],
  'kassette-steht': ['Ich drücke auf Start, und im Kassettenspieler dreht sich nichts.', 'Der Kassettenspieler leuchtet zwar, aber das Band steht still.'],
  'kassette-leiert': ['Mein Kassettenspieler leiert. Alle Lieder klingen nach Schiffsreise.', 'Der Kassettenspieler wird mitten im Lied langsamer und dann wieder schneller.'],
  'kassette-dumpf': ['Mein Kassettenspieler klingt, als läge ein Kissen darauf.', 'Auf dem Kassettenspieler verstehe ich die Texte nicht mehr, alles klingt dumpf.'],
  'kamera-tot': ['Meine Kamera geht nicht mehr an, und am Samstag ist die Hochzeit.', 'Die Kamera macht keinen Wank mehr. Geladen habe ich sie die ganze Nacht.'],
  'kamera-dunkel': ['Am Abend werden alle Bilder schwarz. Früher hat die Kamera dabei aufgeleuchtet.', 'Tagsüber macht die Kamera schöne Bilder, in der Bar sieht man gar nichts.'],
  'kamera-unscharf': ['Auf meinen Bildern sieht alles nach Nebel aus. Es war aber gar kein Nebel.', 'Die Kamera macht nur noch verschwommene Bilder.'],
  'kamera-klemmt': ['Ich drücke ab, und die Kamera macht nur noch ein halbes Klick.', 'Bei der Kamera ist auf jedem Bild ein schwarzer Balken.']
};

// Wasserschaden. Das Gerät ist immer ganz tot, darum passen die Sätze zu allen.
export const WASSER = [
  'Mir ist der Tee umgekippt, genau darüber. Seither geht gar nichts mehr.',
  'Ich bin damit in den Regen gekommen. Seither rührt sich nichts.',
  'Meine Katze hat die Blumenvase umgeworfen. Jetzt tut sich nichts mehr.',
  'Es stand über Nacht unter dem undichten Fenster. Nun ist alles tot.'
];
// Jemand hat schon daran geschraubt, und seither geht es nicht mehr an.
export const VERPFUSCHT = [
  'Mein Cousin wollte mir beim Reparieren helfen. Seither geht gar nichts mehr.',
  'Ich habe es selbst aufgeschraubt und wieder zugemacht. Jetzt tut sich gar nichts mehr.',
  'Der letzte Laden war sehr billig. Zu Hause ging dann gar nichts mehr.'
];
// Steht vor dem gewöhnlichen Problem, wenn Klebeband im Gerät ist.
export const GEFLICKT = ['Ich habe es schon einmal selbst geflickt, das hielt leider nicht lange.', 'Mein Mitbewohner hat daran herumgebastelt, fragen Sie lieber nicht.', 'Ein Freund von mir hat es zusammengeflickt.'];

// Fundsachen im Gerät. lupe: was ich sehe, weg: wenn ich sie herausnehme.
const GEHOERT_IHM = 'Du gibst es mit dem Gerät zurück.';
export const FUND = {
  schraube: { lupe: 'Eine lose Schraube liegt quer über den Kontakten.', weg: 'Die lose Schraube ist draussen. Sie hat einen Kurzschluss gemacht.' },
  ameisen: { lupe: 'Drei Ameisen tragen einen Krümel über die Kontakte.', weg: 'Die Ameisen sitzen wieder draussen in der Gasse, samt Krümel.' },
  haar: { lupe: 'Ein dicker Ballen aus Staub und Katzenhaar. Da kommt keine Luft durch.', weg: 'Der Haarballen ist draussen. Jetzt kommt wieder Luft durch.' },
  muenze: { lupe: 'Eine alte Münze mit einem Loch in der Mitte.', weg: 'Eine alte Münze, wohl ein Glücksbringer. ' + GEHOERT_IHM },
  zettel: { lupe: 'Ein gefalteter Zettel, mit einem Faden zugebunden.', weg: 'Aussen steht: «Bitte nicht wieder fallen lassen.» ' + GEHOERT_IHM },
  blatt: { lupe: 'Ein getrocknetes Ginkgoblatt.', weg: 'Ein Ginkgoblatt vom letzten Herbst. ' + GEHOERT_IHM },
  kranich: { lupe: 'Ein winziger Kranich aus Papier.', weg: 'Ein gefalteter Kranich, der soll Glück bringen. ' + GEHOERT_IHM },
  schluessel: { lupe: 'Ein kleiner Schlüssel aus Messing.', weg: 'Diesen Schlüssel hat bestimmt jemand gesucht. ' + GEHOERT_IHM }
};
export const PFUSCHTEXT = {
  klebeband: { lupe: 'Da klebt altes Band. Was darunter ist, siehst du erst, wenn es weg ist.', weg: 'Das Klebeband ist ab. Schau dir das Teil darunter an.' },
  schraube: { lupe: 'Diese Schraube ist viel zu lang. Sie drückt auf die Platine.', weg: 'Die zu lange Schraube ist draussen, die richtige sitzt.' },
  lot: { lupe: 'Ein dicker Klumpen Lötzinn verbindet, was nicht zusammengehört.', weg: 'Der Klumpen ist weg, die Kontakte sind wieder frei.' }
};
// Befunde, die für jedes Teil gleich lauten
export const BEFUND_ALLE = { nass: 'Weisser Belag von einem Wasserschaden. Was darunter ist, zeigt sich nach dem Putzen.', band: PFUSCHTEXT.klebeband.lupe };

export const TEILNAMEN = {
  bildschirm: 'Bildschirm', akku: 'Akku', ladebuchse: 'Ladebuchse', chip: 'Chip', flachkabel: 'Flachkabel', lautsprecher: 'Lautsprecher',
  luefter: 'Lüfter', laufwerk: 'Laufwerk', netzteil: 'Netzteil',
  arbeitsspeicher: 'Arbeitsspeicher', grafikkarte: 'Grafikkarte', speicherlaufwerk: 'Festplatte', hauptplatine: 'Hauptplatine',
  tastatur: 'Tastatur', polster: 'Ohrpolster', treiber: 'Lautsprecher', kabel: 'Kabel', verstaerker: 'Platine', riemen: 'Riemen', motor: 'Motor', tonkopf: 'Tonkopf', waermeleitpaste: 'Wärmeleitpaste', batteriefach: 'Batteriefach',
  objektiv: 'Objektiv', verschluss: 'Verschluss', blitz: 'Blitz'
};
export const WERKZEUGNAMEN = {
  schraubenzieher: 'Schraubenzieher', plektrum: 'Plektrum', saugnapf: 'Saugnapf', lupe: 'Lupe',
  messgeraet: 'Messgerät', loetkolben: 'Lötkolben', pinsel: 'Pinsel'
};

export const GERAETENAMEN = { handy: 'Handy', tablet: 'Tablet', konsole: 'Konsole', pc: 'PC', laptop: 'Laptop', kopfhoerer: 'Kopfhörer', kassettenspieler: 'Kassettenspieler', kamera: 'Kamera' };

// Was es am Computer zu kaufen gibt.
export const WAREN = {
  loeten: { name: 'Löten', text: 'Kunden bringen auch Handys mit verbranntem Chip. Gebrochene Kabel kannst du flicken. Der Lötkolben gehört dazu.' },
  tablet: { name: 'Tablet', text: 'Kunden bringen dir auch Tablets.' },
  konsole: { name: 'Konsole', text: 'Kunden bringen dir auch Spielkonsolen.' },
  pc: { name: 'PC', text: 'Kunden bringen dir auch PCs.' },
  laptop: { name: 'Laptop', text: 'Kunden bringen dir auch Laptops.' },
  kopfhoerer: { name: 'Kopfhörer', text: 'Kunden bringen dir auch Kopfhörer.' },
  kassettenspieler: { name: 'Kassettenspieler', text: 'Kunden bringen dir auch alte Kassettenspieler.' },
  kamera: { name: 'Kamera', text: 'Kunden bringen dir auch Fotokameras.' },
  pinsel: { name: 'Breiter Pinsel', text: 'Putzt doppelt so schnell.' },
  lampe: { name: 'Helle Lampe', text: 'Macht den Wagen und die Matte heller.' },
  lupe: { name: 'Grosse Lupe', text: 'Vergrössert stärker und findet Fehler schneller.' },
  loetspitze: { name: 'Feine Lötspitze', text: 'Lötet doppelt so schnell.' },
  schrauber: { name: 'Flinker Schraubenzieher', text: 'Löst Schrauben doppelt so schnell.' },
  messklemmen: { name: 'Messklemmen', text: 'Zum Messen reicht ein Punkt, die zweite Klemme sitzt von selbst.' },
  heizmatte: { name: 'Heizmatte', text: 'Macht den Kleber weich. Plektrum und Saugnapf brauchen nur noch den halben Weg.' },
  druckluft: { name: 'Druckluft', text: 'Putzt fünfmal so schnell wie am Anfang.' },
  magnetmatte: { name: 'Magnetmatte', text: 'Löst du eine Schraube, kommen alle anderen freien Schrauben gleich mit.' },
  akkuschrauber: { name: 'Akkuschrauber', text: 'Löst Schrauben fünfmal so schnell wie am Anfang.' },
  mikroskop: { name: 'Mikroskop', text: 'Vergrössert am stärksten und findet Fehler fast sofort.' },
  loetstation: { name: 'Lötstation', text: 'Lötet fünfmal so schnell wie am Anfang.' },
  pruefgeraet: { name: 'Prüfgerät', text: 'Nennt nach dem Einschalten das kaputte Teil.' },
  teekanne: { name: 'Teekanne', text: 'Mit einer Tasse, noch warm.' },
  windspiel: { name: 'Windspiel', text: 'Eine Glasglocke im Holzrahmen.' },
  katze: { name: 'Winkekatze', text: 'Soll Glück und Kunden bringen.' },
  laterne: { name: 'Laterne', text: 'Hängt links über dem Vorhang.' },
  bonsai: { name: 'Bonsai', text: 'Steht links vor den Schubladen.' },
  ventilator: { name: 'Ventilator', text: 'Für schwüle Sommerabende.' },
  radio: { name: 'Radio', text: 'Ein altes Gerät mit Tragegriff.' },
  schrank: { name: 'Schubladenschrank', text: 'Fünf Schubladen für Kleinkram.' }
};

// Die Seite mit den Altgeräten. `sicher`: Teile, die nach diesem Text bestimmt kaputt sind.
// `sonst`: Wie wahrscheinlich jedes andere Teil auch kaputt ist. Beides sieht man im Spiel nie.
export const ALTNAMEN = { handy: 'Altes Handy', tablet: 'Altes Tablet', konsole: 'Alte Konsole', pc: 'Alter PC', laptop: 'Alter Laptop', kopfhoerer: 'Alter Kopfhörer', kassettenspieler: 'Alter Kassettenspieler', kamera: 'Alte Kamera' };
export const VERKAEUFER = ['Haruka', 'Daichi', 'Familie Ono', 'Frau Mori', 'Herr Endo', 'Sora', 'Takumi', 'Nana', 'Riku', 'Oma Fumi', 'Kaito', 'Emi', 'Herr Ishida', 'Frau Kondo', 'Jun', 'Mei'];
export const ORTE = ['Yanaka', 'Nezu', 'Sendagi', 'Ueno', 'Asakusa', 'Koenji', 'Kichijoji', 'Shimokitazawa'];
// Geräte, die laufen. Der Name des Geräts steht vor dem Titel.
export const GANZE = [
  { titel: ', läuft einwandfrei', text: 'Ich habe versehentlich zwei davon.' },
  { titel: ', kaum gebraucht', text: 'War ein Geschenk. Bitte sagen Sie es niemandem.' },
  { titel: ' wegen Umzug', text: 'Die neue Wohnung ist kleiner als gedacht.' },
  { titel: ', gut gepflegt', text: 'Stand immer auf einem Deckchen.' },
  { titel: ' aus erster Hand', text: 'Die Hand war immer gewaschen.' },
  { titel: ', getestet', text: 'Läuft, ist geputzt und wartet auf ein neues Zuhause.' },
  { titel: ' vom Sammler', text: 'Ich brauche Platz für noch mehr davon.' },
  { titel: ', alles geht', text: 'Meine Enkelin hat alles geprüft. Sie ist sieben und streng.' }
];
export const EINZELNE = ['Ausgebaut und geprüft.', 'Falsch bestellt und nie eingebaut.', 'Blieb beim Basteln übrig.', 'Aus einem Gerät, das sonst nicht zu retten war.', 'Wie neu, nur die Schachtel fehlt.', 'Lag jahrelang in der Schublade.'];
export const INSERATART = { defekt: 'Defekt', ganz: 'Läuft' };
export const INSERATE = {
  handy: [
    { titel: 'Handy mit Sprung im Glas', text: 'Vom Balkon gefallen. Bis dahin lief es tadellos.', sicher: ['bildschirm'], sonst: .1 },
    { titel: 'Handy, war in der Badewanne', text: 'Fiel in die Badewanne. Seither geht gar nichts mehr.', sicher: ['akku'], sonst: .55 },
    { titel: 'Handy, Akku schwach', text: 'Der Akku hielt am Schluss keine Stunde. Sonst wie neu.', sicher: ['akku'], sonst: .08 },
    { titel: 'Handy mit Wackelkontakt', text: 'Lädt nur noch, wenn man am Kabel wackelt.', sicher: ['ladebuchse'], sonst: .15 },
    { titel: 'Handy, ungetestet', text: 'Beim Aufräumen gefunden, nicht getestet.', sicher: [], sonst: .35 },
    { titel: 'Handy aus der Waschmaschine', text: 'Dreissig Grad, Schonwaschgang. Es ist jetzt sehr sauber.', sicher: ['akku', 'ladebuchse'], sonst: .4 },
    { titel: 'Handy meiner Tochter', text: 'Sie wollte ein neues. Ich finde, es geht noch.', sicher: [], sonst: .15 },
    { titel: 'Handy für Bastler', text: 'Da war ich schon mit dem Lötkolben dran. Es roch dann komisch.', sicher: ['chip'], sonst: .2 },
    { titel: 'Handy vom Bau', text: 'Voller Staub, in der Ladebuchse steckt halb Tokio.', sicher: ['ladebuchse'], sonst: .25 },
    { titel: 'Handy, vom Velo überfahren', text: 'Es war mein eigenes Velo.', sicher: ['bildschirm'], sonst: .35 },
    { titel: 'Ersatzhandy, fast nie gebraucht', text: 'Lag drei Jahre im Handschuhfach und lädt nicht mehr.', sicher: ['akku'], sonst: .12 },
    { titel: 'Handy, Hund war schneller', text: 'Zahnabdrücke im Glas, sonst gut erzogen.', sicher: ['bildschirm'], sonst: .18 }
  ],
  tablet: [
    { titel: 'Tablet, leicht gebogen', text: 'Mein Neffe ist draufgesessen. Der Ton geht noch.', sicher: ['bildschirm'], sonst: .2 },
    { titel: 'Tablet aus der Küche', text: 'War das Küchentablet. Etwas klebrig, geht nicht mehr an.', sicher: [], sonst: .45 },
    { titel: 'Tablet ohne Ton', text: 'Bild und Berührung gut, bleibt aber stumm.', sicher: ['lautsprecher'], sonst: .05 },
    { titel: 'Tablet, lange nicht benutzt', text: 'Lag zwei Jahre leer in der Schublade.', sicher: ['akku'], sonst: .12 },
    { titel: 'Kindertablet', text: 'Vier Kinder, drei Jahre. Mehr muss ich nicht sagen.', sicher: ['bildschirm'], sonst: .4 },
    { titel: 'Tablet, reagiert nicht', text: 'Bild ist da, aber es hört nicht auf mich.', sicher: ['flachkabel'], sonst: .1 },
    { titel: 'Tablet aus dem Café', text: 'Hing an der Kasse. Der Chef hat jetzt ein grösseres.', sicher: [], sonst: .2 },
    { titel: 'Tablet, war schon offen', text: 'Ich wollte nur kurz hineinschauen, dabei riss ein Kabel.', sicher: ['flachkabel'], sonst: .22 }
  ],
  konsole: [
    { titel: 'Konsole, wird heiss', text: 'Wurde zu laut und zu heiss. Jetzt haben wir eine neue.', sicher: ['luefter'], sonst: .12 },
    { titel: 'Konsole mit Disc drin', text: 'Hat meine Disc verschluckt und gibt sie nicht mehr her.', sicher: ['laufwerk'], sonst: .1 },
    { titel: 'Konsole nach Gewitter', text: 'Gewitter, Knall, dunkel.', sicher: ['netzteil'], sonst: .4 },
    { titel: 'Konsole, ungetestet', text: 'Aus einer Wohnungsräumung, ohne Kabel, ungetestet.', sicher: [], sonst: .35 },
    { titel: 'Konsole, muss weg', text: 'Meine Prüfungen sind im Februar. Bitte schnell abholen.', sicher: [], sonst: .1 },
    { titel: 'Konsole aus dem Aquarium', text: 'Sie stand darunter. Dann war das Aquarium undicht.', sicher: ['netzteil'], sonst: .5 },
    { titel: 'Konsole vom grossen Bruder', text: 'Klingt beim Start wie ein Helikopter mit Husten.', sicher: ['luefter'], sonst: .2 },
    { titel: 'Konsole, liest nichts mehr', text: 'Mein Sohn hat eine Scheibe Käse eingelegt.', sicher: ['laufwerk'], sonst: .18 }
  ],
  pc: [
    { titel: 'Büro-PC, piepst', text: 'Piepst nur noch. Festplatte bitte löschen.', sicher: ['arbeitsspeicher'], sonst: .12 },
    { titel: 'Gamer-PC ohne Bild', text: 'Beim Spielen kam Rauch, dann kein Bild mehr.', sicher: ['grafikkarte'], sonst: .25 },
    { titel: 'PC mit Umzugsschaden', text: 'Beim Umzug von der Treppe gefallen.', sicher: ['speicherlaufwerk'], sonst: .3 },
    { titel: 'PC aus dem Keller', text: 'Stand im feuchten Keller. Abholer gesucht.', sicher: ['hauptplatine'], sonst: .45 },
    { titel: 'PC aus der Schule', text: 'Dreissig Stück ausgemustert, das ist der letzte.', sicher: [], sonst: .25 },
    { titel: 'PC, findet nichts mehr', text: 'Klackert beim Start und sucht dann seine Daten. Ich auch.', sicher: ['speicherlaufwerk'], sonst: .1 },
    { titel: 'PC vom Vereinslokal', text: 'Jemand hat Bier hineingeschüttet. Es war niemand.', sicher: ['hauptplatine'], sonst: .3 },
    { titel: 'Selbst gebauter PC', text: 'Mein erster Versuch. Eine Schraube war übrig.', sicher: ['arbeitsspeicher'], sonst: .28 }
  ],
  laptop: [
    { titel: 'Laptop mit Kaffeeflecken', text: 'Kaffee über die Tasten. Der Rest hat fast nichts abbekommen.', sicher: ['tastatur'], sonst: .15 },
    { titel: 'Laptop, nur am Kabel', text: 'Läuft nur am Kabel, und auch da nicht lange.', sicher: ['akku'], sonst: .2 },
    { titel: 'Laptop von der Baustelle', text: 'War jahrelang auf Baustellen dabei. Sehr staubig, sehr laut.', sicher: ['luefter'], sonst: .25 },
    { titel: 'Firmenlaptop', text: 'Firma aufgelöst, Laptop übrig. Passwort unbekannt.', sicher: [], sonst: .3 },
    { titel: 'Laptop, ein Roman lang benutzt', text: 'Sechshundert Seiten getippt. Das E und das N sind weg.', sicher: ['tastatur'], sonst: .08 },
    { titel: 'Laptop, startet nicht', text: 'Ich habe Speicher nachgerüstet. Das war keine gute Idee.', sicher: ['arbeitsspeicher'], sonst: .15 },
    { titel: 'Laptop mit Katzenhaar', text: 'Die Katze schlief immer auf dem warmen Lüfter.', sicher: ['luefter'], sonst: .15 },
    { titel: 'Laptop vom Studium', text: 'Abschluss geschafft, der Laptop knapp auch.', sicher: [], sonst: .22 }
  ],
  kopfhoerer: [
    { titel: 'Kopfhörer, angeknabbert', text: 'Der Hund mochte die Ohrpolster sehr.', sicher: ['polster'], sonst: .12 },
    { titel: 'Kopfhörer, Kabel defekt', text: 'Bin mit dem Bürostuhl über das Kabel gerollt. Mehrmals.', sicher: ['kabel'], sonst: .12 },
    { titel: 'Kopfhörer, nur links', text: 'War auf jedem Konzert dabei. Rechts kommt nichts mehr.', sicher: ['treiber'], sonst: .2 },
    { titel: 'Kopfhörer aus dem Fundbüro', text: 'Ein Jahr gelagert, nie abgeholt.', sicher: [], sonst: .35 },
    { titel: 'Kopfhörer, rauscht', text: 'Ideal für alle, die gern Regen hören.', sicher: ['verstaerker'], sonst: .1 },
    { titel: 'Kopfhörer aus dem Tonstudio', text: 'Zehn Jahre Dienst. Die Polster bröseln auf die Schultern.', sicher: ['polster'], sonst: .06 },
    { titel: 'Kopfhörer, Fehlkauf', text: 'Für meinen Kopf leider zu klein. Sonst weiss ich von nichts.', sicher: [], sonst: .12 },
    { titel: 'Kopfhörer mit Knoten', text: 'Der Knoten im Kabel ging nur mit Gewalt auf.', sicher: ['kabel'], sonst: .16 }
  ],
  kassettenspieler: [
    { titel: 'Kassettenspieler mit alten Batterien', text: 'Batterien vor zwanzig Jahren eingelegt und vergessen.', sicher: ['batteriefach'], sonst: .15 },
    { titel: 'Kassettenspieler, leiert', text: 'Leiert, aber mit Gefühl.', sicher: ['riemen'], sonst: .1 },
    { titel: 'Kassettenspieler, brummt', text: 'Hat zuletzt nur noch gebrummt und verbrannt gerochen.', sicher: ['motor'], sonst: .2 },
    { titel: 'Kassettenspieler vom Flohmarkt', text: 'Mit Kassette drin, ungetestet.', sicher: [], sonst: .35 },
    { titel: 'Kassettenspieler, viel gehört', text: 'Immer dieselbe Kassette, elf Jahre lang. Klingt jetzt dumpf.', sicher: ['tonkopf'], sonst: .14 },
    { titel: 'Kassettenspieler aus dem Auto', text: 'Lag im Sommer hinter der Scheibe. Innen ist etwas weich geworden.', sicher: ['riemen'], sonst: .25 },
    { titel: 'Sammlerstück', text: 'Stand immer in der Vitrine. Eingeschaltet habe ich es nie.', sicher: [], sonst: .15 },
    { titel: 'Kassettenspieler vom Opa', text: 'Er hat damit Vögel aufgenommen. Seit dem Frühling bleibt es still.', sicher: ['batteriefach'], sonst: .1 }
  ],
  kamera: [
    { titel: 'Kamera mit Sand', text: 'Am Strand in den Sand gefallen. Das Glas ist zerkratzt.', sicher: ['objektiv'], sonst: .2 },
    { titel: 'Kamera, klemmt', text: 'Klemmt beim Abdrücken, sonst gepflegt.', sicher: ['verschluss'], sonst: .08 },
    { titel: 'Kamera ohne Blitz', text: 'Ging mit einem Knall aus, seither blitzt sie nicht mehr.', sicher: ['blitz'], sonst: .2 },
    { titel: 'Kamera aus Nachlass', text: 'Sie gehörte meinem Onkel. Er war Fotograf, ich nicht.', sicher: [], sonst: .3 },
    { titel: 'Kamera von der Hochzeit', text: 'Die Kamera fiel in die Torte. Die Ehe hält.', sicher: ['objektiv'], sonst: .28 },
    { titel: 'Kamera, Akku leer', text: 'Nach drei Bildern ist Schluss, auch frisch geladen.', sicher: ['akku'], sonst: .08 },
    { titel: 'Reisekamera', text: 'War in vierzehn Ländern dabei und in einem Fluss.', sicher: ['akku'], sonst: .4 },
    { titel: 'Kamera, kaum benutzt', text: 'Ich nehme dann doch immer das Handy.', sicher: [], sonst: .1 }
  ]
};

// Setzt das Gerät in einen Text ein. Ein Eintrag kann auch pro Gerät verschieden sein, `sonst` gilt für alle übrigen.
const FORMEN = {
  handy: { Wer: 'Das Handy', wen: 'das Handy', zum: 'zum Handy' },
  tablet: { Wer: 'Das Tablet', wen: 'das Tablet', zum: 'zum Tablet' },
  konsole: { Wer: 'Die Konsole', wen: 'die Konsole', zum: 'zur Konsole' },
  pc: { Wer: 'Der PC', wen: 'den PC', zum: 'zum PC' },
  laptop: { Wer: 'Der Laptop', wen: 'den Laptop', zum: 'zum Laptop' },
  kopfhoerer: { Wer: 'Der Kopfhörer', wen: 'den Kopfhörer', zum: 'zum Kopfhörer' },
  kassettenspieler: { Wer: 'Der Kassettenspieler', wen: 'den Kassettenspieler', zum: 'zum Kassettenspieler' },
  kamera: { Wer: 'Die Kamera', wen: 'die Kamera', zum: 'zur Kamera' }
};
export const setzeText = (eintrag, geraet) => (typeof eintrag === 'string' ? eintrag : eintrag[geraet] || eintrag.sonst).replace(/\{(\w+)\}/g, (_, f) => FORMEN[geraet][f]);

// Was als Nächstes möglich ist, siehe naechsterHinweis in reparatur.js.
export const HINWEIS = {
  anfang: {
    handy: 'Schalte das Handy ein und schau es mit der Lupe an. Öffnen kannst du es mit dem Schraubenzieher.',
    tablet: 'Schalte das Tablet ein und schau es mit der Lupe an. Öffnen kannst du es mit dem Plektrum.',
    konsole: 'Schalte die Konsole ein und achte darauf, was passiert. Öffnen kannst du sie mit dem Schraubenzieher.',
    pc: 'Schalte den PC ein und achte darauf, was passiert. Öffnen kannst du ihn mit dem Schraubenzieher.',
    laptop: 'Schalte den Laptop ein und achte darauf, was passiert. Die Tastatur löst du mit dem Plektrum.',
    kopfhoerer: 'Hör dir den Kopfhörer an und schau ihn mit der Lupe an. Die Polster ziehst du von Hand ab.',
    kassettenspieler: 'Schalte den Kassettenspieler ein und achte darauf, was passiert. Die Klappe ziehst du von Hand auf.',
    kamera: 'Schalte die Kamera ein und schau sie mit der Lupe an. Das Objektiv ziehst du von Hand ab.'
  },
  schrauben: 'Halte den Schraubenzieher auf die Schrauben unten am Handy.',
  deckelSchrauben: 'Halte den Schraubenzieher auf die beiden Schrauben des Deckels.',
  deckel: 'Zieh den Deckel weg.',
  rand: { laptop: 'Fahre mit dem Plektrum rund um die Tastatur.', sonst: 'Fahre mit dem Plektrum rundherum der Kante entlang.' },
  tastatur: 'Zieh die Tastatur weg.',
  polster: 'Zieh die Ohrpolster ab.',
  klappe: 'Zieh die Klappe weg.',
  kassette: 'Nimm die Kassette heraus.',
  objektiv: 'Zieh das Objektiv ab.',
  bildschirm: 'Setze den Saugnapf auf den Bildschirm und zieh nach oben.',
  platteSchrauben: {
    handy: 'Den Akku kannst du jetzt messen. Für alles andere löse die beiden Schrauben der Metallplatte.',
    tablet: 'Akku und Lautsprecher kannst du jetzt prüfen. Für alles andere löse die beiden Schrauben der Metallplatte.',
    kopfhoerer: 'Rechts siehst du den Lautsprecher. Links löse die beiden Schrauben der Abdeckung.'
  },
  platte: { kopfhoerer: 'Zieh die Abdeckung weg.', sonst: 'Zieh die Metallplatte weg.' },
  stecker: 'Zieh den Stecker des Akkus ab.',
  suchen: {
    konsole: 'Such den Fehler mit Lupe und Messgerät. Unter Lüfter und Kühler sitzt der Prozessor.',
    pc: 'Such den Fehler mit der Lupe. Was defekt ist, baust du aus.',
    kopfhoerer: 'Such den Fehler mit der Lupe. Was defekt ist, baust du aus.',
    sonst: 'Such den Fehler mit Lupe und Messgerät. Was defekt ist, baust du aus.'
  },
  ausloeten: 'Halte den Lötkolben auf den Chip gedrückt, bis der Ring voll ist.',
  fund: 'Da liegt etwas, das nicht hineingehört. Zieh es heraus.',
  klebeband: 'Zieh das Klebeband ab und schau, was darunter ist.',
  schraube: 'Eine Schraube ist viel zu lang. Halte den Schraubenzieher darauf.',
  kabelLoeten: 'Halte den Lötkolben dort auf das Kabel, wo es aus der Muschel kommt, bis der Ring voll ist.',
  lot: 'Da sitzt ein Klumpen Lötzinn. Halte den Lötkolben darauf.',
  nass: 'Auf einigen Teilen ist weisser Belag. Putze ihn mit dem Pinsel weg.',
  wegwerfen: 'Nimm das defekte Teil und zieh es nach unten in den Eimer. Ist es noch gut, tippe es an, dann sitzt es wieder.',
  ersatz: 'Hol das neue Teil links aus dem Lager. Ist keines mehr da, bestell es rechts am Computer.',
  altSuchen: 'Prüf die Teile mit Lupe und Messgerät. Ersetze die kaputten, oder bau alles Gute fürs Lager aus.',
  altErsatz: 'Willst du {wen} verkaufen, hol die fehlenden Teile links aus dem Lager. Sonst bau weiter aus, was noch gut ist.',
  altSortieren: 'Kaputte Teile ziehst du nach unten in den Eimer, gute ins Lager. Tippst du ein gutes an, sitzt es wieder.',
  altLaeuft: '{Wer} läuft. Am Computer findest du Leute, die das Gerät kaufen.',
  altLeer: 'Hier ist nichts Brauchbares mehr. Entsorge den Rest.',
  einsetzen: 'Tippe auf das neue Teil, um es einzusetzen.',
  anloeten: 'Halte den Lötkolben auf den Chip gedrückt, bis er fest sitzt.',
  zusammenbauen: 'Tippe die Teile der Reihe nach an, um {wen} zusammenzubauen.',
  einschalten: { kopfhoerer: 'Alles sitzt. Hör dir den Kopfhörer an.', sonst: 'Alles sitzt. Schalte {wen} ein.' }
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
  regal: 'Neue Teile liegen links in deinem Lager. Tippe unten auf «Lager».',
  kiste: 'Tippe auf die Kiste mit den Akkus.',
  einsetzen: 'Tippe auf den neuen Akku, dann sitzt er.',
  zusammenbauen: 'Tippe die Teile an, um das Handy wieder zusammenzubauen. Die Schrauben drehen sich von selbst ein.',
  einschalten: 'Alles sitzt. Schalte das Handy ein.',
  zurueck: 'Gib es jetzt zurück.',
  schluss: 'Fehlt ein Teil im Lager, bestellst du es rechts am Computer. Günstiger sind alte Geräte zum Ausschlachten. Ab jetzt hilft dir der Knopf «Tipp», wenn du nicht weiterweisst. Mit einem Zertifikat bringen dir die Kunden auch andere Geräte.'
};

// Der Einkaufszettel, siehe teileliste in reparatur.js.
export const STAND = { ausgebaut: 'ausgebaut', kaufen: 'bestellen', imLager: 'im Lager', einbauen: 'einbauen', ersetzt: 'ersetzt', fehlt: 'fehlt' };

// Was die Lupe zeigt.
export const BEFUND = {
  bildschirm: { gut: 'Das Glas ist heil.', neu: 'Der neue Bildschirm sitzt gut.', riss: 'Das Glas ist gesprungen.', flackern: 'Am Rand des Bildschirms ist ein feiner Bruch.', defekt: 'Unten in der Ecke hat das Glas einen feinen Sprung.' },
  stecker: { gut: 'Der Stecker sitzt gerade.', schief: 'Der Stecker sitzt schief. Zieh ihn ab und steck ihn neu ein.' },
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
  hauptplatine: { gut: 'Die Hauptplatine sieht gut aus.', neu: 'Die neue Hauptplatine.', defekt: 'Auf der Hauptplatine sind mehrere Kondensatoren aufgequollen.' },
  tastatur: { gut: 'Alle Tasten sind da und federn.', neu: 'Die neue Tastatur.', defekt: 'Unter den Tasten klebt etwas Braunes, und ein paar Tasten fehlen.' },
  polster: { gut: 'Das Ohrpolster ist weich und ganz.', neu: 'Das neue Ohrpolster.', defekt: 'Das Ohrpolster ist rissig, der Schaumstoff schaut heraus.' },
  polsterlinks: { gut: 'Dieses Ohrpolster ist noch gut.' },
  treiber: { gut: 'Die Membran ist heil.', neu: 'Der neue Lautsprecher.', defekt: 'Die Membran ist gerissen und eingedrückt.' },
  kabel: { gut: 'Das Kabel ist rundum heil.', neu: 'Das neue Kabel.', geloetet: 'Die Lötstelle glänzt, das Kabel hält wieder.', defekt: 'Am Ausgang ist das Kabel gebrochen, man sieht das Kupfer.' },
  verstaerker: { gut: 'Die kleine Platine sieht gut aus.', neu: 'Die neue Platine.', defekt: 'Auf der kleinen Platine ist ein Bauteil verschmort.' },
  riemen: { gut: 'Der Riemen ist straff.', neu: 'Der neue Riemen.', defekt: 'Der Riemen ist ausgeleiert und hängt lose.' },
  motor: { gut: 'Der Motor sieht gut aus.', neu: 'Der neue Motor.', defekt: 'Am Motor klebt Russ. Er lässt sich nicht mehr drehen.' },
  tonkopf: { gut: 'Der Tonkopf glänzt.', neu: 'Der neue Tonkopf.', staub: 'Auf dem Tonkopf klebt brauner Abrieb vom Band. Ein Pinsel hilft.', defekt: 'Das Band hat eine tiefe Rille in den Tonkopf geschliffen.' },
  batteriefach: { gut: 'Dem Batteriefach sieht man nichts an. Das Messgerät weiss mehr.', neu: 'Das neue Batteriefach.', defekt: 'Im Batteriefach ist etwas ausgelaufen. Miss es nach.' },
  objektiv: { gut: 'Das Glas des Objektivs ist klar.', neu: 'Das neue Objektiv.', staub: 'Auf dem Glas liegt feiner Staub. Ein Pinsel hilft.', defekt: 'Das Glas des Objektivs ist zerkratzt.' },
  verschluss: { gut: 'Die Lamellen des Verschlusses liegen sauber übereinander.', neu: 'Der neue Verschluss.', defekt: 'Zwei Lamellen des Verschlusses sind verbogen.' },
  blitz: { gut: 'Der Blitz sieht gut aus.', neu: 'Der neue Blitz.', defekt: 'Der Blitz ist durchgebrannt, das Glas ist schwarz.' }
};

const AKKU_TOT = 'Das Messgerät zeigt 0,0 Volt. Der Akku ist tot.', AKKU_GUT = 'Das Messgerät zeigt 3,9 Volt. Der Akku ist in Ordnung.', AKKU_ZU = 'An den Akku kommst du erst, wenn der Bildschirm weg ist.';
export const MELDUNG = {
  volt0: { konsole: 'Das Messgerät zeigt 0,0 Volt. Das Netzteil ist tot.', kassettenspieler: 'Das Messgerät zeigt 0,0 Volt. Vom Batteriefach kommt nichts.', sonst: AKKU_TOT },
  voltSchwach: 'Das Messgerät zeigt 3,4 Volt. Der Akku ist gesund, wurde aber lange nicht geladen.',
  voltGut: { konsole: 'Das Messgerät zeigt 12,0 Volt. Das Netzteil ist in Ordnung.', kassettenspieler: 'Das Messgerät zeigt 3,0 Volt. Das Batteriefach ist in Ordnung.', sonst: AKKU_GUT },
  messen1: 'Eine Messspitze sitzt. Setze die zweite auf den anderen Punkt.',
  messenZu: { handy: AKKU_ZU, tablet: AKKU_ZU, konsole: 'Ans Netzteil kommst du erst, wenn der Deckel weg ist.', pc: 'Am PC gibt es nichts zu messen. Nimm die Lupe.',
    laptop: 'An den Akku kommst du erst, wenn die Tastatur weg ist.', kopfhoerer: 'Am Kopfhörer gibt es nichts zu messen. Nimm die Lupe.', kassettenspieler: 'Ans Batteriefach kommst du erst, wenn der Deckel weg ist.', kamera: 'An den Akku kommst du erst, wenn der Deckel weg ist.' },
  dunkel: { kopfhoerer: 'Im Kopfhörer bleibt es ganz still.', sonst: '{Wer} bleibt dunkel.' },
  tasten: 'Der Laptop läuft, aber einige Tasten schreiben nichts.',
  einseitig: 'Der Testton kommt nur auf einer Seite.',
  rauscht: 'Es rauscht laut, der Testton geht darin fast unter.',
  dumpf: { kopfhoerer: 'Der Testton klingt dünn, das Polster dichtet nicht ab.', kassettenspieler: 'Das Band läuft, aber alles klingt dumpf.' },
  steht: 'Das Lämpchen leuchtet, aber die Spulen drehen sich nicht.',
  leiert: 'Das Band läuft, aber die Musik leiert.',
  unscharf: 'Die Kamera läuft, aber das Testbild ist ganz trüb.',
  klemmt: 'Die Kamera läuft, doch beim Auslösen klemmt es.',
  blitzlos: 'Die Kamera macht ein Bild, aber es blitzt nicht.',
  riss: 'Das Handy läuft, aber durch die Sprünge erkennt man kaum etwas.',
  flackern: 'Das Bild flackert.',
  stumm: 'Das Tablet läuft, aber der Testton bleibt stumm.',
  taub: 'Das Tablet läuft, reagiert aber nicht auf den Finger.',
  heiss: '{Wer} läuft kurz, wird heiss und schaltet sich aus.',
  knackt: 'Die Konsole läuft. Sobald eine Disc drin ist, knackt es.',
  piepst: 'Der PC piepst dreimal und geht wieder aus.',
  schwarz: 'Der PC läuft, aber es kommt kein Bild.',
  daten: 'Der PC startet und meldet, dass ein Laufwerk fehlt.',
  gut: { kopfhoerer: 'Der Testton klingt auf beiden Seiten klar.', sonst: '{Wer} läuft wieder.' },
  sauberLadebuchse: 'Die Ladebuchse ist sauber.',
  sauberLuefter: 'Der Lüfter ist sauber und dreht wieder.',
  sauberTonkopf: 'Der Tonkopf ist wieder blank.',
  sauberObjektiv: 'Das Glas ist wieder klar.',
  sauberWaermeleitpaste: 'Die alte Paste ist weg, die neue ist aufgetragen.',
  sauberNass: 'Der Belag ist weg. Schau dir das Teil jetzt mit der Lupe an.',
  messenNass: 'Die Messspitzen finden durch den Belag keinen Kontakt. Putze ihn zuerst weg.',
  muenzeRaus: 'Eine alte Münze hat alles verklemmt. Jetzt dreht es wieder frei.',
  steckerGerade: 'Der Stecker sass schief. Tippe ihn an, dann sitzt er richtig.',
  weiterPutzen: 'Streiche noch etwas länger hin und her.',
  nichtsZuPutzen: 'Hier gibt es nichts zu putzen.',
  nochDrin: 'Baue zuerst das alte Teil aus.',
  nochDa: 'Wirf zuerst das alte Teil in den Eimer.',
  neuBehalten: 'Dieses Teil ist neu, das wirfst du nicht weg.',
  nochNicht: 'Das geht noch nicht. Zuerst muss hinein, was darunter liegt.',
  zuKurz: 'Zu kurz. Halte gedrückt, bis der Ring voll ist.',
  altImLager: 'Das Teil ist gut. Es liegt jetzt in deinem Lager.',
  altKaputt: 'Das Teil ist kaputt. Es gehört in den Eimer.',
  altVoll: 'Davon hast du schon neun Stück, mehr passen nicht ins Lager.',
  weggeworfenDa: 'Ein neues Teil liegt links im Lager.',
  weggeworfenLeer: 'Davon ist keines mehr im Lager. Bestell es rechts am Computer.',
  leer: 'Davon hast du keines mehr. Bestell es am Computer.',
  schonNeu: 'Dieses Teil hast du schon ersetzt.',
  passt: 'Passt {zum} auf der Matte.',
  seitlich: 'Zieh das Teil zur Seite heraus.',
  naeher: 'Das Werkzeug stimmt. Setze es genau auf die richtige Stelle.',
  davor: 'Hier liegt noch etwas darüber. Baue das zuerst aus.',
  hierNicht: 'Hier hilft dieses Werkzeug nicht.',
  kabelGeloetet: 'Der Bruch ist verlötet.',
  nichtsZuLoeten: 'Hier gibt es nichts zu löten.',
  loetstelle: 'Löten kannst du das Kabel nur dort, wo es aus der Muschel kommt.',
  ohneLoeten: 'Für den Chip brauchst du das Zertifikat Löten vom Computer. Bis dahin ist der Chip nie das Problem.',
  ohneLoetenAlt: 'Für den Chip brauchst du das Zertifikat Löten vom Computer.',
  imVorrat: 'Liegt schon bereit und passt {zum} auf der Matte.'
};
// Was das Prüfgerät nach dem Einschalten meldet
export const PRUEFUNG = { teil: teil => `Das Prüfgerät meldet: ${teil}.`, nichts: 'Das Prüfgerät findet kein kaputtes Teil. Etwas anderes stört.' };
// Wenn ich ein Kundengerät beiseitelege
export const SPAETER = 'Gut, dann hole ich es später ab.';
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
