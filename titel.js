// Das Titelbild vor dem Spiel: weiterspielen oder neu anfangen.
import { yen } from './laden.js';

// Zeigt das Titelbild und wartet auf die Wahl. Gibt 'weiter' oder 'neu' zurück.
export function zeigeTitel(spiel, stand) {
  const titel = spiel.querySelector('#titel'), text = titel.querySelector('.stand'), ja = titel.querySelector('.ja'), nein = titel.querySelector('.nein');
  const dahinter = [...spiel.children].filter(e => e !== titel && e.id !== 'ton' && e.id !== 'drehen');
  dahinter.forEach(e => { e.inert = true; }); titel.hidden = false;
  return new Promise(fertig => {
    async function los(wahl) {
      ja.onclick = nein.onclick = null; dahinter.forEach(e => { e.inert = false; }); fertig(wahl);
      const ruhig = matchMedia('(prefers-reduced-motion: reduce)').matches;
      await titel.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: ruhig ? 'none' : 'scale(1.06)' }], { duration: ruhig ? 1 : 520, easing: 'cubic-bezier(.22, 1, .36, 1)', fill: 'forwards' }).finished;
      titel.hidden = true;
    }
    function anfang() {
      const { geld, bedient } = stand || {};
      text.textContent = stand && !bedient ? 'Dein erster Kunde wartet.' : stand ? `Du hast ${yen(geld)} und ${bedient === 1 ? 'ein Gerät' : `${bedient} Geräte`} repariert.` : 'Eine kleine Reparaturwerkstatt in einer Seitengasse in Tokio.';
      ja.textContent = stand ? 'Weiterspielen' : 'Wagen öffnen'; ja.onclick = () => los(stand ? 'weiter' : 'neu');
      nein.hidden = !stand; nein.textContent = 'Neu anfangen'; nein.onclick = frage;
    }
    function frage() {
      text.textContent = 'Geld, Zertifikate, Werkzeug und Deko sind dann weg.';
      ja.textContent = 'Zurück'; ja.onclick = anfang; nein.textContent = 'Löschen und neu anfangen'; nein.onclick = () => los('neu');
    }
    anfang(); ja.focus({ preventScroll: true });
  });
}
