import type { FileKind } from '../types';

/** Ikon bergaya garis (24x24). Kunci dipakai sebagai `#i-<kunci>`. */
const STROKE_ICONS: Record<string, string> = {
  chev: 'M6 9l6 6 6-6',
  'chev-r': 'M9 6l6 6-6 6',
  check: 'M5 12.5l4.5 4.5L19 7',
  x: 'M6 6l12 12M18 6L6 18',
  plus: 'M12 5v14M5 12h14',
  minus: 'M5 12h14',
  square: 'M6 6h12v12H6z',
  compress: 'M4 14h6v6M20 10h-6V4M14 10l7-7M3 21l7-7',
  convert: 'M3 12a9 9 0 0 1 15.5-6.2L21 8M21 3v5h-5M21 12a9 9 0 0 1-15.5 6.2L3 16M3 21v-5h5',
  topdf: 'M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M9 13h6M9 17h4',
  back: 'M19 12H5M12 19l-7-7 7-7',
  forward: 'M5 12h14M12 5l7 7-7 7',
  up: 'M12 19V5M5 12l7-7 7 7',
  refresh: 'M21 12a9 9 0 1 1-3-6.7L21 8M21 3v5h-5',
  search: 'M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM21 21l-4.3-4.3',
  home: 'M3 11l9-8 9 8M5 10v10h5v-6h4v6h5V10',
  pictures: 'M4 5h16v14H4zM4 16l5-5 4 4 3-3 4 4M9 9.5h.01',
  download: 'M12 4v12M6 11l6 6 6-6M5 20h14',
  desktop: 'M3 4h18v12H3zM8 20h8M12 16v4',
  music: 'M9 18V5l11-2v13M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0zM20 16a3 3 0 1 1-6 0 3 3 0 0 1 6 0z',
  video: 'M3 6h13v12H3zM16 10l5-3v10l-5-3',
  laptop: 'M4 5h16v11H4zM2 19h20',
  cut: 'M6 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM6 21a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM20 4L8.1 15.9M14.5 14.5L20 20M8.1 8.1L12 12',
  copy: 'M9 9h11v11H9zM5 15V4h11',
  paste: 'M9 3h6v4H9zM7 5H5v16h14V5h-2',
  rename: 'M4 20h4L19 9l-4-4L4 16z',
  share: 'M4 12v7h16v-7M12 3v12M8 7l4-4 4 4',
  trash: 'M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3',
  sort: 'M7 4v16M3 16l4 4 4-4M17 20V4M13 8l4-4 4 4',
  list: 'M4 6h16M4 12h16M4 18h16',
  wifi: 'M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0M12 19.5h.01',
  volume: 'M4 9v6h4l5 4V5L8 9zM16 9a4 4 0 0 1 0 6',
  battery: 'M3 8h16v8H3zM21 11v2',
  gallery: 'M4 4h16v16H4zM4 15l5-5 5 5 2-2 4 4',
  dots: 'M5 12h.01M12 12h.01M19 12h.01',
  'arrow-r': 'M5 12h14M13 6l6 6-6 6',
};

const FILE_SYMBOLS: Record<FileKind, string> = {
  pdf: '<path d="M-13 -17 H3 L13 -7 V17 H-13 Z" fill="#E5483B" stroke="#E5483B" stroke-width="3" stroke-linejoin="round"/><path d="M3 -17 V-7 H13 Z" fill="#FF9A90"/><path d="M-4 10 V0 H1 A3.2 3.2 0 0 1 1 6.4 H-4" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>',
  doc: '<path d="M-13 -17 H3 L13 -7 V17 H-13 Z" fill="#2F6BE0" stroke="#2F6BE0" stroke-width="3" stroke-linejoin="round"/><path d="M3 -17 V-7 H13 Z" fill="#8FB0F5"/><path d="M-7 0 L-3.5 10 L0 2.5 L3.5 10 L7 0" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>',
  xls: '<path d="M-13 -17 H3 L13 -7 V17 H-13 Z" fill="#1E9E5A" stroke="#1E9E5A" stroke-width="3" stroke-linejoin="round"/><path d="M3 -17 V-7 H13 Z" fill="#7FD6A8"/><path d="M-5 0 L5 10 M5 0 L-5 10" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/>',
  vid: '<path d="M-13 -17 H3 L13 -7 V17 H-13 Z" fill="#8B5CF6" stroke="#8B5CF6" stroke-width="3" stroke-linejoin="round"/><path d="M3 -17 V-7 H13 Z" fill="#C4B0FB"/><path d="M-3 0 L6 5 L-3 10 Z" fill="#fff" stroke="#fff" stroke-width="1" stroke-linejoin="round"/>',
  img: '<path d="M-13 -17 H3 L13 -7 V17 H-13 Z" fill="#F5A524" stroke="#F5A524" stroke-width="3" stroke-linejoin="round"/><path d="M3 -17 V-7 H13 Z" fill="#FFD58A"/><path d="M-8 11 L-3 4 L1 9 L4 6 L8 11 Z" fill="#fff"/><circle cx="4.5" cy=".8" r="2.2" fill="#fff"/>',
};

