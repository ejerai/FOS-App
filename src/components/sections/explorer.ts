import { html } from '../../lib/html';
import { qs } from '../../lib/dom';
import { fileIcon, folderIcon, icon, mark } from '../../ui/icons';
import type { FileKind } from '../../types';

interface Row { kind: FileKind | 'folder'; name: string; date: string; type: string; size: string; selected?: boolean }

const rows: Row[] = [
  { kind: 'folder', name: 'Archive', date: '11/28/2026 4:40 PM', type: 'File folder', size: '' },
  { kind: 'folder', name: 'FOS Project', date: '12/3/2026 10:02 AM', type: 'File folder', size: '' },
  { kind: 'pdf', name: 'report.pdf', date: '12/2/2026 9:14 AM', type: 'PDF File', size: '8,604 KB' },
  { kind: 'img', name: 'holiday-photo.jpg', date: '12/5/2026 2:32 PM', type: 'JPG File', size: '4,300 KB', selected: true },
  { kind: 'doc', name: 'proposal.docx', date: '12/1/2026 11:20 AM', type: 'Microsoft Word Document', size: '5,222 KB' },
  { kind: 'xls', name: 'budget.xlsx', date: '11/30/2026 3:48 PM', type: 'Microsoft Excel Worksheet', size: '3,277 KB' },
  { kind: 'vid', name: 'demo.mp4', date: '11/29/2026 8:05 PM', type: 'MP4 File', size: '217,088 KB' },
  { kind: 'img', name: 'design.png', date: '11/27/2026 1:11 PM', type: 'PNG File', size: '2,662 KB' },
];

const navItems: [string, string, boolean?][] = [
  ['home', 'Home'], ['gallery', 'Gallery'], ['folder', 'Documents', true], ['desktop', 'Desktop'],
  ['download', 'Downloads'], ['pictures', 'Pictures'], ['music', 'Music'], ['video', 'Videos'], ['laptop', 'This PC'],
];

const navIconTone: Record<string, string> = { home: '#0A84E0', gallery: '#2F6BE0', desktop: '#0A84E0', download: '#1E9E5A', pictures: '#2F6BE0', music: '#E5483B', video: '#8B5CF6', laptop: '#0A84E0' };

const rowView = (r: Row): string => html`
  <div class="xp-row ${r.selected && 'is-sel'}">
    <span class="c-name">${r.kind === 'folder' ? folderIcon('xp-fi') : fileIcon(r.kind, 'xp-fi')}${r.name}</span>
    <span class="c-date">${r.date}</span><span class="c-type">${r.type}</span>
    <span class="c-size">${r.selected ? '<span class="a">4,300 KB</span><span class="b">780 KB</span>' : r.size}</span>
    ${r.selected && html`
      <div class="xp-anchor">
        <div class="xp-radial">
          <div class="xp-disc"></div>${mark('xp-center')}
          <div class="xp-item xp-item--t is-hl">${icon('compress')}<em>Compress</em></div>
          <div class="xp-item xp-item--r">${icon('convert')}<em>Convert</em></div>
          <div class="xp-item xp-item--b">${icon('topdf')}<em>To PDF</em></div>
          <div class="xp-item xp-item--l">${icon('dots')}<em>More</em></div>
        </div>
        ${icon('cursor', 'xp-cursor')}
        <div class="xp-key">Alt + click</div>
      </div>`}
  </div>`;

const cmd = (name: string, label?: string): string => html`<span class="xp-cmd">${icon(name)}${label && `<span>${label}</span>`}</span>`;

/** Windows 11 File Explorer mockup (light mode) with a looping Alt + click demo. */
export const explorerView = (): string => html`
  <div class="xp-frame" id="xpFrame">
    <div class="xp" id="xp" aria-hidden="true">
      <div class="xp-wall"></div>
      <div class="xp-recycle"><svg viewBox="0 0 24 24"><path d="M6 7h12l-1 13H7zM4 7h16M9 7V4h6v3" fill="#cfe6fb" stroke="#fff" stroke-width="1.4" stroke-linejoin="round"/></svg><span>Recycle Bin</span></div>
      <div class="xp-win">
        <div class="xp-tabs">
          <div class="xp-tab">${folderIcon('xp-fi')}<span>Documents</span>${icon('x', 'xp-tab__x')}</div>
          <div class="xp-plus">${icon('plus')}</div>
          <div class="xp-caps"><i>${icon('minus')}</i><i>${icon('square')}</i><i class="is-close">${icon('x')}</i></div>
        </div>
        <div class="xp-addr">
          <div class="xp-nav-btns">${icon('back')}${icon('forward')}${icon('up')}${icon('refresh')}</div>
          <div class="xp-crumb">${folderIcon('xp-fi')}${icon('chev-r', 'xp-chev')}<span>Documents</span>${icon('chev-r', 'xp-chev')}</div>
          <div class="xp-search">${icon('search')}<span>Search Documents</span></div>
        </div>
        <div class="xp-cmdbar">
          <span class="xp-new">${icon('plus')}<span>New</span>${icon('chev', 'xp-chev')}</span><i class="xp-sep"></i>
          ${cmd('cut')}${cmd('copy')}${cmd('paste')}${cmd('rename')}${cmd('share')}${cmd('trash')}<i class="xp-sep"></i>
          ${cmd('sort', 'Sort')}${cmd('list', 'View')}${cmd('dots')}
        </div>
        <div class="xp-body">
          <aside class="xp-side">
            ${navItems.map(([ic, label, on]) => html`<div class="xp-nav-item ${on && 'is-on'}">${ic === 'folder' ? folderIcon('xp-fi') : `<svg class="ic" style="color:${navIconTone[ic]}"><use href="#i-${ic}"/></svg>`}<span>${label}</span></div>`)}
          </aside>
          <div class="xp-list">
            <div class="xp-head"><span>Name</span><span>Date modified</span><span>Type</span><span>Size</span></div>
            ${rows.map(rowView)}
          </div>
        </div>
        <div class="xp-status"><span>8 items</span><i class="xp-sep"></i><span>1 item selected&nbsp;&nbsp;4.20 MB</span></div>
      </div>
      <div class="xp-toast">
        <div class="xp-toast__hd">${mark('xp-toast__mk')}<span>FOS</span><em>now</em></div>
        <div class="xp-toast__bd">${fileIcon('img', 'xp-toast__ft')}<div><b>holiday-photo.jpg</b><span class="p">Compressing image...</span><span class="d">4.2 MB &rarr; 780 KB (&minus;81%)</span></div></div>
        <div class="xp-toast__bar"><i></i></div>
      </div>
      <div class="xp-taskbar">
        <span class="xp-t"><svg class="ic"><use href="#i-winblue"/></svg></span>
        <span class="xp-t xp-t--search">${icon('search')}<span>Search</span></span>
        <span class="xp-t is-active">${folderIcon('xp-fi')}</span>
        <span class="xp-t">${mark('xp-fi')}</span>
        <span class="xp-t xp-t--edge"></span>
        <div class="xp-tray">${icon('chev')}${icon('wifi')}${icon('volume')}${icon('battery')}<span class="xp-clock">10:20 AM<br>12/6/2026</span></div>
      </div>
    </div>
  </div>`;

/** Scale the 1024px mockup to follow its container width. */
export function initExplorer(): void {
  const frame = qs('#xpFrame');
  const fit = (): void => { frame.style.setProperty('--xp-scale', String(frame.clientWidth / 1024)); };
  new ResizeObserver(fit).observe(frame);
  fit();
}
