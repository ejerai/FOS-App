import type { FormatTab } from '../types';

const yes = (text = 'Yes') => ({ text, yes: true });
const no = { text: '\u2014' };

export const formats: FormatTab[] = [
  { id: 'img', label: 'Images', icon: 'img', columns: ['Format', 'Compress', 'Convert', 'To PDF'],
    rows: [
      [{ text: 'JPG' }, yes(), yes('PNG, WebP'), yes()],
      [{ text: 'PNG' }, yes(), yes('JPG, WebP'), yes()],
      [{ text: 'WebP' }, yes(), yes('JPG, PNG'), yes()],
    ] },
  { id: 'pdf', label: 'PDF', icon: 'pdf', columns: ['Format', 'Compress', 'Notes'],
    rows: [
      [{ text: 'PDF' }, yes(), { text: 'Reduce PDF size so it is easy to send.' }],
      [{ text: 'Images \u2192 PDF' }, no, { text: 'Create a PDF from one or many images (see the Images tab).' }],
    ] },
  { id: 'doc', label: 'Word', icon: 'doc', columns: ['Format', 'Compress', 'Notes'],
    rows: [[{ text: 'Word (DOCX)' }, yes(), { text: 'Shrink documents full of images.' }]] },
  { id: 'xls', label: 'Excel', icon: 'xls', columns: ['Format', 'Compress', 'Notes'],
    rows: [[{ text: 'Excel (XLSX)' }, yes(), { text: 'Shrink heavy spreadsheets.' }]] },
  { id: 'vid', label: 'Video', icon: 'vid', columns: ['Type', 'Compress', 'Presets'],
    rows: [[{ text: 'Video' }, yes(), { text: 'Light, Balanced, Quality' }]] },
];
