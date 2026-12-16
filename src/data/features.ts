import type { Feature } from '../types';
import { compressImageVisual, convertFormatVisual, documentsVisual, imageToPdfVisual, radialVisual, videoVisual } from '../components/features/visuals';

export const features: Feature[] = [
  { id: 'compress-image', title: 'Kompres gambar', tone: 'amber', visual: compressImageVisual(),
    description: 'Perkecil JPG, PNG, dan WebP dengan kualitas yang bisa kamu atur sendiri.' },
  { id: 'convert-format', title: 'Konversi format', tone: 'blue', visual: convertFormatVisual(),
    description: 'Ubah gambar antar JPG, PNG, dan WebP. Setiap gambar boleh punya format tujuan sendiri.' },
  { id: 'image-to-pdf', title: 'Gambar ke PDF', tone: 'violet', visual: imageToPdfVisual(),
    description: 'Gabungkan beberapa gambar menjadi satu PDF, atau ubah satu per satu.' },
  { id: 'documents', title: 'PDF, Word & Excel', tone: 'green', visual: documentsVisual(),
    description: 'Kompres dokumen yang berat agar mudah dikirim lewat email atau chat.' },
  { id: 'video', title: 'Kompres video', tone: 'indigo', visual: videoVisual(),
    description: 'Pilih preset Ringan, Seimbang, atau Kualitas untuk video yang terlalu besar.' },
  { id: 'radial', title: 'Menu melingkar', tone: 'sand', visual: radialVisual(),
    description: 'Alt + klik pada file apa pun. Menu muncul tepat di kursor, tanpa membuka aplikasi lain.' },
];
