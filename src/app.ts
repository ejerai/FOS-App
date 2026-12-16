import { sprite } from './ui/icons';
import { loaderView, initLoader } from './components/sections/loader';
import { navView, initNav } from './components/sections/nav';
import { heroView, initHero } from './components/sections/hero';
import { marqueeView } from './components/sections/marquee';
import { featuresView, initFeatures } from './components/sections/features';
import { demoView, videoDialogView, initDemoVideo } from './components/sections/demo-video';
import { stepsView, personasView } from './components/sections/info';
import { formatsView, initFormats } from './components/sections/formats';
import { faqView, initFaq } from './components/sections/faq';
import { ctaView, footerView } from './components/sections/footer';
import { initReveal } from './components/sections/reveal';

/** Render semua bagian lalu pasang perilakunya. Urutan di sini = urutan di halaman. */
export function createApp(root: HTMLElement): void {
  root.innerHTML = [
    sprite(), loaderView(), navView(),
    '<main id="top">',
    heroView(), marqueeView(), featuresView(), demoView(), stepsView(), formatsView(), personasView(), faqView(), ctaView(),
    '</main>',
    footerView(), videoDialogView(),
  ].join('');

  initNav();
  initHero();
  initFeatures();
  initDemoVideo();
  initFormats();
  initFaq();
  initReveal();
  void initLoader();
}
