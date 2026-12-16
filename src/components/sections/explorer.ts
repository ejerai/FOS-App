import { html } from '../../lib/html';
import { qs } from '../../lib/dom';
import { fileIcon, folderIcon, icon, mark } from '../../ui/icons';
import type { FileKind } from '../../types';

interface Row { kind: FileKind | 'folder'; name: string; date: string; type: string; size: string; selected?: boolean }

const rows: Row[] = [
  { kind: 'folder', name: 'Arsip', date: '28/11/2026 16.40', type: 'Folder file', size: '' },
  { kind: 'folder', name: 'Proyek FOS', date: '03/12/2026 10.02', type: 'Folder file', size: '' },
  { kind: 'pdf', name: 'laporan.pdf', date: '02/12/2026 09.14', type: 'Dokumen PDF', size: '8.604 KB' },
  { kind: 'img', name: 'foto-liburan.jpg', date: '05/12/2026 14.32', type: 'Berkas JPG', size: '4.300 KB', selected: true },
  { kind: 'doc', name: 'proposal.docx', date: '01/12/2026 11.20', type: 'Dokumen Microsoft Word', size: '5.222 KB' },
  { kind: 'xls', name: 'anggaran.xlsx', date: '30/11/2026 15.48', type: 'Lembar Kerja Microsoft Excel', size: '3.277 KB' },
  { kind: 'vid', name: 'demo.mp4', date: '29/11/2026 20.05', type: 'Berkas MP4', size: '217.088 KB' },
  { kind: 'img', name: 'desain.png', date: '27/11/2026 13.11', type: 'Berkas PNG', size: '2.662 KB' },
];

const navItems: [string, string, boolean?][] = [
  ['home', 'Beranda'], ['gallery', 'Galeri'], ['folder', 'Dokumen', true], ['desktop', 'Desktop'],
  ['download', 'Unduhan'], ['pictures', 'Gambar'], ['music', 'Musik'], ['video', 'Video'], ['laptop', 'PC ini'],
];

const navIconTone: Record<string, string> = { home: '#0A84E0', gallery: '#2F6BE0', desktop: '#0A84E0', download: '#1E9E5A', pictures: '#2F6BE0', music: '#E5483B', video: '#8B5CF6', laptop: '#0A84E0' };

const rowView = (r: Row): string => html`
  <div class="xp-row ${r.selected && 'is-sel'}">
    <span class="c-name">${r.kind === 'folder' ? folderIcon('xp-fi') : fileIcon(r.kind, 'xp-fi')}${r.name}</span>
    <span class="c-date">${r.date}</span><span class="c-type">${r.type}</span>
    <span class="c-size">${r.selected ? '<span class="a">4.300 KB</span><span class="b">780 KB</span>' : r.size}</span>
    ${r.selected && html`
      <div class="xp-anchor">
        <div class="xp-radial">
          <div class="xp-disc"></div>${mark('xp-center')}
          <div class="xp-item xp-item--t is-hl">${icon('compress')}<em>Kompres</em></div>
          <div class="xp-item xp-item--r">${icon('convert')}<em>Konversi</em></div>
          <div class="xp-item xp-item--b">${icon('topdf')}<em>Ke PDF</em></div>
          <div class="xp-item xp-item--l">${icon('dots')}<em>Lainnya</em></div>
        </div>
        ${icon('cursor', 'xp-cursor')}
        <div class="xp-key">Alt + klik</div>
      </div>`}
  </div>`;

const cmd = (name: string, label?: string): string => html`<span class="xp-cmd">${icon(name)}${label && `<span>${label}</span>`}</span>`;

