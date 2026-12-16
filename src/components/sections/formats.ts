import { html } from '../../lib/html';
import { qs, qsa } from '../../lib/dom';
import { fileIcon, icon } from '../../ui/icons';
import { formats } from '../../data/formats';

export const formatsView = (): string => html`
  <section id="format" class="section container">
    <p class="kicker reveal">Format yang didukung</p>
    <h2 class="display-sans reveal">Satu aplikasi, <span class="is-muted">semua jenis file.</span></h2>
    <div class="tabs reveal" id="tabs">
      <div class="tablist" role="tablist" aria-label="Jenis file">
        <span class="tablist__ind" aria-hidden="true"></span>
        ${formats.map((f, i) => html`<button class="tab" role="tab" id="tab-${f.id}" aria-controls="panel-${f.id}" aria-selected="${String(i === 0)}" tabindex="${i === 0 ? 0 : -1}">${fileIcon(f.icon)}${f.label}</button>`)}
      </div>
      ${formats.map((f, i) => html`
        <div class="panel" role="tabpanel" id="panel-${f.id}" aria-labelledby="tab-${f.id}" ${i !== 0 && 'hidden'}>
          <table>
            <thead><tr>${f.columns.map((c) => `<th>${c}</th>`)}</tr></thead>
            <tbody>${f.rows.map((r) => `<tr>${r.map((c) => `<td>${c.yes ? `<span class="yes">${icon('check')}${c.text}</span>` : c.text}</td>`)}</tr>`)}</tbody>
          </table>
        </div>`)}
    </div>
  </section>`;

export function initFormats(): void {
  const root = qs('#tabs');
  const tabs = qsa<HTMLButtonElement>('.tab', root);
  const ind = qs('.tablist__ind', root);

  const moveIndicator = (t: HTMLElement): void => {
    ind.style.setProperty('--x', `${t.offsetLeft}px`);
    ind.style.setProperty('--w', `${t.offsetWidth}px`);
  };
  const select = (t: HTMLButtonElement, focus = false): void => {
    tabs.forEach((x) => {
      const on = x === t;
      x.setAttribute('aria-selected', String(on));
      x.tabIndex = on ? 0 : -1;
      qs(`#${x.getAttribute('aria-controls')}`).toggleAttribute('hidden', !on);
    });
    moveIndicator(t);
    if (focus) t.focus();
  };

  tabs.forEach((t, i) => {
    t.addEventListener('click', () => select(t));
    t.addEventListener('keydown', (e) => {
      const next = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (next) { e.preventDefault(); select(tabs[(i + next + tabs.length) % tabs.length] as HTMLButtonElement, true); }
    });
  });
  const first = tabs[0];
  if (first) {
    moveIndicator(first);
    new ResizeObserver(() => moveIndicator(qs('.tab[aria-selected="true"]', root))).observe(root);
  }
}
