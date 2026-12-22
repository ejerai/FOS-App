import type { Feature } from '../types';
import { compressImageVisual, convertFormatVisual, documentsVisual, imageToPdfVisual, radialVisual, videoVisual } from '../components/features/visuals';

export const features: Feature[] = [
  { id: 'compress-image', title: 'Compress images', tone: 'amber', visual: compressImageVisual(),
    description: 'Shrink JPG, PNG, and WebP files with a quality level you control.' },
  { id: 'convert-format', title: 'Convert formats', tone: 'blue', visual: convertFormatVisual(),
    description: 'Switch images between JPG, PNG, and WebP. Every image can have its own target format.' },
  { id: 'image-to-pdf', title: 'Images to PDF', tone: 'violet', visual: imageToPdfVisual(),
    description: 'Combine several images into one PDF, or convert them one by one.' },
  { id: 'documents', title: 'PDF, Word & Excel', tone: 'green', visual: documentsVisual(),
    description: 'Compress heavy documents so they are easy to send by email or chat.' },
  { id: 'video', title: 'Compress video', tone: 'indigo', visual: videoVisual(),
    description: 'Pick the Light, Balanced, or Quality preset for videos that are too large.' },
  { id: 'radial', title: 'Radial menu', tone: 'sand', visual: radialVisual(),
    description: 'Alt + click any file. The menu appears right at your cursor, with no other app to open.' },
];
