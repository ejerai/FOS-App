import type { FileKind, Persona, Step } from '../types';

export const marqueeItems: { kind: FileKind; label: string }[] = [
  { kind: 'img', label: 'JPG' }, { kind: 'img', label: 'PNG' }, { kind: 'img', label: 'WebP' },
  { kind: 'pdf', label: 'PDF' }, { kind: 'doc', label: 'Word' }, { kind: 'xls', label: 'Excel' },
  { kind: 'vid', label: 'Video' }, { kind: 'img', label: 'Gambar ke PDF' },
];

export const steps: Step[] = [
  { title: 'Alt + klik file', description: 'Tahan Alt lalu klik file gambar, PDF, Word, Excel, atau video di mana saja.' },
  { title: 'Pilih dari menu', description: 'Menu melingkar muncul di kursor. Pilih Kompres, Konversi, atau Ke PDF.' },
  { title: 'Selesai', description: 'Hasilnya tersimpan dan siap dikirim. Tidak perlu membuka aplikasi lain.' },
];

export const personas: Persona[] = [
  { title: 'Mahasiswa', emoji: '\uD83C\uDF93', tint: '#FFF4CC', description: 'Kirim tugas, laporan, dan presentasi tanpa kena batas ukuran lampiran.' },
  { title: 'Kreator & freelancer', emoji: '\uD83C\uDFA8', tint: '#E8DEFF', description: 'Ringankan foto, desain, dan video sebelum dikirim ke klien atau diunggah.' },
  { title: 'Tim kantor', emoji: '\uD83D\uDCBC', tint: '#D5F3E0', description: 'Rapikan kiriman PDF, Word, dan Excel yang beratnya mengganggu email.' },
];
