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
  const [isDragging, setIsDragging] = useState(false);
  const [hideBeforeLabel, setHideBeforeLabel] = useState(false);
  const [hideAfterLabel, setHideAfterLabel] = useState(false);

  const cardRef = useRef<HTMLElement | null>(null);
  const frameRef = useRef<HTMLDivElement | null>(null);
  const beforeLayerRef = useRef<HTMLDivElement | null>(null);
  const dividerRef = useRef<HTMLDivElement | null>(null);
  const handleRef = useRef<HTMLDivElement | null>(null);

  const hasInteractedRef = useRef(false);
  const activeTweenRef = useRef<gsap.core.Tween | null>(null);
  const positionRef = useRef(50);
  const tweenProxyRef = useRef({ val: 50 });
  const hideStateRef = useRef({ before: false, after: false });

  const applyPosition = useCallback((pct: number) => {
    positionRef.current = pct;
    if (beforeLayerRef.current) {
      beforeLayerRef.current.style.clipPath = `inset(0 ${100 - pct}% 0 0)`;
    }
    if (dividerRef.current) {
      dividerRef.current.style.left = `${pct}%`;
    }
    if (handleRef.current) {
      handleRef.current.setAttribute('aria-valuenow', String(Math.round(pct)));
    }

    const nextHideBefore = pct < 16;
    const nextHideAfter = pct > 84;
    if (nextHideBefore !== hideStateRef.current.before) {
      hideStateRef.current.before = nextHideBefore;
      setHideBeforeLabel(nextHideBefore);
    }
    if (nextHideAfter !== hideStateRef.current.after) {
      hideStateRef.current.after = nextHideAfter;
      setHideAfterLabel(nextHideAfter);
    }
  }, []);

  const stopActiveTween = useCallback(() => {
    if (activeTweenRef.current) {
      activeTweenRef.current.kill();
      activeTweenRef.current = null;
    }
  }, []);

  const updateFromClientX = useCallback(
    (clientX: number) => {
      const frame = frameRef.current;
      if (!frame) return;
      const rect = frame.getBoundingClientRect();
      if (rect.width <= 0) return;
      const pct = ((clientX - rect.left) / rect.width) * 100;
      const clamped = Math.min(98, Math.max(2, pct));
      tweenProxyRef.current.val = clamped;
      applyPosition(clamped);
    },
    [applyPosition]
  );

  const animateToPosition = useCallback(
    (target: number) => {
      hasInteractedRef.current = true;
      stopActiveTween();

      if (prefersReducedMotion()) {
        tweenProxyRef.current.val = target;
        applyPosition(target);
        return;
      }

      activeTweenRef.current = gsap.to(tweenProxyRef.current, {
        val: target,
        duration: 0.4,
        ease: MOTION_EASE.editorial,
        onUpdate: () => {
          applyPosition(tweenProxyRef.current.val);
        },
        onComplete: () => {
          activeTweenRef.current = null;
        },
      });
    },
    [applyPosition, stopActiveTween]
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
        tweenProxyRef.current.val = 74;
        applyPosition(74);

        activeTweenRef.current = gsap.to(tweenProxyRef.current, {
          val: 50,
          duration: 0.85,
          delay: 0.15 + introDelay,
          ease: MOTION_EASE.editorial,
          scrollTrigger: {
            trigger: card,
            start: 'top 82%',
            once: true,
          },
          onStart: () => {
            if (hasInteractedRef.current) {
              activeTweenRef.current?.kill();
            }
          },
          onUpdate: () => {
            if (!hasInteractedRef.current) {
              applyPosition(tweenProxyRef.current.val);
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
  }, [applyPosition, introDelay, stopActiveTween]);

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
    const current = positionRef.current;
    if (e.key === 'ArrowLeft') next = Math.max(2, current - 5);
    else if (e.key === 'ArrowRight') next = Math.min(98, current + 5);
    else if (e.key === 'Home') next = 2;
    else if (e.key === 'End') next = 98;

    if (next !== null) {
      e.preventDefault();
      hasInteractedRef.current = true;
      stopActiveTween();
      tweenProxyRef.current.val = next;
      applyPosition(next);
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
        className="relative aspect-[4/3] w-full overflow-hidden border border-outline-variant bg-surface-cream select-none cursor-ew-resize touch-pan-y [contain:layout_paint]"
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
            ref={beforeLayerRef}
            className="absolute inset-0 pointer-events-none"
            style={{ clipPath: 'inset(0 50% 0 0)' }}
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
            hideBeforeLabel ? 'opacity-0 pointer-events-none' : 'opacity-100'
          }`}
        >
          Before
        </button>

        <button
          type="button"
          onClick={() => animateToPosition(6)}
          className={`absolute bottom-3 right-3.5 z-20 font-body text-label-sm uppercase text-white/95 drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)] cursor-pointer transition-opacity duration-150 hover:text-white ${
            hideAfterLabel ? 'opacity-0 pointer-events-none' : 'opacity-100'
          }`}
        >
          After
        </button>

        {/* Minimal hairline divider & clean matte circular grabber */}
        <div
          ref={dividerRef}
          className="absolute inset-y-0 z-10 pointer-events-none"
          style={{ left: '50%' }}
        >
          <div className="w-px h-full -translate-x-1/2 bg-white/95 shadow-[0_0_6px_rgba(0,0,0,0.35)]" />
          <div
            ref={handleRef}
            role="slider"
            tabIndex={0}
            aria-label={`${item.title} before and after comparison slider`}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={50}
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
