// Zettel, Knöpfe und Anzeigen.
import { STIMMUNGEN } from './werte.js';
import { yen } from './laden.js';

const SYMBOLE = {
  morgen: '<circle cx="12" cy="14" r="4"/><path d="M12 5v2M4.9 7.9l1.4 1.4M19.1 7.9l-1.4 1.4M2.5 14h2M19.5 14h2M5 20h14"/>',
  abend: '<path d="M9 4h6M9 20h6M12 2v2"/><path d="M9 4C6 6.500 5 9 5 12s1 5.500 4 8h6c3-2.500 4-5 4-8s-1-5.500-4-8M5.500 9h13M5.500 15h13"/>',
  nacht: '<path d="M20 14.500A8.500 8.500 0 0 1 9.500 4a8.500 8.500 0 1 0 10.500 10.500z"/>',
  regennacht: '<path d="M7 15a4 4 0 0 1-.4-8A5.500 5.500 0 0 1 17 8.200 3.500 3.500 0 0 1 17.500 15zM8 18l-1 3M12.500 18l-1 3M17 18l-1 3"/>'
};
const STELLE = { links: 0, vorne: 1, rechts: 2 };

export function erstelleOberflaeche(spiel, { beiBlick, beiStimmung }) {
  const zettel = spiel.querySelector('#zettel'), name = zettel.querySelector('.name'), text = zettel.querySelector('.text'), antwort = zettel.querySelector('.antwort');
  const blicke = spiel.querySelector('#blicke'), wartet = spiel.querySelector('.wartet'), stimmung = spiel.querySelector('#stimmung'), hinweis = spiel.querySelector('#hinweis'), geld = spiel.querySelector('#geld'), betrag = zettel.querySelector('.betrag'), bezahlbar = spiel.querySelector('.bezahlbar');
  let inhalt = null, ansicht = 'vorne';

  blicke.addEventListener('click', e => { const b = e.target.closest('button'); if (b) beiBlick(b.dataset.ansicht); });
  stimmung.addEventListener('click', beiStimmung);
  antwort.addEventListener('click', () => inhalt?.weiter?.());

  // Der Zettel hängt am Fenster. Schaue ich zum Regal, zeigt ein Punkt, dass jemand wartet.
  function aktualisiere() {
    const zeigen = !!inhalt && ansicht === 'vorne', warVersteckt = zettel.hidden;
    zettel.hidden = !zeigen;
    wartet.hidden = !inhalt || ansicht === 'vorne';
    if (zeigen && warVersteckt) zettel.animate([{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], { duration: 280, easing: 'cubic-bezier(.22, 1, .36, 1)' });
  }
  return {
    // Zeigt den Text. Mit Knopf wartet das Versprechen, bis er gedrückt wird.
    sage(wer, was, knopf, zahlung) {
      return new Promise(fertig => {
        const hatteFokus = document.activeElement === antwort;
        inhalt = { weiter: knopf ? () => { inhalt.weiter = null; fertig(); } : null };
        name.textContent = wer; text.textContent = was; betrag.textContent = zahlung || ''; betrag.hidden = !zahlung;
        antwort.hidden = !knopf; antwort.textContent = knopf || '';
        aktualisiere();
        if (knopf && hatteFokus) antwort.focus();
        if (!knopf) fertig();
      });
    },
    schweige() { inhalt = null; aktualisiere(); },
    zeigeBlick(a) {
      ansicht = blicke.dataset.blick = a;
      blicke.style.setProperty('--stelle', STELLE[a]);
      blicke.querySelectorAll('button').forEach(b => b.setAttribute('aria-current', b.dataset.ansicht === a));
      aktualisiere();
    },
    zeigeStimmung(id) {
      stimmung.querySelector('svg').innerHTML = SYMBOLE[id];
      stimmung.querySelector('span').textContent = STIMMUNGEN.find(s => s.id === id).name;
    },
    mitte(wort) { blicke.querySelector('[data-ansicht=vorne]').firstChild.data = wort; },
    // `reicht`: Ein Punkt am Knopf zum Computer zeigt, dass ein Zertifikat bezahlbar ist oder jemand etwas von mir kaufen will.
    zeigeGeld(n, reicht) {
      bezahlbar.hidden = !reicht;
      const neu = yen(n), war = geld.textContent; geld.textContent = neu;
      if (war && war !== neu) geld.animate([{ transform: 'scale(1.1)' }, { transform: 'none' }], { duration: 320, easing: 'cubic-bezier(.22, 1, .36, 1)' });
    },
    speicherVoll() { geld.title = 'Dieser Browser speichert den Spielstand nicht.'; geld.classList.add('ungesichert'); },
    bereit() { spiel.classList.remove('laedt'); },
    ladefehler(grund) {
      hinweis.textContent = grund || 'Die Bilder konnten nicht geladen werden. Prüfe die Internetverbindung.';
      const b = document.createElement('button'); b.type = 'button'; b.textContent = 'Neu laden'; b.onclick = () => location.reload();
      hinweis.append(b);
    }
  };
}