/** Mockup File Explorer Windows 11 (mode terang) dengan demo Alt + klik berulang. */
export const explorerView = (): string => html`
  <div class="xp-frame" id="xpFrame">
    <div class="xp" id="xp" aria-hidden="true">
      <div class="xp-wall"></div>
      <div class="xp-recycle"><svg viewBox="0 0 24 24"><path d="M6 7h12l-1 13H7zM4 7h16M9 7V4h6v3" fill="#cfe6fb" stroke="#fff" stroke-width="1.4" stroke-linejoin="round"/></svg><span>Tempat Sampah</span></div>
      <div class="xp-win">
        <div class="xp-tabs">
          <div class="xp-tab">${folderIcon('xp-fi')}<span>Dokumen</span>${icon('x', 'xp-tab__x')}</div>
          <div class="xp-plus">${icon('plus')}</div>
          <div class="xp-caps"><i>${icon('minus')}</i><i>${icon('square')}</i><i class="is-close">${icon('x')}</i></div>
        </div>
        <div class="xp-addr">
          <div class="xp-nav-btns">${icon('back')}${icon('forward')}${icon('up')}${icon('refresh')}</div>
          <div class="xp-crumb">${folderIcon('xp-fi')}${icon('chev-r', 'xp-chev')}<span>Dokumen</span>${icon('chev-r', 'xp-chev')}</div>
          <div class="xp-search">${icon('search')}<span>Cari di Dokumen</span></div>
        </div>
        <div class="xp-cmdbar">
          <span class="xp-new">${icon('plus')}<span>Baru</span>${icon('chev', 'xp-chev')}</span><i class="xp-sep"></i>
          ${cmd('cut')}${cmd('copy')}${cmd('paste')}${cmd('rename')}${cmd('share')}${cmd('trash')}<i class="xp-sep"></i>
          ${cmd('sort', 'Urutkan')}${cmd('list', 'Tampilan')}${cmd('dots')}
        </div>
        <div class="xp-body">
          <aside class="xp-side">
            ${navItems.map(([ic, label, on]) => html`<div class="xp-nav-item ${on && 'is-on'}">${ic === 'folder' ? folderIcon('xp-fi') : `<svg class="ic" style="color:${navIconTone[ic]}"><use href="#i-${ic}"/></svg>`}<span>${label}</span></div>`)}
          </aside>
          <div class="xp-list">
            <div class="xp-head"><span>Nama</span><span>Tanggal diubah</span><span>Jenis</span><span>Ukuran</span></div>
            ${rows.map(rowView)}
          </div>
        </div>
        <div class="xp-status"><span>8 item</span><i class="xp-sep"></i><span>1 item dipilih&nbsp;&nbsp;4,20 MB</span></div>
      </div>
      <div class="xp-toast">
        <div class="xp-toast__hd">${mark('xp-toast__mk')}<span>FOS</span><em>sekarang</em></div>
        <div class="xp-toast__bd">${fileIcon('img', 'xp-toast__ft')}<div><b>foto-liburan.jpg</b><span class="p">Mengompres gambar...</span><span class="d">4,2 MB &rarr; 780 KB (&minus;81%)</span></div></div>
        <div class="xp-toast__bar"><i></i></div>
      </div>
      <div class="xp-taskbar">
        <span class="xp-t"><svg class="ic"><use href="#i-winblue"/></svg></span>
        <span class="xp-t xp-t--search">${icon('search')}<span>Cari</span></span>
        <span class="xp-t is-active">${folderIcon('xp-fi')}</span>
        <span class="xp-t">${mark('xp-fi')}</span>
        <span class="xp-t xp-t--edge"></span>
        <div class="xp-tray">${icon('chev')}${icon('wifi')}${icon('volume')}${icon('battery')}<span class="xp-clock">10.20<br>06/12/2026</span></div>
      </div>
    </div>
  </div>`;

/** Skala mockup 1024px mengikuti lebar kontainernya. */
export function initExplorer(): void {
  const frame = qs('#xpFrame');
  const fit = (): void => { frame.style.setProperty('--xp-scale', String(frame.clientWidth / 1024)); };
  new ResizeObserver(fit).observe(frame);
  fit();
}
