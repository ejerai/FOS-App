import { html } from '../../lib/html';
import { qs } from '../../lib/dom';
import { button } from '../../ui/button';
import { icon, mark } from '../../ui/icons';
import { site } from '../../config/site';

const links = [['Features', '#features'], ['Formats', '#formats'], ['Demo', '#demo'], ['FAQ', '#faq']] as const;

/** `prefix` is the path to the home page (e.g. './index.html') when rendered on other pages. */
export const navView = (prefix = ''): string => html`
  <header class="nav" id="nav">
    <div class="nav__in">
      <a class="brand" href="${prefix || '#top'}" aria-label="FOS, back to top">${mark('brand__mark').replace('class="mark', 'id="navMark" class="mark')}<span class="brand__word">FOS</span></a>
      <nav class="nav__links" aria-label="Main navigation">${links.map(([t, h]) => `<a class="nav__link" href="${prefix}${h}">${t}</a>`)}</nav>
      ${button({ label: 'Download for Windows', size: 'sm', href: `${prefix}${site.downloadUrl}`, icon: icon('win', 'fill'), className: 'nav__cta', attrs: 'id="navCta"' })}
    </div>
  </header>`;

/** The download button rises into view as soon as the user starts scrolling. */
export function initNav(): void {
  const nav = qs('#nav');
  let ticking = false;
  const update = (): void => {
    nav.classList.toggle('is-scrolled', window.scrollY > 2);
    ticking = false;
  };
  window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  update();
}
