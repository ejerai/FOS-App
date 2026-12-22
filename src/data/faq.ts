import type { FaqItem } from '../types';

/** EDIT the answers to match FOS's official policies and specifications. */
export const faq: FaqItem[] = [
  { question: 'What is FOS?',
    answer: 'FOS is a Windows app that compresses images, PDF, Word, Excel, and video files, converts image formats, and turns images into PDFs. Everything is available from a radial menu with Alt + click.' },
  { question: 'Which formats are supported?',
    answer: 'Images (JPG, PNG, WebP), PDF, Word, Excel, and video. See the Formats table for the actions available for each file type.' },
  { question: 'How do I use the radial menu?',
    answer: 'Hold Alt and click a file. The radial menu appears at your cursor and you simply pick an action: Compress, Convert, or To PDF.' },
  { question: 'Are my files safe?',
    answer: 'FOS runs as an app on your computer. Details about how data is handled are explained in the Privacy Policy.' },
  { question: 'Which version of Windows do I need?',
    answer: 'FOS is designed for Windows 10 and Windows 11. Full requirements will be listed on the download page.' },
  { question: 'How much does FOS cost?',
    answer: 'FOS is currently in beta. Pricing will be announced before the official release.' },
];
