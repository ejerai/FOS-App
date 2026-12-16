/** Ambil satu elemen; lempar error jelas jika tidak ada (lebih mudah dilacak saat development). */
export function qs<T extends Element = HTMLElement>(selector: string, root: ParentNode = document): T {
  const el = root.querySelector<T>(selector);
  if (!el) throw new Error(`Elemen tidak ditemukan: ${selector}`);
  return el;
}

export const qsa = <T extends Element = HTMLElement>(selector: string, root: ParentNode = document): T[] =>
  Array.from(root.querySelectorAll<T>(selector));

export const prefersReducedMotion = (): boolean => matchMedia('(prefers-reduced-motion: reduce)').matches;
export const canHover = (): boolean => matchMedia('(hover: hover)').matches;
export const wait = (ms: number): Promise<void> => new Promise((resolve) => setTimeout(resolve, ms));
