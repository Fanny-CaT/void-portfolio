import { useLayoutEffect, useRef } from 'react';
import { gsap } from '../lib/gsap';
import { site } from '../content';

const WORD = site.wordmark.split('');

/* Mixed choreography, derived from the wordmark so any name works:
   - even-index letters are SLIDERS — they race in from alternating
     sides with an elastic jiggle, dragging a three-bar wind trail
     whose bars are each animated individually.
   - odd-index letters are DROPPERS — they fall from above, land on
     the slider before them (which squashes under the impact), then
     hop sideways into their own slot and settle with a bounce. */
const SLIDERS: Record<number, 1 | -1> = {};
const DROPPERS: Record<number, number> = {};
WORD.forEach((_, i) => {
  if (i % 2 === 0) SLIDERS[i] = (i / 2) % 2 === 0 ? -1 : 1; // -1 = enters from left
  else DROPPERS[i] = i - 1;                                  // perch on the previous slider
});

export function Intro({ onDone }: { onDone: () => void }) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const wordRef = useRef<HTMLDivElement>(null);
  const fired = useRef(false);

  useLayoutEffect(() => {
    const overlay = overlayRef.current;
    const word = wordRef.current;
    if (!overlay || !word) return;

    const finish = () => {
      if (fired.current) return;
      fired.current = true;
      onDone();
    };

    let cancelled = false;
    const ctx = gsap.context(() => {
      const letters = gsap.utils.toArray<HTMLElement>('.intro-letter', word);
      // Hide everything before first paint; choreography starts once fonts settle
      gsap.set(letters, { opacity: 0 });

      const exit = () => {
        gsap.timeline({ delay: 0.45, onComplete: finish })
          .to(overlay, { yPercent: -100, duration: 0.95, ease: 'power4.inOut' });
      };

      const setup = () => {
        if (cancelled) return;

        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
          gsap.to(letters, { opacity: 1, duration: 0.4 });
          gsap.to(overlay, { autoAlpha: 0, duration: 0.4, delay: 0.9, onComplete: finish });
          return;
        }

        // Final in-flow positions — all offsets are computed from these
        const rects = letters.map((l) => l.getBoundingClientRect());
        const cx = (r: DOMRect) => r.left + r.width / 2;

        const tl = gsap.timeline({ onComplete: exit });

        /* ---- sliders: elastic race-in with skew jiggle ---- */
        const sliderIdx = Object.keys(SLIDERS).map(Number);
        sliderIdx.forEach((i, n) => {
          const dir = SLIDERS[i];
          const el = letters[i];
          const at = n * 0.12;
          const fromX = dir * Math.min(window.innerWidth * 0.6, 720);

          tl.fromTo(el,
            { x: fromX, opacity: 0 },
            { x: 0, opacity: 1, duration: 1.05, ease: 'elastic.out(1, 0.5)' },
            at,
          );
          // Jiggle: shear follows the elastic settle
          tl.fromTo(el,
            { skewX: dir * -14 },
            { skewX: 0, duration: 0.9, ease: 'elastic.out(1.2, 0.35)' },
            at + 0.12,
          );

          // Wind bars — each raced individually
          const bars = el.querySelectorAll<HTMLElement>('.intro-wind i');
          bars.forEach((bar, k) => {
            tl.to(bar, { scaleX: 1, opacity: 0.85, duration: 0.16, ease: 'power2.out' }, at + k * 0.055);
            tl.to(bar, { scaleX: 0, opacity: 0, duration: 0.34, ease: 'power3.in' }, at + 0.22 + k * 0.07);
          });
        });

        /* ---- droppers: fall, bounce off the neighbor, hop home ---- */
        const dropperIdx = Object.keys(DROPPERS).map(Number);
        dropperIdx.forEach((i, n) => {
          const el = letters[i];
          const perch = DROPPERS[i];
          const at = 0.85 + n * 0.34;

          const dx = cx(rects[perch]) - cx(rects[i]);       // start above the perch letter
          const perchY = -rects[perch].height * 0.82;        // resting on its head
          const fromY = -(rects[i].top + rects[i].height + 80);

          tl.set(el, { x: dx, y: fromY, opacity: 1 }, at);

          // Fall onto the perch
          tl.to(el, { y: perchY, duration: 0.5, ease: 'power2.in' }, at);

          const impact = at + 0.5;
          // Dropper squashes on impact…
          tl.to(el, {
            scaleY: 0.72, scaleX: 1.18, duration: 0.08, ease: 'power2.in',
            transformOrigin: 'center bottom',
          }, impact);
          // …and the letter it landed on squashes under the weight
          tl.to(letters[perch], {
            scaleY: 0.86, scaleX: 1.08, duration: 0.1, yoyo: true, repeat: 1,
            ease: 'power2.out', transformOrigin: 'center bottom',
          }, impact);

          // Rebound + hop sideways into its own slot
          tl.to(el, { scaleY: 1.06, scaleX: 0.96, duration: 0.14, ease: 'power2.out' }, impact + 0.08);
          tl.to(el, { x: 0, duration: 0.5, ease: 'power1.inOut' }, impact + 0.14);
          tl.to(el, { y: perchY - rects[i].height * 0.5, duration: 0.22, ease: 'power2.out' }, impact + 0.14);
          tl.to(el, { y: 0, duration: 0.34, ease: 'bounce.out' }, impact + 0.36);
          tl.to(el, { scaleX: 1, scaleY: 1, duration: 0.4, ease: 'elastic.out(1, 0.4)' }, impact + 0.4);
        });
      };

      // Wait for Unbounded so measurements match what's rendered
      document.fonts.ready.then(setup).catch(setup);
    }, overlay);

    return () => {
      cancelled = true;
      ctx.revert();
    };
  }, [onDone]);

  return (
    <div className="intro" ref={overlayRef}>
      <div className="intro-word" ref={wordRef} aria-label="VOID_MC">
        {WORD.map((ch, i) => (
          <span className="intro-letter" key={i} aria-hidden="true">
            {ch}
            {i in SLIDERS && (
              <span className={`intro-wind ${SLIDERS[i] < 0 ? 'trail-left' : 'trail-right'}`}>
                <i /><i /><i />
              </span>
            )}
          </span>
        ))}
      </div>
    </div>
  );
}

export default Intro;
