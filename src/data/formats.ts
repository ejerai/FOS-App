import type { FormatTab } from '../types';

const yes = (text = 'Ya') => ({ text, yes: true });
const no = { text: '\u2014' };

export const formats: FormatTab[] = [
  { id: 'img', label: 'Gambar', icon: 'img', columns: ['Format', 'Kompres', 'Konversi', 'Ke PDF'],
    rows: [
      [{ text: 'JPG' }, yes(), yes('PNG, WebP'), yes()],
      [{ text: 'PNG' }, yes(), yes('JPG, WebP'), yes()],
      [{ text: 'WebP' }, yes(), yes('JPG, PNG'), yes()],
    ] },
  { id: 'pdf', label: 'PDF', icon: 'pdf', columns: ['Format', 'Kompres', 'Catatan'],
    rows: [
      [{ text: 'PDF' }, yes(), { text: 'Perkecil ukuran PDF agar mudah dikirim.' }],
      [{ text: 'Gambar \u2192 PDF' }, no, { text: 'Buat PDF dari satu atau banyak gambar (lihat tab Gambar).' }],
    ] },
  { id: 'doc', label: 'Word', icon: 'doc', columns: ['Format', 'Kompres', 'Catatan'],
    rows: [[{ text: 'Word (DOCX)' }, yes(), { text: 'Perkecil dokumen yang penuh gambar.' }]] },
  { id: 'xls', label: 'Excel', icon: 'xls', columns: ['Format', 'Kompres', 'Catatan'],
    rows: [[{ text: 'Excel (XLSX)' }, yes(), { text: 'Perkecil spreadsheet yang berat.' }]] },
  { id: 'vid', label: 'Video', icon: 'vid', columns: ['Jenis', 'Kompres', 'Preset'],
    rows: [[{ text: 'Video' }, yes(), { text: 'Ringan, Seimbang, Kualitas' }]] },
];
