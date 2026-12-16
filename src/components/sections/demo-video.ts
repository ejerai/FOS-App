import { html } from '../../lib/html';
import { qs, qsa } from '../../lib/dom';
import { icon } from '../../ui/icons';
import { site } from '../../config/site';

export const demoView = (): string => html`
  <section id="demo" class="section container">
    <div class="divider reveal"><span>Demo</span></div>
    <h2 class="display-sans reveal">Lihat FOS <span class="is-muted">beraksi.</span></h2>
    <div class="demo-frame reveal" id="demoFrame">
      <!-- Taruh video di public/demo/demo.mp4. Placeholder hilang otomatis saat file ditemukan. -->
      <video id="inlineVideo" preload="metadata" muted playsinline poster="${site.videoPoster}"><source src="${site.videoSrc}" type="video/mp4"></video>
      <div class="demo-ph"><div>
        <button class="bigplay" type="button" data-demo aria-label="Putar video demo">${icon('play', 'fill')}</button>
        <p>Video demo segera hadir.</p>
      </div></div>
    </div>
  </section>`;

export const videoDialogView = (): string => html`
  <dialog id="demoDlg" class="dlg" aria-label="Video demo FOS">
    <div class="dlg__box" id="dlgBox">
      <button class="dlg__x" type="button" id="dlgX" aria-label="Tutup">${icon('x')}</button>
      <video id="dlgVideo" controls playsinline preload="none" poster="${site.videoPoster}"><source src="${site.videoSrc}" type="video/mp4"></video>
      <div class="dlg__msg"><div><b>Video demo segera hadir</b><span>Nantikan pembaruan berikutnya.</span></div></div>
    </div>
  </dialog>`;

export function initDemoVideo(): void {
  const frame = qs('#demoFrame');
  const inline = qs<HTMLVideoElement>('#inlineVideo');
  const dlg = qs<HTMLDialogElement>('#demoDlg');
  const box = qs('#dlgBox');
  const video = qs<HTMLVideoElement>('#dlgVideo');

  inline.addEventListener('loadedmetadata', () => frame.classList.add('has-video'));
  video.querySelector('source')?.addEventListener('error', () => box.classList.add('no-video'));

  const open = (): void => {
    if (typeof dlg.showModal === 'function') dlg.showModal(); else dlg.setAttribute('open', '');
    video.load();
    void video.play().catch(() => undefined);
  };
  const close = (): void => { video.pause(); dlg.close(); };

  qsa('[data-demo]').forEach((b) => b.addEventListener('click', open));
  qs('#dlgX').addEventListener('click', close);
  dlg.addEventListener('click', (e) => { if (e.target === dlg) close(); });
  dlg.addEventListener('close', () => video.pause());
}
