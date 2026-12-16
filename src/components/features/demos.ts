import { qs, qsa } from '../../lib/dom';
import { countTo, formatSize, type Cancel } from '../../lib/motion';
import type { DemoId } from '../../types';

type Player = (root: HTMLElement) => Cancel[];

/** Hitung mundur setiap elemen [data-size] dari ukuran awal ke ukuran akhir (KB). */
const countSizes = (root: HTMLElement, delay = 280, step = 190, duration = 1300): Cancel[] =>
  qsa<HTMLElement>('[data-size]', root).map((el, i) =>
    countTo(Number(el.dataset.from), Number(el.dataset.to), (v) => { el.textContent = formatSize(v); }, { delay: delay + i * step, duration }),
  );

const players: Record<DemoId, Player> = {
  'compress-image': (root) => [
    ...countSizes(root),
    countTo(100, 80, (v) => { qs('[data-quality]', root).textContent = `${Math.round(v)}%`; }, { delay: 320, duration: 1000 }),
  ],
  'convert-format': () => [],
  'image-to-pdf': (root) => [
    countTo(0, 3, (v) => { qs('[data-pages]', root).textContent = `${Math.round(v)} halaman`; }, { delay: 700, duration: 700 }),
  ],
  documents: (root) => countSizes(root, 250, 220, 1400),
  video: (root) => countSizes(root, 500, 0, 2200),
  radial: () => [],
};

/** Mulai animasi demo sebuah kartu. Hasilnya: fungsi untuk menghentikan dan mengembalikan teks ke keadaan awal. */
export function startDemo(card: HTMLElement, id: DemoId): Cancel {
  const cancels = players[id](card);
  return () => {
    cancels.forEach((c) => c());
    qsa<HTMLElement>('[data-size]', card).forEach((el) => { el.textContent = el.dataset.rest ?? el.textContent; });
    qsa<HTMLElement>('[data-quality]', card).forEach((el) => { el.textContent = '100%'; });
    qsa<HTMLElement>('[data-pages]', card).forEach((el) => { el.textContent = '3 halaman'; });
  };
}
