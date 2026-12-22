import { html } from '../../lib/html';
import { personas, steps } from '../../data/content';

export const stepsView = (): string => html`
  <section id="how-it-works" class="section container">
    <p class="kicker reveal">How it works</p>
    <h2 class="display-sans reveal">From click to result <span class="is-muted">in seconds.</span></h2>
    <div class="steps">
      ${steps.map((s, i) => html`
        <div class="step reveal" style="--rd:${i * 0.08}s">
          <span class="step__n">${i + 1}</span><h4>${s.title}</h4><p>${s.description}</p>
        </div>`)}
    </div>
  </section>`;

export const personasView = (): string => html`
  <section class="section container">
    <p class="kicker reveal">Who it is for</p>
    <h2 class="display-sans reveal">For anyone whose files are <span class="is-muted">too big to send.</span></h2>
    <div class="personas">
      ${personas.map((p, i) => html`
        <div class="persona reveal" style="--rd:${i * 0.08}s">
          <span class="persona__em" style="background:${p.tint}">${p.emoji}</span><h4>${p.title}</h4><p>${p.description}</p>
        </div>`)}
    </div>
  </section>`;
