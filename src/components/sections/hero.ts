import { html } from '../../lib/html';
import { button } from '../../ui/button';
import { icon } from '../../ui/icons';
import { site } from '../../config/site';
import { explorerView, initExplorer } from './explorer';

export const heroView = (): string => html`
  <section class="hero">
    <div class="hero__grid" aria-hidden="true"></div>
    <div class="hero__in">
      <h1 class="hero__title" data-stagger style="--i:0">Compress Files <span class="is-muted">in One Click</span></h1>
      <p class="hero__lead" data-stagger style="--i:1">Images, PDF, Word, Excel, and video. Compress, convert, and turn images into PDFs right from the radial menu on Windows.</p>
      <div class="hero__cta" id="heroCta" data-stagger style="--i:2">
        ${button({ label: 'Download for Windows', size: 'lg', href: site.downloadUrl, icon: icon('win', 'fill') })}
        ${button({ label: 'Watch Demo', variant: 'secondary', size: 'lg', icon: icon('play', 'fill'), attrs: 'data-demo' })}
      </div>
      <p class="hero__fine" data-stagger style="--i:3">By continuing, you agree to our <a href="${site.termsUrl}">Terms</a> and <a href="${site.privacyUrl}">Privacy</a>.</p>
    </div>
    <div class="hero__stage" data-stagger style="--i:5">${explorerView()}</div>
  </section>`;

export const initHero = (): void => initExplorer();
