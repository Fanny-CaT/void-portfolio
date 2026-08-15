import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export const FlyingCursor = () => {
  const cursorRef = useRef<HTMLDivElement>(null);
  const arrowRef = useRef<SVGSVGElement>(null);
  
  useEffect(() => {
    const cursor = cursorRef.current;
    const arrow = arrowRef.current;
    if (!cursor || !arrow) return;

    let mX = 0, mY = 0;
    let pX = 0, pY = 0;
    let angle = 0;
    let isHidden = false;

    const onMouseMove = (e: MouseEvent) => {
      mX = e.clientX;
      mY = e.clientY;
    };

    const handleHoverStart = () => {
      isHidden = true;
      gsap.to(cursor, { opacity: 0, scale: 0, duration: 0.3, ease: 'power2.out' });
    };

    const handleHoverEnd = () => {
      isHidden = false;
      gsap.to(cursor, { opacity: 1, scale: 1, duration: 0.3, ease: 'power2.out' });
    };

    const update = () => {
      if (isHidden) {
        requestAnimationFrame(update);
        return;
      }

      const dx = mX - pX;
      const dy = mY - pY;
      
      if (Math.abs(dx) > 0.1 || Math.abs(dy) > 0.1) {
        const targetAngle = Math.atan2(dy, dx) * (180 / Math.PI);
        angle += (targetAngle - angle) * 0.15;
      }

      pX += (mX - pX) * 0.1;
      pY += (mY - pY) * 0.1;

      gsap.set(cursor, { x: pX, y: pY });
      gsap.set(arrow, { rotation: angle + 90 });

      requestAnimationFrame(update);
    };

    window.addEventListener('mousemove', onMouseMove);
    
    // Attach listeners to interactive elements
    const interactive = document.querySelectorAll('a, button, [role="button"], input, textarea');
    interactive.forEach(el => {
      el.addEventListener('mouseenter', handleHoverStart);
      el.addEventListener('mouseleave', handleHoverEnd);
    });

    const animId = requestAnimationFrame(update);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      interactive.forEach(el => {
        el.removeEventListener('mouseenter', handleHoverStart);
        el.removeEventListener('mouseleave', handleHoverEnd);
      });
      cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <div 
      ref={cursorRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '30px',
        height: '30px',
        pointerEvents: 'none',
        zIndex: 10000,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        transform: 'translate(-50%, -50%)'
      }}
    >
      <svg 
        ref={arrowRef}
        width="20" 
        height="20" 
        viewBox="0 0 24 24" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
      >
        <path 
          d="M12 2L4.5 20.29L5.21 21L12 18L18.79 21L19.5 20.29L12 2Z" 
          fill="var(--accent)"
          stroke="var(--surface)"
          strokeWidth="1"
        />
      </svg>
    </div>
  );
};
