import { ReactNode, useEffect, useRef } from 'react';
import { gsap, MOTION_EASE, prefersReducedMotion } from '../motion/gsapConfig';

interface MagneticButtonProps {
  children: ReactNode;
  strength?: number;
  className?: string;
}

/**
 * Applies a restrained architectural magnetic pull on desktop fine-pointer devices.
 * Disabled automatically on touch screens and when prefers-reduced-motion is active.
 */
export function MagneticWrap({
  children,
  strength = 6,
  className = 'inline-block',
}: MagneticButtonProps) {
  const wrapRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el || prefersReducedMotion()) return;
    if (
      typeof window === 'undefined' ||
      !window.matchMedia('(pointer: fine) and (hover: hover)').matches
    ) {
      return;
    }

    const xTo = gsap.quickTo(el, 'x', { duration: 0.45, ease: MOTION_EASE.editorial });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.45, ease: MOTION_EASE.editorial });

    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const relX = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
      const relY = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
      xTo(Math.max(-1, Math.min(1, relX)) * strength);
      yTo(Math.max(-1, Math.min(1, relY)) * strength);
    };

    const onLeave = () => {
      xTo(0);
      yTo(0);
    };

    el.addEventListener('mousemove', onMove);
    el.addEventListener('mouseleave', onLeave);

    return () => {
      el.removeEventListener('mousemove', onMove);
      el.removeEventListener('mouseleave', onLeave);
      gsap.set(el, { clearProps: 'transform' });
    };
  }, [strength]);

  return (
    <div ref={wrapRef} className={className}>
      {children}
    </div>
  );
}
