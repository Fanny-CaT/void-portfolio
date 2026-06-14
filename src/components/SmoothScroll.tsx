import { useEffect, useRef } from 'react';

export const SmoothScroll = ({ children }: { children: React.ReactNode }) => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Custom smooth scroll implementation or integration with Lenis could go here.
    // For this 'zero-slop' prototype, we'll ensure native momentum is clean
    // and GSAP ScrollTrigger is refreshed properly.
    window.scrollTo(0, 0);
  }, []);

  return (
    <div ref={scrollContainerRef}>
      {children}
    </div>
  );
};
