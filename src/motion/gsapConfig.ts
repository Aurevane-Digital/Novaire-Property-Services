import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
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
  fast: 0.45,
  medium: 0.75,
  slow: 1.05,
  curtain: 1.15,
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
    stagger = 0.042,
    duration = 0.72,
    delay = 0,
    yPercent = 115,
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
      clearProps: 'willChange',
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
    start = 'top 84%',
    direction = 'up',
    duration = 1.05,
    delay = 0,
    innerScale = 1.1,
  }: ClipRevealOptions = {}
) {
  if (!frame) return null;

  const media = frame.querySelector<HTMLElement>('img, video, .clip-media');

  if (prefersReducedMotion()) {
    gsap.set(frame, { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 });
    if (media) gsap.set(media, { scale: 1 });
    return null;
  }

  const fromClipMap: Record<NonNullable<ClipRevealOptions['direction']>, string> = {
    up: 'inset(100% 0% 0% 0%)',
    left: 'inset(0% 100% 0% 0%)',
    right: 'inset(0% 0% 0% 100%)',
    center: 'inset(12% 12% 12% 12%)',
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
    { clipPath: fromClipMap[direction], opacity: 0.85 },
    {
      clipPath: 'inset(0% 0% 0% 0%)',
      opacity: 1,
      duration,
      ease: MOTION_EASE.curtain,
      clearProps: 'clipPath',
    },
    0
  );

  if (media) {
    tl.fromTo(
      media,
      { scale: innerScale },
      {
        scale: 1,
        duration: duration + 0.25,
        ease: MOTION_EASE.editorial,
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
    start = 'top 85%',
    stagger = 0.1,
    duration = 0.72,
    y = 28,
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
