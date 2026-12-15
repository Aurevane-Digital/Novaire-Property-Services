import { useEffect, useLayoutEffect, useRef } from 'react';
import { IMAGES, MARQUEE_ITEMS, ServiceOption } from '../data/novaireData';
import { animateSplitWords, gsap } from '../motion/gsapConfig';
import { SplitWords } from './SplitWords';

interface ServiceMarqueeProps {
  onSelectService: (service: ServiceOption) => void;
}

const TRACK_COPIES = [0, 1, 2];

export function ServiceMarquee({ onSelectService }: ServiceMarqueeProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const labelRef = useRef<HTMLHeadingElement | null>(null);

  useEffect(() => {
    const preloadUrls = [
      IMAGES.serviceJunkRemoval,
      IMAGES.serviceLandscaping,
      IMAGES.serviceLawnMowing,
      IMAGES.serviceWinterMemberships,
      IMAGES.aboutCrewHauling,
      IMAGES.calgaryServiceMap,
      IMAGES.junkGarageBefore,
      IMAGES.junkGarageAfter,
      IMAGES.junkYardBefore,
      IMAGES.junkYardAfter,
    ];

    const warmCache = () => {
      preloadUrls.forEach((src) => {
        const img = new Image();
        img.referrerPolicy = 'no-referrer';
        img.decoding = 'async';
        img.src = src;
      });
    };

    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    if (typeof win.requestIdleCallback === 'function') {
      const idleId = win.requestIdleCallback(warmCache, { timeout: 1200 });
      return () => win.cancelIdleCallback?.(idleId);
    }

    const timerId = window.setTimeout(warmCache, 850);
    return () => window.clearTimeout(timerId);
  }, []);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const ctx = gsap.context(() => {
      animateSplitWords(labelRef.current, {
        trigger: section,
        start: 'top 92%',
        stagger: 0.035,
        duration: 0.6,
      });
    }, section);

    return () => ctx.revert();
  }, []);

  const handleItemClick = (service?: ServiceOption) => {
    if (service) {
      onSelectService(service);
    }
    const target = document.getElementById('services');
    target?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      ref={sectionRef}
      aria-label="Service Categories"
      className="w-full bg-surface border-b border-outline-variant py-gutter-lg overflow-hidden"
    >
      <div className="flex flex-col items-center gap-gutter-md">
        <h2
          ref={labelRef}
          className="font-headline text-headline-md md:text-headline-lg uppercase text-on-surface text-center px-page-margin text-balance"
        >
          <SplitWords text="Calgary Junk Removal &" />{' '}
          <span className="text-accent-text">
            <SplitWords text="Year-Round Property Care" />
          </span>
        </h2>
        <div className="w-full overflow-hidden">
          <div className="flex w-max animate-novaire-marquee transform-gpu">
            {[0, 1].map((dupIdx) => (
              <div
                key={dupIdx}
                className="flex items-center gap-gutter-xl pr-gutter-xl shrink-0 transform-gpu"
                aria-hidden={dupIdx === 1}
              >
                {TRACK_COPIES.map((copyIdx) =>
                  MARQUEE_ITEMS.map((item) => (
                    <button
                      key={`${dupIdx}-${copyIdx}-${item.label}`}
                      type="button"
                      tabIndex={dupIdx === 1 || copyIdx > 0 ? -1 : 0}
                      onClick={() => handleItemClick(item.service)}
                      className="group flex items-center gap-gutter-xs text-on-surface hover:text-accent-text transition-all duration-state-change hover:-translate-y-0.5 shrink-0 cursor-pointer"
                    >
                      <span
                        className="material-symbols-outlined text-lg text-accent-text"
                        aria-hidden="true"
                      >
                        {item.icon}
                      </span>
                      <span className="font-headline text-headline-sm uppercase whitespace-nowrap">
                        {item.label}
                      </span>
                    </button>
                  ))
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
