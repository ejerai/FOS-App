import type { FaqItem } from '../types';

/** EDIT jawaban sesuai kebijakan dan spesifikasi resmi FOS. */
export const faq: FaqItem[] = [
  { question: 'Apa itu FOS?',
    answer: 'FOS adalah aplikasi Windows untuk mengompres gambar, PDF, Word, Excel, dan video, mengonversi format gambar, serta mengubah gambar menjadi PDF. Semuanya bisa diakses lewat menu melingkar dengan Alt + klik.' },
  { question: 'Format apa saja yang didukung?',
    answer: 'Gambar (JPG, PNG, WebP), PDF, Word, Excel, dan video. Lihat tabel di bagian Format untuk aksi yang tersedia pada tiap jenis file.' },
  { question: 'Bagaimana cara memakai menu melingkar?',
    answer: 'Tahan tombol Alt lalu klik file. Menu melingkar muncul di posisi kursor dan kamu tinggal memilih aksinya: Kompres, Konversi, atau Ke PDF.' },
  { question: 'Apakah file saya aman?',
    answer: 'FOS berjalan sebagai aplikasi di komputermu. Rincian penanganan data akan dijelaskan di Kebijakan Privasi.' },
  { question: 'Versi Windows apa yang dibutuhkan?',
    answer: 'FOS dirancang untuk Windows 10 dan Windows 11. Persyaratan lengkap akan dicantumkan di halaman unduhan.' },
  { question: 'Berapa harga FOS?',
    answer: 'FOS saat ini dalam tahap beta. Informasi harga akan diumumkan sebelum rilis resmi.' },
];
