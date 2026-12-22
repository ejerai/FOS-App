import type { FileKind, Persona, Step } from '../types';

export const marqueeItems: { kind: FileKind; label: string }[] = [
  { kind: 'img', label: 'JPG' }, { kind: 'img', label: 'PNG' }, { kind: 'img', label: 'WebP' },
  { kind: 'pdf', label: 'PDF' }, { kind: 'doc', label: 'Word' }, { kind: 'xls', label: 'Excel' },
  { kind: 'vid', label: 'Video' }, { kind: 'img', label: 'Images to PDF' },
];

export const steps: Step[] = [
  { title: 'Alt + click a file', description: 'Hold Alt and click an image, PDF, Word, Excel, or video file anywhere.' },
  { title: 'Pick from the menu', description: 'The radial menu appears at your cursor. Choose Compress, Convert, or To PDF.' },
  { title: 'Done', description: 'The result is saved and ready to send. No need to open another app.' },
];

export const personas: Persona[] = [
  { title: 'Students', emoji: '\uD83C\uDF93', tint: '#FFF4CC', description: 'Send assignments, reports, and slides without hitting attachment size limits.' },
  { title: 'Creators & freelancers', emoji: '\uD83C\uDFA8', tint: '#E8DEFF', description: 'Lighten photos, designs, and videos before sending them to clients or uploading.' },
  { title: 'Office teams', emoji: '\uD83D\uDCBC', tint: '#D5F3E0', description: 'Tidy up PDF, Word, and Excel files that are too heavy for email.' },
];
