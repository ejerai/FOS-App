import { html } from '../../lib/html';
import { prefersReducedMotion, qs, wait } from '../../lib/dom';

const DOTS = [
  { x: 0, y: -31, c: '#E5483B' }, { x: 29.5, y: -9.6, c: '#2F6BE0' }, { x: 18.2, y: 25.1, c: '#1E9E5A' },
  { x: -18.2, y: 25.1, c: '#8B5CF6' }, { x: -29.5, y: -9.6, c: '#F5A524' },
];

/** Layar loading: hanya animasi logo (cincin tergambar, folder muncul, lima titik keluar dari folder). */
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

const INTRO_MS = 2100;
const FLIGHT_MS = 1100;

/** Setelah intro selesai: logo meluncur ke posisi di navigasi, latar memudar, lalu konten masuk bertahap. */
export async function initLoader(): Promise<void> {
  const root = document.documentElement;
  const navMark = qs<SVGElement>('#navMark');
  const loader = qs('#loader');
  const skip = prefersReducedMotion() || new URLSearchParams(location.search).has('noloader');

  const finish = (): void => {
    loader.remove();
    navMark.classList.add('is-in');
    root.classList.remove('is-loading');
    root.classList.add('is-ready');
  };

  if (skip) { finish(); return; }

  window.scrollTo(0, 0);
  const failsafe = window.setTimeout(finish, 7000);
  await wait(INTRO_MS);

  const logo = qs<SVGElement>('.loader__logo', loader);
  const bg = qs('.loader__bg', loader);
  const a = logo.getBoundingClientRect();
  const b = navMark.getBoundingClientRect();
  const dx = b.left + b.width / 2 - (a.left + a.width / 2);
  const dy = b.top + b.height / 2 - (a.top + a.height / 2);
  const s = b.width / a.width;

  root.classList.add('is-ready');
  root.classList.remove('is-loading');

  bg.animate([{ opacity: 1, backdropFilter: 'blur(0px)' }, { opacity: 0, backdropFilter: 'blur(14px)' }], { duration: 900, delay: 180, easing: 'cubic-bezier(.4,0,.2,1)', fill: 'forwards' });
  const flight = logo.animate(
    [
      { transform: 'translate3d(0,0,0) scale(1)' },
      { transform: 'translate3d(0,-6px,0) scale(1.08)', offset: 0.16 },
      { transform: `translate3d(${dx}px,${dy}px,0) scale(${s * 1.12})`, offset: 0.86 },
      { transform: `translate3d(${dx}px,${dy}px,0) scale(${s})` },
    ],
    { duration: FLIGHT_MS, easing: 'cubic-bezier(.65,0,.2,1)', fill: 'forwards' },
  );
  await flight.finished.catch(() => undefined);
  clearTimeout(failsafe);
  navMark.classList.add('is-in');
  await wait(60);
  loader.remove();
}
