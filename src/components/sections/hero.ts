import { html } from '../../lib/html';
import { button } from '../../ui/button';
import { icon } from '../../ui/icons';
import { site } from '../../config/site';
import { explorerView, initExplorer } from './explorer';

export const heroView = (): string => html`
  <section class="hero">
    <div class="hero__grid" aria-hidden="true"></div>
    <div class="hero__in">
      <h1 class="hero__title" data-stagger style="--i:0">Kompres File <span class="is-muted">Sekali Klik</span></h1>
      <p class="hero__lead" data-stagger style="--i:1">Gambar, PDF, Word, Excel, dan video. Kompres, konversi, dan ubah gambar jadi PDF langsung dari menu melingkar di Windows.</p>
      <div class="hero__cta" id="heroCta" data-stagger style="--i:2">
        ${button({ label: 'Unduh untuk Windows', size: 'lg', href: site.downloadUrl, icon: icon('win', 'fill') })}
        ${button({ label: 'Tonton Demo', variant: 'secondary', size: 'lg', icon: icon('play', 'fill'), attrs: 'data-demo' })}
      </div>
      <p class="hero__fine" data-stagger style="--i:3">Dengan melanjutkan, kamu menyetujui <a href="${site.termsUrl}">Ketentuan</a> dan <a href="${site.privacyUrl}">Privasi</a>.</p>
    </div>
    <div class="hero__stage" data-stagger style="--i:5">${explorerView()}</div>
  </section>`;

export const initHero = (): void => initExplorer();
