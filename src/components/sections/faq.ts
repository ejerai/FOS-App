import { html } from '../../lib/html';
import { qsa } from '../../lib/dom';
import { icon } from '../../ui/icons';
import { faq } from '../../data/faq';

export const faqView = (): string => html`
  <section id="faq" class="section container container--faq">
    <h2 class="faq__title reveal">Pertanyaan yang sering diajukan</h2>
    <div class="faq reveal" id="faq">
      ${faq.map((f, i) => html`
        <div class="faq__item">
          <h3><button class="faq__q" id="faq-q-${i}" aria-expanded="false" aria-controls="faq-a-${i}"><span>${f.question}</span>${icon('chev')}</button></h3>
          <div class="faq__a" id="faq-a-${i}" role="region" aria-labelledby="faq-q-${i}"><div class="faq__a-in"><p>${f.answer}</p></div></div>
        </div>`)}
    </div>
  </section>`;

/** Akordeon: satu terbuka dalam satu waktu; tinggi dianimasikan lewat grid-template-rows. */
export function initFaq(): void {
  const items = qsa('.faq__item');
  items.forEach((item) => {
    const q = item.querySelector<HTMLButtonElement>('.faq__q');
    q?.addEventListener('click', () => {
      const open = !item.classList.contains('is-open');
      items.forEach((o) => { o.classList.remove('is-open'); o.querySelector('.faq__q')?.setAttribute('aria-expanded', 'false'); });
      if (open) { item.classList.add('is-open'); q.setAttribute('aria-expanded', 'true'); }
    });
  });
}
