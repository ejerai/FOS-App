import { html } from '../../lib/html';
import { button } from '../../ui/button';
import { icon, mark } from '../../ui/icons';
import { site } from '../../config/site';

export const ctaView = (): string => html`
  <section id="download" class="section container">
    <div class="cta reveal">
      <h2>Ready to lighten your files?</h2>
      <p>Download FOS for Windows and try Alt + click today.</p>
      ${button({ label: 'Download for Windows', size: 'lg', href: site.downloadUrl, icon: icon('win', 'fill'), className: 'cta__btn' })}
    </div>
  </section>`;

const cols: [string, [string, string][]][] = [
  ['Product', [['Download', '#download'], ['Features', '#features'], ['Formats', '#formats']]],
  ['Resources', [['Documentation', '#'], ['Changelog', '#']]],
  ['Community', [['GitHub', '#'], ['X', '#']]],
  ['Legal', [['Privacy Policy', site.privacyUrl], ['Terms of Service', site.termsUrl]]],
];

/** `prefix` is the path to the home page when rendered on other pages. */
export const footerView = (prefix = ''): string => html`
  <footer class="footer container">
    <div class="footer__grid">
      <a class="brand brand--foot" href="${prefix || '#top'}" aria-label="FOS">${mark('brand__mark')}<span class="brand__word">FOS</span></a>
      ${cols.map(([h, links]) => html`<div class="footer__col"><h5>${h}</h5>${links.map(([t, u]) => `<a href="${u.length > 1 && u.startsWith('#') ? prefix + u : u}">${t}</a>`)}</div>`)}
    </div>
    <div class="footer__copy">&copy; ${site.year} FOS. All rights reserved.</div>
  </footer>`;
