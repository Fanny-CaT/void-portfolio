import { useEffect, useRef } from 'react';
import { gsap } from '../lib/gsap';

interface Props {
  children: React.ReactNode;
  power?: number;
}

export const KineticText = ({ children, power = 0.15 }: Props) => {
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = textRef.current;
    if (!el) return;

    const xTo = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'power3.out' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'power3.out' });

    const handleMouseMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const dist = Math.hypot(dx, dy);

      if (dist < 200) {
        const factor = (200 - dist) / 200;
        xTo(-dx * power * factor);
        yTo(-dy * power * factor);
      } else {
        xTo(0);
        yTo(0);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [power]);

  return (
    <div ref={textRef} style={{ display: 'inline-block', willChange: 'transform' }}>
      {children}
    </div>
  );
};
