import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
  gsap.config({ force3D: true });
  ScrollTrigger.config({
    ignoreMobileResize: true,
    limitCallbacks: true,
  });
}

export const MOTION_EASE = {
  editorial: 'power3.out',
  expo: 'expo.out',
  smooth: 'power2.inOut',
  curtain: 'power4.out',
} as const;

export const MOTION_DURATION = {
  fast: 0.42,
  medium: 0.72,
  slow: 0.95,
  curtain: 1.05,
} as const;

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

interface SplitRevealOptions {
  trigger?: gsap.DOMTarget;
  start?: string;
  stagger?: number;
  duration?: number;
  delay?: number;
  yPercent?: number;
}

export function animateSplitWords(
  scope: HTMLElement | null,
  {
    trigger,
    start = 'top 86%',
    stagger = 0.038,
    duration = 0.68,
    delay = 0,
    yPercent = 110,
  }: SplitRevealOptions = {}
) {
  if (!scope) return null;
  const words = scope.querySelectorAll<HTMLElement>('.split-word');
  if (words.length === 0) return null;

  if (prefersReducedMotion()) {
    gsap.set(words, { yPercent: 0, opacity: 1, clearProps: 'transform' });
    return null;
  }

  return gsap.fromTo(
    words,
    { yPercent, opacity: 0 },
    {
      yPercent: 0,
      opacity: 1,
      duration,
      delay,
      stagger,
      ease: MOTION_EASE.editorial,
      force3D: true,
      clearProps: 'transform,opacity,willChange',
      scrollTrigger: trigger
        ? {
            trigger,
            start,
            once: true,
          }
        : undefined,
    }
  );
}

interface ClipRevealOptions {
  trigger?: gsap.DOMTarget;
  start?: string;
  direction?: 'up' | 'left' | 'right' | 'center';
  duration?: number;
  delay?: number;
  innerScale?: number;
}

export function animateClipReveal(
  frame: HTMLElement | null,
  {
    trigger,
    start = 'top 85%',
    direction = 'up',
    duration = 0.95,
    delay = 0,
    innerScale = 1.1,
  }: ClipRevealOptions = {}
) {
  if (!frame) return null;

  const media = frame.querySelector<HTMLElement>('img, video, .clip-media');

  if (prefersReducedMotion()) {
    gsap.set(frame, { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1, clearProps: 'clipPath,opacity' });
    if (media) gsap.set(media, { scale: 1, clearProps: 'transform' });
    return null;
  }

  const fromClipMap: Record<NonNullable<ClipRevealOptions['direction']>, string> = {
    up: 'inset(100% 0% 0% 0%)',
    left: 'inset(0% 100% 0% 0%)',
    right: 'inset(0% 0% 0% 100%)',
    center: 'inset(10% 10% 10% 10%)',
  };

  const tl = gsap.timeline({
    delay,
    scrollTrigger: trigger
      ? {
          trigger,
          start,
          once: true,
        }
      : undefined,
  });

  tl.fromTo(
    frame,
    { clipPath: fromClipMap[direction], opacity: 0.9 },
    {
      clipPath: 'inset(0% 0% 0% 0%)',
      opacity: 1,
      duration,
      ease: MOTION_EASE.curtain,
      force3D: true,
      clearProps: 'clipPath,opacity,willChange',
    },
    0
  );

  if (media && innerScale !== 1) {
    tl.fromTo(
      media,
      { scale: innerScale },
      {
        scale: 1,
        duration: duration + 0.2,
        ease: MOTION_EASE.editorial,
        force3D: true,
        clearProps: 'transform',
      },
      0
    );
  }

  return tl;
}

interface StaggerGroupOptions {
  trigger: gsap.DOMTarget;
  start?: string;
  stagger?: number;
  duration?: number;
  y?: number;
  x?: number;
  delay?: number;
}

export function animateStaggerGroup(
  targets: gsap.TweenTarget,
  {
    trigger,
    start = 'top 86%',
    stagger = 0.09,
    duration = 0.68,
    y = 26,
    x = 0,
    delay = 0,
  }: StaggerGroupOptions
) {
  if (prefersReducedMotion()) {
    gsap.set(targets, { x: 0, y: 0, opacity: 1 });
    return null;
  }

  return gsap.fromTo(
    targets,
    { y, x, opacity: 0 },
    {
      y: 0,
      x: 0,
      opacity: 1,
      duration,
      delay,
      stagger,
      ease: MOTION_EASE.editorial,
      force3D: true,
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger,
        start,
        once: true,
      },
    }
  );
}

export { gsap, ScrollTrigger };
