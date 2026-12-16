import { html } from '../../lib/html';
import { fileIcon } from '../../ui/icons';
import { marqueeItems } from '../../data/content';

const chips = marqueeItems.map((m) => `<div class="chip">${fileIcon(m.kind)}<span>${m.label}</span></div>`).join('');

/** Empat salinan + animasi geser -50% = loop mulus tanpa lompatan. */
export const marqueeView = (): string => html`
  <section class="marquee-sec reveal">
    <p>Mendukung file yang kamu pakai setiap hari:</p>
    <div class="marquee" aria-hidden="true"><div class="marquee__track">${chips.repeat(4)}</div></div>
  </section>`;
