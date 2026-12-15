import { KeyboardEvent, PointerEvent, useCallback, useLayoutEffect, useRef, useState } from 'react';
import { BeforeAfterWorkItem } from '../data/novaireData';
import {
  animateClipReveal,
  gsap,
  MOTION_EASE,
  prefersReducedMotion,
} from '../motion/gsapConfig';
import { ResilientImage } from './ResilientImage';

interface BeforeAfterSliderProps {
  item: BeforeAfterWorkItem;
  introDelay?: number;
}

export function BeforeAfterSlider({ item, introDelay = 0 }: BeforeAfterSliderProps) {
  const [position, setPosition] = useState<number>(50);
  const [isDragging, setIsDragging] = useState(false);

  const cardRef = useRef<HTMLElement | null>(null);
  const frameRef = useRef<HTMLDivElement | null>(null);
  const hasInteractedRef = useRef(false);
  const activeTweenRef = useRef<gsap.core.Tween | null>(null);
  const tweenProxyRef = useRef({ val: 50 });

  const stopActiveTween = useCallback(() => {
    if (activeTweenRef.current) {
      activeTweenRef.current.kill();
      activeTweenRef.current = null;
    }
  }, []);

  const updateFromClientX = useCallback((clientX: number) => {
    const frame = frameRef.current;
    if (!frame) return;
    const rect = frame.getBoundingClientRect();
    if (rect.width <= 0) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.min(98, Math.max(2, pct));
    tweenProxyRef.current.val = clamped;
    setPosition(clamped);
  }, []);

  const animateToPosition = useCallback(
    (target: number) => {
      hasInteractedRef.current = true;
      stopActiveTween();

      if (prefersReducedMotion()) {
        tweenProxyRef.current.val = target;
        setPosition(target);
        return;
      }

      activeTweenRef.current = gsap.to(tweenProxyRef.current, {
        val: target,
        duration: 0.45,
        ease: MOTION_EASE.editorial,
        onUpdate: () => {
          setPosition(tweenProxyRef.current.val);
        },
        onComplete: () => {
          activeTweenRef.current = null;
        },
      });
    },
    [stopActiveTween]
  );

  useLayoutEffect(() => {
    const card = cardRef.current;
    const frame = frameRef.current;
    if (!card || !frame) return;

    const ctx = gsap.context(() => {
      animateClipReveal(frame, {
        trigger: card,
        start: 'top 84%',
        direction: 'up',
        duration: 0.9,
        delay: introDelay,
        innerScale: 1.05,
      });

      if (!prefersReducedMotion()) {
        tweenProxyRef.current.val = 76;
        setPosition(76);

        activeTweenRef.current = gsap.to(tweenProxyRef.current, {
          val: 50,
          duration: 1.05,
          delay: 0.2 + introDelay,
          ease: MOTION_EASE.editorial,
          scrollTrigger: {
            trigger: card,
            start: 'top 80%',
            once: true,
          },
          onStart: () => {
            if (hasInteractedRef.current) {
              activeTweenRef.current?.kill();
            }
          },
          onUpdate: () => {
            if (!hasInteractedRef.current) {
              setPosition(tweenProxyRef.current.val);
            }
          },
          onComplete: () => {
            activeTweenRef.current = null;
          },
        });
      }
    }, card);

    return () => {
      stopActiveTween();
      ctx.revert();
    };
  }, [introDelay, stopActiveTween]);

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    if ((e.target as HTMLElement).closest('button')) return;

    hasInteractedRef.current = true;
    stopActiveTween();
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = (e: PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    setIsDragging(false);
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    let next: number | null = null;
    if (e.key === 'ArrowLeft') next = Math.max(2, position - 5);
    else if (e.key === 'ArrowRight') next = Math.min(98, position + 5);
    else if (e.key === 'Home') next = 2;
    else if (e.key === 'End') next = 98;

    if (next !== null) {
      e.preventDefault();
      hasInteractedRef.current = true;
      stopActiveTween();
      tweenProxyRef.current.val = next;
      setPosition(next);
    }
  };

  return (
    <article ref={cardRef} className="flex flex-col gap-gutter-sm">
      <div
        ref={frameRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className="relative aspect-[4/3] w-full overflow-hidden border border-outline-variant bg-surface-cream select-none cursor-ew-resize touch-pan-y"
      >
        <div className="clip-media absolute inset-0">
          {/* Base Layer: AFTER */}
          <div className="absolute inset-0">
            <ResilientImage
              src={item.afterImage}
              alt={item.afterAlt}
              className={`w-full h-full object-cover pointer-events-none select-none ${
                item.flipAfterHorizontal ? '-scale-x-100' : ''
              }`}
              fallbackLabel={`${item.title} · After`}
              fallbackIcon="cleaning_services"
            />
          </div>

          {/* Overlaid Clipped Layer: BEFORE */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
          >
            <ResilientImage
              src={item.beforeImage}
              alt={item.beforeAlt}
              className="w-full h-full object-cover pointer-events-none select-none"
              fallbackLabel={`${item.title} · Before`}
              fallbackIcon="inventory_2"
            />
          </div>
        </div>

        {/* Subtle bottom scrim for clean unboxed labels */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/55 via-black/20 to-transparent pointer-events-none"
        />

        {/* Quiet unboxed corner state labels */}
        <button
          type="button"
          onClick={() => animateToPosition(94)}
          className={`absolute bottom-3 left-3.5 z-20 font-body text-label-sm uppercase text-white/95 drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)] cursor-pointer transition-opacity duration-150 hover:text-white ${
            position < 16 ? 'opacity-0 pointer-events-none' : 'opacity-100'
          }`}
        >
          Before
        </button>

        <button
          type="button"
          onClick={() => animateToPosition(6)}
          className={`absolute bottom-3 right-3.5 z-20 font-body text-label-sm uppercase text-white/95 drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)] cursor-pointer transition-opacity duration-150 hover:text-white ${
            position > 84 ? 'opacity-0 pointer-events-none' : 'opacity-100'
          }`}
        >
          After
        </button>

        {/* Minimal hairline divider & clean matte circular grabber */}
        <div
          className="absolute inset-y-0 z-10 pointer-events-none"
          style={{ left: `${position}%` }}
        >
          <div className="w-px h-full -translate-x-1/2 bg-white/95 shadow-[0_0_6px_rgba(0,0,0,0.35)]" />
          <div
            role="slider"
            tabIndex={0}
            aria-label={`${item.title} before and after comparison slider`}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(position)}
            onKeyDown={handleKeyDown}
            className={`pointer-events-auto absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white text-primary border border-black/15 flex items-center justify-center shadow-[0_2px_10px_rgba(0,0,0,0.28)] touch-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent transition-transform duration-150 ${
              isDragging ? 'scale-105' : 'hover:scale-105'
            }`}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="w-4 h-4"
              aria-hidden="true"
            >
              <path d="M9 8l-4 4 4 4" />
              <path d="M15 8l4 4-4 4" />
            </svg>
          </div>
        </div>
      </div>

      {/* Clean unboxed caption directly on page canvas */}
      <div className="flex flex-col gap-1 pt-1">
        <div className="flex items-baseline justify-between gap-gutter-sm">
          <h3 className="font-headline text-headline-sm uppercase text-on-surface">
            {item.title}
          </h3>
          <span className="font-body text-label-sm uppercase text-on-surface-variant whitespace-nowrap shrink-0">
            {item.location}
          </span>
        </div>
        <p className="font-body text-body-md text-on-surface-variant">{item.summary}</p>
      </div>
    </article>
  );
}
