import Lenis from 'lenis';
import { pinProgress } from './scroll-math';

type FrameFn = (time: number) => void;
const subscribers = new Set<FrameFn>();
let lenis: Lenis | null = null;

export const prefersReduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Um único loop rAF para o site inteiro. Retorna a função de parada. */
export function startScroll() {
  if (!prefersReduced()) lenis = new Lenis({ lerp: 0.09, smoothWheel: true, wheelMultiplier: 0.9 });
  let raf = 0;
  const loop = (time: number) => {
    lenis?.raf(time);
    subscribers.forEach((fn) => fn(time));
    raf = requestAnimationFrame(loop);
  };
  raf = requestAnimationFrame(loop);
  return () => {
    cancelAnimationFrame(raf);
    lenis?.destroy();
    lenis = null;
  };
}

export function onFrame(fn: FrameFn) {
  subscribers.add(fn);
  return () => {
    subscribers.delete(fn);
  };
}

/** Roda render(p) para uma seção fixada, só quando está na tela e o progresso mudou. */
export function drive(section: HTMLElement, render: (p: number, rect: DOMRect, vh: number) => void) {
  let last = -1;
  let lastW = -1;
  return onFrame(() => {
    const { p, rect, vh } = pinProgress(section);
    if (rect.bottom < -50 || rect.top > vh + 50) return;
    const w = window.innerWidth;
    if (Math.abs(p - last) < 0.00005 && w === lastW) return;
    last = p;
    lastW = w;
    render(p, rect, vh);
  });
}

export function scrollToTop(immediate = true) {
  if (lenis) lenis.scrollTo(0, { immediate });
  else window.scrollTo({ top: 0 });
}

export function scrollToTarget(target: string | HTMLElement) {
  const el = typeof target === 'string' ? document.querySelector<HTMLElement>(target) : target;
  if (!el) return;
  if (lenis) lenis.scrollTo(el, { duration: 1.4, offset: -72 });
  else el.scrollIntoView();
}
