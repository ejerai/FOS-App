import { html } from '../lib/html';

interface ButtonOptions {
  label: string;
  variant?: 'primary' | 'secondary';
  size?: 'sm' | 'md' | 'lg';
  href?: string;
  icon?: string;
  attrs?: string;
  className?: string;
}

/** Tombol bergaya shadcn: satu fungsi untuk <a> dan <button>. */
export function button({ label, variant = 'primary', size = 'md', href, icon, attrs = '', className = '' }: ButtonOptions): string {
  const cls = `btn btn--${variant} btn--${size} ${className}`.trim();
  const inner = html`${icon}<span class="btn__label">${label}</span><span class="btn__shine" aria-hidden="true"></span>`;
  return href ? `<a class="${cls}" href="${href}" ${attrs}>${inner}</a>` : `<button class="${cls}" type="button" ${attrs}>${inner}</button>`;
}
