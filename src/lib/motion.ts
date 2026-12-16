export type Cancel = () => void;

export const easeOutCubic = (t: number): number => 1 - Math.pow(1 - t, 3);

interface CountOptions {
  delay?: number;
  duration?: number;
}

/** Animasikan angka dari `from` ke `to`; `render` menerima nilai berjalan. Mengembalikan fungsi pembatal. */
export function countTo(from: number, to: number, render: (value: number) => void, { delay = 0, duration = 1000 }: CountOptions = {}): Cancel {
  let raf = 0;
  let timer = 0;
  render(from);
  timer = window.setTimeout(() => {
    const start = performance.now();
    const tick = (now: number): void => {
      const t = Math.min(1, (now - start) / duration);
      render(from + (to - from) * easeOutCubic(t));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
  }, delay);
  return () => {
    clearTimeout(timer);
    cancelAnimationFrame(raf);
  };
}

/** Format ukuran file dari KB ke teks Indonesia, mis. 4300 -> "4,2 MB", 780 -> "780 KB". */
export function formatSize(kb: number): string {
  if (kb >= 1024) {
    const mb = kb / 1024;
    return mb >= 100 ? `${Math.round(mb)} MB` : `${mb.toFixed(1).replace('.', ',')} MB`;
  }
  return `${Math.round(kb)} KB`;
}
