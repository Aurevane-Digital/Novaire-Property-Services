import { useEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from '../motion/gsapConfig';

export function ScrollProgressBar() {
  const barRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const bar = barRef.current;
    if (!bar || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        bar,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: document.documentElement,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.15,
          },
        }
      );
    });

    return () => ctx.revert();
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 inset-x-0 h-[2px] z-50 pointer-events-none bg-transparent"
    >
      <div
        ref={barRef}
        className="w-full h-full bg-accent origin-left [transform:scaleX(0)] will-change-transform"
      />
    </div>
  );
}
