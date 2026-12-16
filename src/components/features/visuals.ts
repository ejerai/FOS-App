import { html } from '../../lib/html';
import { formatSize } from '../../lib/motion';
import { fileIcon, icon, mark } from '../../ui/icons';
import type { FileKind } from '../../types';

/** Satu baris "ukuran berkurang": dipakai kartu gambar dan dokumen. Angka dalam KB. */
interface SizeRow {
  name: string;
  from: number;
  to: number;
  tone: string;
  thumb?: string;
  kind?: FileKind;
}

const savedPct = (r: SizeRow): number => Math.round((1 - r.to / r.from) * 100);

const sizeRow = (r: SizeRow): string => html`
  <div class="mrow">
    ${r.kind ? fileIcon(r.kind, 'mrow__ft') : `<span class="thumb thumb--${r.thumb}"></span>`}
    <div class="mrow__main">
      <div class="mrow__nm">${r.name}</div>
      <div class="mrow__sub">
        <span class="was">${formatSize(r.from)}</span><i class="arrow">&rarr;</i>
        <b data-size data-from="${r.from}" data-to="${r.to}" data-rest="${formatSize(r.from)}">${formatSize(r.from)}</b>
      </div>
      <div class="meter meter--${r.tone}" style="--to:${100 - savedPct(r)}%"><i></i></div>
    </div>
    <span class="badge badge--green pop">&minus;${savedPct(r)}%</span>
    <span class="ok">${icon('check')}</span>
  </div>`;

export const compressImageVisual = (): string => html`
  <div class="mini" data-demo="compress-image">
    <div class="mini__hd"><b>Kompres gambar</b><small>2 file</small></div>
    ${sizeRow({ name: 'foto-liburan.jpg', from: 4300, to: 780, tone: 'amber', thumb: 'amber' })}
    ${sizeRow({ name: 'desain.png', from: 2662, to: 610, tone: 'blue', thumb: 'blue' })}
    <div class="slider">
      <div class="slider__lbl"><span>Kualitas</span><span data-quality>100%</span></div>
      <div class="slider__track"><i></i><b></b></div>
    </div>
  </div>`;

const convRow = (thumb: string, name: string, from: string, to: string): string => html`
  <div class="mrow mrow--conv">
    <span class="thumb thumb--${thumb}"></span>
    <div class="mrow__nm">${name}</div>
    <span class="select"><span class="select__val"><em class="from">${from}</em><em class="to">${to}</em></span>${icon('chev')}</span>
    <span class="ok">${icon('check')}</span>
  </div>`;

export const convertFormatVisual = (): string => html`
  <div class="mini" data-demo="convert-format">
    <div class="mini__hd"><b>Konversi format</b><small>per gambar</small></div>
    ${convRow('amber', 'foto-liburan.jpg', 'JPG', 'WebP')}
    ${convRow('blue', 'desain.png', 'PNG', 'JPG')}
    ${convRow('green', 'logo.webp', 'WebP', 'PNG')}
    <button class="mini__btn" type="button" tabindex="-1"><span class="b1">Konversi 3 gambar</span><span class="b2">${icon('check')} Selesai</span></button>
  </div>`;

export const imageToPdfVisual = (): string => html`
  <div class="mini" data-demo="image-to-pdf">
    <div class="mini__hd"><b>Gambar ke PDF</b><small class="swap"><span class="a">3 gambar</span><span class="b" data-pages>3 halaman</span></small></div>
    <div class="flow">
      <div class="flow__stack"><span class="shot shot--1"></span><span class="shot shot--2"></span><span class="shot shot--3"></span></div>
      ${icon('arrow-r', 'flow__arrow')}
      <div class="flow__pdf">${fileIcon('pdf')}</div>
    </div>
    <div class="switch"><span>Satukan jadi satu PDF</span><i></i></div>
  </div>`;

export const documentsVisual = (): string => html`
  <div class="mini" data-demo="documents">
    <div class="mini__hd"><b>Kompres dokumen</b><small>3 file</small></div>
    ${sizeRow({ name: 'laporan.pdf', from: 8604, to: 2150, tone: 'red', kind: 'pdf' })}
    ${sizeRow({ name: 'proposal.docx', from: 5222, to: 1300, tone: 'blue', kind: 'doc' })}
    ${sizeRow({ name: 'anggaran.xlsx', from: 3277, to: 900, tone: 'green', kind: 'xls' })}
  </div>`;

export const videoVisual = (): string => html`
  <div class="mini" data-demo="video">
    <div class="mini__hd"><b>Kompres video</b><small><b data-size data-from="217088" data-to="38400" data-rest="212 MB">212 MB</b></small></div>
    <div class="vthumb">
      <span class="vplay"><span class="i-play">${icon('play', 'fill')}</span><span class="i-done">${icon('check')}</span></span>
      <span class="vscrub"><i></i></span>
      <span class="vtime">02:14</span>
    </div>
    <div class="seg"><span class="seg__thumb"></span><span>Ringan</span><span>Seimbang</span><span>Kualitas</span></div>
  </div>`;

export const radialVisual = (): string => html`
  <div class="rd" data-demo="radial">
    <div class="rd__disc"></div>
    ${mark('rd__mark')}
    <span class="rd__item rd__item--t">${icon('compress')}</span>
    <span class="rd__item rd__item--r">${icon('convert')}</span>
    <span class="rd__item rd__item--b">${icon('topdf')}</span>
    <span class="rd__item rd__item--l">${icon('dots')}</span>
    <span class="rd__cursor">${icon('cursor', 'fill')}</span>
    <span class="rd__hint">Alt + klik</span>
  </div>`;
