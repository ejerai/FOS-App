import { html } from '../../lib/html';
import { personas, steps } from '../../data/content';

export const stepsView = (): string => html`
  <section id="cara" class="section container">
    <p class="kicker reveal">Cara kerja</p>
    <h2 class="display-sans reveal">Dari klik ke hasil <span class="is-muted">dalam hitungan detik.</span></h2>
    <div class="steps">
      ${steps.map((s, i) => html`
        <div class="step reveal" style="--rd:${i * 0.08}s">
          <span class="step__n">${i + 1}</span><h4>${s.title}</h4><p>${s.description}</p>
        </div>`)}
    </div>
  </section>`;

export const personasView = (): string => html`
  <section class="section container">
    <p class="kicker reveal">Untuk siapa</p>
    <h2 class="display-sans reveal">Untuk yang filenya <span class="is-muted">terlalu besar untuk dikirim.</span></h2>
    <div class="personas">
      ${personas.map((p, i) => html`
        <div class="persona reveal" style="--rd:${i * 0.08}s">
          <span class="persona__em" style="background:${p.tint}">${p.emoji}</span><h4>${p.title}</h4><p>${p.description}</p>
        </div>`)}
    </div>
  </section>`;
