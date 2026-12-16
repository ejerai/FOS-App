import { html } from '../../lib/html';
import { canHover, qsa } from '../../lib/dom';
import { features } from '../../data/features';
import { startDemo } from '../features/demos';
import type { DemoId } from '../../types';
import type { Cancel } from '../../lib/motion';

export const featuresView = (): string => html`
  <section id="fitur" class="section container">
    <div class="divider reveal"><span>Fitur</span></div>
    <h2 class="display-serif reveal">Alat yang dirancang agar setiap file jadi lebih ringan.</h2>
    <div class="cards" id="cards">
      ${features.map((f, i) => html`
        <article class="card reveal" data-feature="${f.id}" tabindex="0" style="--rd:${(i % 2) * 0.08}s">
          <div class="card__vis tone-${f.tone}">${f.visual}</div>
          <div class="card__body"><h3>${f.title}</h3><p>${f.description}</p></div>
        </article>`)}
    </div>
  </section>`;

/** Hover/fokus kartu memutar demo-nya. Di layar sentuh (tanpa hover), demo diputar saat kartu terlihat. */
export function initFeatures(): void {
  const cards = qsa<HTMLElement>('.card[data-feature]');
  const stops = new WeakMap<HTMLElement, Cancel>();

  const start = (card: HTMLElement): void => {
    if (card.classList.contains('is-active')) return;
    card.classList.add('is-active');
    stops.set(card, startDemo(card, card.dataset.feature as DemoId));
  };
  const stop = (card: HTMLElement): void => {
    card.classList.remove('is-active');
    stops.get(card)?.();
    stops.delete(card);
  };

  if (canHover()) {
    cards.forEach((c) => {
      c.addEventListener('pointerenter', () => start(c));
      c.addEventListener('pointerleave', () => stop(c));
      c.addEventListener('focusin', () => start(c));
      c.addEventListener('focusout', () => stop(c));
    });
    return;
  }
  const io = new IntersectionObserver((entries) => entries.forEach((e) => {
    const card = e.target as HTMLElement;
    if (e.isIntersecting && e.intersectionRatio >= 0.6) start(card); else stop(card);
  }), { threshold: [0, 0.6] });
  cards.forEach((c) => io.observe(c));
}
