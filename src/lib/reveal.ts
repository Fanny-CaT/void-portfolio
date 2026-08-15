import Lenis from 'lenis';
import SplitType from 'split-type';
import { gsap, ScrollTrigger } from './gsap';

/* ============================================================
   Void Graphite — motion primitives
   Sharp attack (ease-mech) / smooth landing (ease-land).
   Every non-pinned reveal composes only these three helpers,
   so the whole page reads as one system.
   ============================================================ */

export const EASE_MECH = 'cubic-bezier(0.85, 0, 0.15, 1)';
export const EASE_LAND = 'cubic-bezier(0.16, 1, 0.3, 1)';

const START = 'top 85%';

/* ---- Smooth scroll: one loop drives Lenis + ScrollTrigger ---- */
export function initSmoothScroll() {
  const lenis = new Lenis({ lerp: 0.1 });

  const onScroll = () => ScrollTrigger.update();
  lenis.on('scroll', onScroll);

  const tick = (time: number) => lenis.raf(time * 1000);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);

  return {
    lenis,
    destroy() {
      gsap.ticker.remove(tick);
      lenis.off('scroll', onScroll);
      lenis.destroy();
    },
  };
}

/* ---- revealLines: headline rises per-word from behind a hard
   line-mask, with a 3° shear that settles to 0. Fires once. ---- */
export function revealLines(el: HTMLElement, opts: { stagger?: number } = {}): SplitType {
  const split = new SplitType(el, { types: 'lines,words' });

  // Mask at the line so words are clipped as they rise.
  split.lines?.forEach((line) => {
    (line as HTMLElement).style.overflow = 'hidden';
  });

  gsap.set(split.words, { yPercent: 115, skewY: 3 });
  gsap.to(split.words, {
    yPercent: 0,
    skewY: 0,
    duration: 0.9,
    ease: EASE_LAND,
    stagger: opts.stagger ?? 0.06,
    scrollTrigger: { trigger: el, start: START, once: true },
  });

  return split;
}

type Edge = 'left' | 'right' | 'top' | 'bottom';
const HIDDEN: Record<Edge, string> = {
  left:   'inset(0 100% 0 0)',
  right:  'inset(0 0 0 100%)',
  top:    'inset(0 0 100% 0)',
  bottom: 'inset(100% 0 0 0)',
};

/* ---- revealClip: image/panel unmasks edge-to-edge. Fires once. ---- */
export function revealClip(el: HTMLElement, edge: Edge = 'left') {
  gsap.set(el, { clipPath: HIDDEN[edge] });
  gsap.to(el, {
    clipPath: 'inset(0 0 0 0)',
    duration: 0.85,
    ease: EASE_MECH,
    scrollTrigger: { trigger: el, start: START, once: true },
  });
}

/* ---- drawRule: structural line draws in from the left. Fires once. ---- */
export function drawRule(el: HTMLElement) {
  gsap.set(el, { scaleX: 0, transformOrigin: 'left center' });
  gsap.to(el, {
    scaleX: 1,
    duration: 0.7,
    ease: EASE_MECH,
    scrollTrigger: { trigger: el, start: START, once: true },
  });
}

/* ---- reducedReveal: no-motion fallback — everything simply visible ---- */
export function reducedReveal(el: HTMLElement) {
  gsap.set(el, { clearProps: 'all', opacity: 1, y: 0, clipPath: 'none', scaleX: 1 });
}
