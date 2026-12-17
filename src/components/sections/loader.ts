import { html } from '../../lib/html';
import { prefersReducedMotion, qs, wait } from '../../lib/dom';

const DOTS = [
  { x: 0, y: -31, c: '#E5483B' }, { x: 29.5, y: -9.6, c: '#2F6BE0' }, { x: 18.2, y: 25.1, c: '#1E9E5A' },
  { x: -18.2, y: 25.1, c: '#8B5CF6' }, { x: -29.5, y: -9.6, c: '#F5A524' },
];

export const loaderView = (): string => html`
  <div class="loader" id="loader" aria-hidden="true">
    <div class="loader__bg"></div>
    <svg class="loader__logo" viewBox="-46 -46 92 92">
      <circle class="l-ring" r="31" fill="none" stroke="rgba(28,31,38,.3)" stroke-width="2" pathLength="100" transform="rotate(-90)"/>
      <g class="l-folder"><g transform="scale(.6)">
        <path d="M-26 -16 Q-26 -20 -22 -20 H-9 L-3 -13 H22 Q26 -13 26 -9 V16 Q26 20 22 20 H-22 Q-26 20 -26 16 Z" fill="url(#fBack)"/>
        <path d="M-26 -4 Q-26 -8 -22 -8 H22 Q26 -8 26 -4 V16 Q26 20 22 20 H-22 Q-26 20 -26 16 Z" fill="url(#fFront)"/>
      </g></g>
      ${DOTS.map((d, i) => html`<g class="l-dot" style="--x:${d.x}px;--y:${d.y}px;--tx:${-d.x}px;--ty:${-d.y}px;--i:${i}"><circle cx="${d.x}" cy="${d.y}" r="6.5" fill="${d.c}"/><circle cx="${d.x - 1.6}" cy="${d.y - 2}" r="2.2" fill="#fff" fill-opacity=".35"/></g>`)}
    </svg>
  </div>`;

const INTRO_MS = 2100;   // durasi
const HOLD_MS = 280;     // jeda
const LOGO_FADE_MS = 600;
const BG_FADE_MS = 900;

export async function initLoader(): Promise<void> {
  const root = document.documentElement;
  const navMark = qs<SVGElement>('#navMark');
  const loader = qs('#loader');
  const skip = prefersReducedMotion() || new URLSearchParams(location.search).has('noloader');

  const reveal = (): void => {
    navMark.classList.add('is-in');
    root.classList.remove('is-loading');
    root.classList.add('is-ready');
  };

  if (skip) { loader.remove(); reveal(); return; }

  window.scrollTo(0, 0);
  const failsafe = window.setTimeout(() => { loader.remove(); reveal(); }, 7000);
  await wait(INTRO_MS + HOLD_MS);

  const logo = qs<SVGElement>('.loader__logo', loader);
  const bg = qs('.loader__bg', loader);
  const ease = 'cubic-bezier(.4, 0, .2, 1)';

  logo.animate(
    [{ opacity: 1, transform: 'scale(1)' }, { opacity: 0, transform: 'scale(1.06)' }],
    { duration: LOGO_FADE_MS, easing: ease, fill: 'forwards' },
  );
  await wait(LOGO_FADE_MS * 0.45);

  reveal();
  const fade = bg.animate([{ opacity: 1 }, { opacity: 0 }], { duration: BG_FADE_MS, easing: ease, fill: 'forwards' });
  await fade.finished.catch(() => undefined);
  clearTimeout(failsafe);
  loader.remove();
}