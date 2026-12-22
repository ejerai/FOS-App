import { html } from '../../lib/html';
import { site } from '../../config/site';
import type { LegalBlock, LegalDoc } from '../../types';

const block = (b: LegalBlock): string => ('p' in b ? `<p>${b.p}</p>` : `<ul>${b.ul.map((li) => `<li>${li}</li>`).join('')}</ul>`);

export const legalView = (doc: LegalDoc, other: { label: string; href: string }): string => html`
  <main class="legal" id="top">
    <aside class="legal__toc" aria-label="Table of contents">
      <p class="legal__toc-title">On this page</p>
      <nav>${doc.sections.map((s, i) => `<a href="#${s.id}"><span>${String(i + 1).padStart(2, '0')}</span>${s.title}</a>`)}</nav>
    </aside>
    <article class="legal__doc">
      <p class="kicker legal__kicker">Legal</p>
      <h1 class="legal__title">${doc.title}</h1>
      <p class="legal__intro">${doc.intro}</p>
      ${doc.sections.map((s, i) => html`
        <section class="legal__sec" id="${s.id}">
          <h2><span>${i + 1}.</span> ${s.title}</h2>
          ${s.blocks.map(block)}
        </section>`)}
      <p class="legal__meta"><span>Last updated: ${site.legalUpdated}</span></p>
      <p class="legal__other">Also read our <a href="${other.href}">${other.label}</a>.</p>
    </article>
  </main>`;