const FOLDER_BACK = 'M-26 -16 Q-26 -20 -22 -20 H-9 L-3 -13 H22 Q26 -13 26 -9 V16 Q26 20 22 20 H-22 Q-26 20 -26 16 Z';
const FOLDER_FRONT = 'M-26 -4 Q-26 -8 -22 -8 H22 Q26 -8 26 -4 V16 Q26 20 22 20 H-22 Q-26 20 -26 16 Z';

const markBody = (ring: string): string => `
  <circle r="31" fill="none" stroke="${ring}" stroke-width="2"/>
  <g transform="scale(.6)"><path d="${FOLDER_BACK}" fill="url(#fBack)"/><path d="${FOLDER_FRONT}" fill="url(#fFront)"/></g>
  <circle cx="0" cy="-31" r="6.5" fill="#E5483B"/><circle cx="29.5" cy="-9.6" r="6.5" fill="#2F6BE0"/>
  <circle cx="18.2" cy="25.1" r="6.5" fill="#1E9E5A"/><circle cx="-18.2" cy="25.1" r="6.5" fill="#8B5CF6"/>
  <circle cx="-29.5" cy="-9.6" r="6.5" fill="#F5A524"/>`;

/** Sprite SVG tersembunyi yang berisi gradien, logo, ikon tipe file, dan ikon UI. */
export function sprite(): string {
  const strokes = Object.entries(STROKE_ICONS)
    .map(([id, d]) => `<symbol id="i-${id}" viewBox="0 0 24 24"><path d="${d}"/></symbol>`)
    .join('');
  const files = (Object.keys(FILE_SYMBOLS) as FileKind[])
    .map((k) => `<symbol id="ft-${k}" viewBox="-16 -20 32 40">${FILE_SYMBOLS[k]}</symbol>`)
    .join('');
  return `<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs>
    <linearGradient id="fFront" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFDB63"/><stop offset="1" stop-color="#F4B800"/></linearGradient>
    <linearGradient id="fBack" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E8A900"/><stop offset="1" stop-color="#C98C00"/></linearGradient>
    <symbol id="mark" viewBox="-46 -46 92 92">${markBody('rgba(28,31,38,.3)')}</symbol>
    <symbol id="folder" viewBox="-28 -22 56 44"><path d="${FOLDER_BACK}" fill="url(#fBack)"/><path d="${FOLDER_FRONT}" fill="url(#fFront)"/></symbol>
    <symbol id="i-play" viewBox="0 0 24 24"><path d="M7 4.5l13 7.5-13 7.5z" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></symbol>
    <symbol id="i-pause" viewBox="0 0 24 24"><path d="M8 5v14M16 5v14" stroke-width="3.2"/></symbol>
    <symbol id="i-win" viewBox="0 0 24 24"><path d="M3 5.6l7.4-1v7.1H3zM11.6 4.4L21 3v8.7h-9.4zM3 12.4h7.4v7.1L3 18.4zM11.6 12.4H21V21l-9.4-1.3z" fill="currentColor" stroke="none"/></symbol>
    <symbol id="i-winblue" viewBox="0 0 24 24"><path d="M3 5.6l7.4-1v7.1H3zM11.6 4.4L21 3v8.7h-9.4zM3 12.4h7.4v7.1L3 18.4zM11.6 12.4H21V21l-9.4-1.3z" fill="#0A84E0" stroke="none"/></symbol>
    <symbol id="i-cursor" viewBox="0 0 24 24"><path d="M5 3l14 7.2-6.2 1.9L9.7 18.5z" fill="#1C1F26" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></symbol>
    ${strokes}${files}
  </defs></svg>`;
}

export const icon = (name: string, cls = ''): string => `<svg class="ic ${cls}" aria-hidden="true"><use href="#i-${name}"/></svg>`;
export const fileIcon = (kind: FileKind, cls = ''): string => `<svg class="ft ${cls}" aria-hidden="true"><use href="#ft-${kind}"/></svg>`;
export const mark = (cls = ''): string => `<svg class="mark ${cls}" aria-hidden="true"><use href="#mark"/></svg>`;
export const folderIcon = (cls = ''): string => `<svg class="folder-ic ${cls}" aria-hidden="true"><use href="#folder"/></svg>`;
