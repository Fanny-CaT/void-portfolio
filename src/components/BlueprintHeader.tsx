import { useEffect, useRef } from 'react';
import { gsap } from '../lib/gsap';

interface Props {
  text: string;
}

export const BlueprintHeader = ({ text }: Props) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<SVGTextElement>(null);

  useEffect(() => {
    const el = textRef.current;
    if (!el) return;

    // Get the length of the text path
    const length = el.getComputedTextLength();
    
    gsap.fromTo(el, 
      { strokeDasharray: length, strokeDashoffset: length, opacity: 0 },
      {
        strokeDashoffset: 0,
        opacity: 1,
        duration: 2,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 80%',
          toggleActions: 'play none none reverse'
        }
      }
    );
  }, [text]);

  return (
    <div ref={containerRef} style={{ margin: 'var(--space-xl) 0' }}>
      <svg width="100%" height="120" viewBox="0 0 1000 120" preserveAspectRatio="xMinYMid meet">
        <text
          ref={textRef}
          x="0"
          y="100"
          fill="none"
          stroke="var(--ink-accent)"
          strokeWidth="0.5"
          style={{ 
            fontFamily: 'var(--font-display)', 
            fontSize: '80px',
            letterSpacing: '0.05em'
          }}
        >
          {text}
        </text>
      </svg>
      <div style={{ 
        width: '100%', 
        height: '0.5px', 
        backgroundColor: 'var(--rule-color)',
        marginTop: '-20px'
      }} />
    </div>
  );
};
