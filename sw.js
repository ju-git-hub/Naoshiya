// Service Worker: Das Spiel startet auch ohne Internet.
// Nach jeder Änderung an einer Datei VERSION erhöhen, sonst zeigen installierte Apps die alte Fassung.
const NAME = 'naoshiya-', VERSION = `${NAME}v1`;
const DATEIEN = [
  './',
  'index.html',
  'apple-touch-icon.png',
  'auftraege.js',
  'computer.js',
  'computer.webp',
  'deko-bonsai.webp',
  'deko-katze.webp',
  'deko-lampe.webp',
  'deko-laterne.webp',
  'deko-radio.webp',
  'deko-schrank.webp',
  'deko-teekanne.webp',
  'deko-ventilator.webp',
  'deko-windspiel.webp',
  'einfuehrung.js',
  'formen.js',
  'gasse-abend.webp',
  'gasse-morgen.webp',
  'gasse-nacht.webp',
  'gasse-regennacht.webp',
  'geraete.js',
  'hand-loetkolben.webp',
  'handgriffe.js',
  'icon-192.png',
  'icon-512.png',
  'icon-maskable-512.png',
  'konsole.js',
  'kunde-buero-besorgt.webp',
  'kunde-buero-erfreut.webp',
  'kunde-buero-normal.webp',
  'kunde-gamer-besorgt.webp',
  'kunde-gamer-erfreut.webp',
  'kunde-gamer-normal.webp',
  'kunde-grossmutter-besorgt.webp',
  'kunde-grossmutter-erfreut.webp',
  'kunde-grossmutter-normal.webp',
  'kunde-koch-besorgt.webp',
  'kunde-koch-erfreut.webp',
  'kunde-koch-normal.webp',
  'kunde-kurier-normal.webp',
  'kunde-musikerin-normal.webp',
  'kunde-studentin-besorgt.webp',
  'kunde-studentin-erfreut.webp',
  'kunde-studentin-normal.webp',
  'kunde-taxi-normal.webp',
  'laden.js',
  'manifest.webmanifest',
  'matte.webp',
  'oberflaeche.js',
  'pc.js',
  'raum.js',
  'reparatur.js',
  'speicher.js',
  'spiel.js',
  'style.css',
  'tablet.js',
  'texte.js',
  'three.core.js',
  'three.module.min.js',
  'titel.js',
  'titelbild.webp',
  'ton.js',
  'wagen-links.webp',
  'wagen-rechts.webp',
  'wagen-vorne.webp',
  'werkbank.js',
  'werkstatt.js',
  'werkzeug-loetkolben.webp',
  'werkzeug-lupe.webp',
  'werkzeug-messgeraet.webp',
  'werkzeug-pinsel.webp',
  'werkzeug-plektrum.webp',
  'werkzeug-saugnapf.webp',
  'werkzeug-schraubenzieher.webp',
  'werte.js',
];

// Alle Dateien einer Version gehören zusammen. Eine neue Version gilt, sobald das Spiel einmal ganz geschlossen war.
self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(DATEIEN.map(d => new Request(d, { cache: 'reload' })))));
});
// Nur eigene alte Versionen löschen: Unter derselben Adresse liegen noch andere Apps.
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(namen => Promise.all(namen.filter(n => n.startsWith(NAME) && n !== VERSION).map(n => caches.delete(n)))));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== self.location.origin) return;
  e.respondWith(caches.open(VERSION).then(c => c.match(e.request, { ignoreSearch: true })).then(da => da || fetch(e.request)));
});