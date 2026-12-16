import { html } from '../../lib/html';
import { button } from '../../ui/button';
import { icon, mark } from '../../ui/icons';
import { site } from '../../config/site';

export const ctaView = (): string => html`
  <section id="unduh" class="section container">
    <div class="cta reveal">
      <h2>Siap meringankan file kamu?</h2>
      <p>Unduh FOS untuk Windows dan coba Alt + klik hari ini.</p>
      ${button({ label: 'Unduh untuk Windows', size: 'lg', href: site.downloadUrl, icon: icon('win', 'fill'), className: 'cta__btn' })}
    </div>
  </section>`;

const cols: [string, [string, string][]][] = [
  ['Produk', [['Unduh', '#unduh'], ['Fitur', '#fitur'], ['Format', '#format']]],
  ['Sumber', [['Dokumentasi', '#'], ['Catatan rilis', '#']]],
  ['Komunitas', [['GitHub', '#'], ['X', '#']]],
  ['Legal', [['Kebijakan Privasi', site.privacyUrl], ['Ketentuan Layanan', site.termsUrl]]],
];

export const footerView = (): string => html`
  <footer class="footer container">
    <div class="footer__grid">
      <a class="brand brand--foot" href="#top" aria-label="FOS">${mark('brand__mark')}<span class="brand__word">FOS</span></a>
      ${cols.map(([h, links]) => html`<div class="footer__col"><h5>${h}</h5>${links.map(([t, u]) => `<a href="${u}">${t}</a>`)}</div>`)}
    </div>
    <div class="footer__copy">&copy; ${site.year} FOS. Hak cipta dilindungi.</div>
  </footer>`;
