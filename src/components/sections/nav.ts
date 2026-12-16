import { html } from '../../lib/html';
import { qs } from '../../lib/dom';
import { button } from '../../ui/button';
import { icon, mark } from '../../ui/icons';
import { site } from '../../config/site';

const links = [['Fitur', '#fitur'], ['Format', '#format'], ['Demo', '#demo'], ['FAQ', '#faq']] as const;

export const navView = (): string => html`
  <header class="nav" id="nav">
    <div class="nav__in">
      <a class="brand" href="#top" aria-label="FOS, kembali ke atas">${mark('brand__mark').replace('class="mark', 'id="navMark" class="mark')}<span class="brand__word">FOS</span></a>
      <nav class="nav__links" aria-label="Navigasi utama">${links.map(([t, h]) => `<a class="nav__link" href="${h}">${t}</a>`)}</nav>
      ${button({ label: 'Unduh untuk Windows', size: 'sm', href: site.downloadUrl, icon: icon('win', 'fill'), className: 'nav__cta', attrs: 'id="navCta"' })}
    </div>
  </header>`;

/** Tombol unduh langsung muncul (naik dari bawah) begitu pengguna mulai scroll. */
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
