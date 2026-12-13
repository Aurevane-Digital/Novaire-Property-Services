import { lazy, Suspense, useEffect, useLayoutEffect, useRef, useState } from 'react';
import {
  HAUL_ITEMS,
  IMAGES,
  NOVAIRE_MAPS_URL,
  SERVICE_AREA_DETAILS,
} from '../data/novaireData';
import {
  animateClipReveal,
  animateSplitWords,
  animateStaggerGroup,
  gsap,
  MOTION_EASE,
  prefersReducedMotion,
} from '../motion/gsapConfig';
import type { AreaKey } from './InteractiveServiceMap';
import { ResilientImage } from './ResilientImage';
import { SplitWords } from './SplitWords';

const InteractiveServiceMap = lazy(() => import('./InteractiveServiceMap'));
const MAPS_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;

export function ServiceAreaSection() {
  const [selectedArea, setSelectedArea] = useState<AreaKey>('calgary');
  const [shouldMountMap, setShouldMountMap] = useState(false);

  const sectionRef = useRef<HTMLElement | null>(null);
  const headingRef = useRef<HTMLHeadingElement | null>(null);
  const mapRevealRef = useRef<HTMLDivElement | null>(null);
  const haulPanelRef = useRef<HTMLDivElement | null>(null);
  const areaDetailRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!MAPS_API_KEY) return;
    const section = sectionRef.current;
    if (!section || typeof IntersectionObserver === 'undefined') {
      setShouldMountMap(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setShouldMountMap(true);
          observer.disconnect();
        }
      },
      { rootMargin: '500px 0px', threshold: 0 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      animateSplitWords(headingRef.current, {
        trigger: section,
        start: 'top 82%',
        stagger: 0.045,
      });

      animateClipReveal(mapRevealRef.current, {
        trigger: section,
        start: 'top 80%',
        direction: 'left',
        duration: 1.0,
        innerScale: 1,
      });

      if (!prefersReducedMotion() && haulPanelRef.current) {
        gsap.fromTo(
          haulPanelRef.current,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: MOTION_EASE.editorial,
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: section,
              start: 'top 80%',
              once: true,
            },
          }
        );

        animateStaggerGroup(haulPanelRef.current.querySelectorAll('.haul-item'), {
          trigger: haulPanelRef.current,
          start: 'top 84%',
          stagger: 0.045,
          x: -10,
          y: 0,
          delay: 0.1,
        });
      }
    }, section);

    return () => ctx.revert();
  }, []);

  useLayoutEffect(() => {
    const detailEl = areaDetailRef.current;
    if (!detailEl || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        detailEl,
        { y: 6, opacity: 0.5 },
        {
          y: 0,
          opacity: 1,
          duration: 0.35,
          ease: MOTION_EASE.editorial,
          clearProps: 'transform,opacity',
        }
      );
    }, detailEl);
    return () => ctx.revert();
  }, [selectedArea]);

  return (
    <section
      ref={sectionRef}
      id="service-area"
      className="w-full bg-surface-cream py-section-sm md:py-section-lg border-b border-outline-variant"
    >
      <div className="max-w-[1140px] mx-auto px-page-margin flex flex-col gap-gutter-lg md:gap-gutter-xl">
        <div className="text-center flex flex-col items-center gap-gutter-xs">
          <h2
            ref={headingRef}
            className="font-headline text-display-lg-mobile md:text-display-lg uppercase text-on-surface"
          >
            <SplitWords text="Calgary & Nearby Communities." />
            <br />
            <span className="text-accent-text">
              <SplitWords text="One Reliable Crew." />
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-lg md:gap-gutter-xl items-stretch">
          {/* Interactive Google Map Left */}
          <div
            ref={mapRevealRef}
            className="md:col-span-6 flex flex-col border border-outline-variant bg-surface"
          >
            <div className="flex-1 min-h-[300px] md:min-h-[380px] h-[340px] md:h-auto relative overflow-hidden bg-surface-cream">
              {MAPS_API_KEY && shouldMountMap ? (
                <Suspense
                  fallback={
                    <ResilientImage
                      src={IMAGES.calgaryServiceMap}
                      alt="Map of Calgary and nearby service communities"
                      className="w-full h-full object-cover"
                      fallbackLabel="Calgary Service Map"
                      fallbackIcon="map"
                    />
                  }
                >
                  <InteractiveServiceMap
                    apiKey={MAPS_API_KEY}
                    selectedArea={selectedArea}
                  />
                </Suspense>
              ) : (
                <ResilientImage
                  src={IMAGES.calgaryServiceMap}
                  alt="Map of Calgary and nearby service communities"
                  className="w-full h-full object-cover"
                  fallbackLabel="Calgary Service Map"
                  fallbackIcon="map"
                />
              )}
            </div>
            <div className="bg-primary text-on-primary px-gutter-md py-gutter-sm flex flex-wrap items-center justify-between gap-gutter-sm">
              <span className="font-body text-label-sm uppercase">
                Calgary · Airdrie · Cochrane · Okotoks · Chestermere
              </span>
              <a
                href={NOVAIRE_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-body text-label-sm uppercase text-accent hover:text-on-primary transition-colors duration-state-change whitespace-nowrap shrink-0"
              >
                <span className="material-symbols-outlined text-base" aria-hidden="true">
                  location_on
                </span>
                <span>Google Maps</span>
              </a>
            </div>
          </div>

          {/* List of What We Haul Right */}
          <div
            ref={haulPanelRef}
            className="md:col-span-6 bg-surface border border-outline-variant p-gutter-md md:p-gutter-lg flex flex-col justify-between gap-gutter-lg"
          >
            <div className="flex flex-col gap-gutter-md">
              <div>
                <h3 className="font-headline text-headline-md uppercase text-on-surface mb-gutter-xs">
                  What We Haul
                </h3>
                <p className="font-body text-body-sm text-on-surface-variant">
                  From single bulky items to full property cleanouts across Calgary:
                </p>
              </div>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-gutter-md gap-y-gutter-sm">
                {HAUL_ITEMS.map((item) => (
                  <li key={item} className="haul-item flex items-center gap-gutter-xs">
                    <span
                      className="material-symbols-outlined text-base text-accent-text"
                      aria-hidden="true"
                    >
                      check
                    </span>
                    <span className="font-body text-body-md">{item}</span>
                  </li>
                ))}
              </ul>

              <div
                ref={areaDetailRef}
                className="bg-surface-cream border border-outline-variant p-gutter-sm"
              >
                <p className="font-body text-label-sm uppercase text-accent-text mb-1">
                  {SERVICE_AREA_DETAILS[selectedArea].label}
                </p>
                <p className="font-body text-body-sm text-on-surface-variant">
                  {SERVICE_AREA_DETAILS[selectedArea].summary}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm pt-gutter-sm border-t border-outline-variant">
              <button
                type="button"
                onClick={() => setSelectedArea('calgary')}
                className={`btn-architectural px-gutter-md py-2.5 text-center font-headline text-label-lg uppercase cursor-pointer ${
                  selectedArea === 'calgary'
                    ? 'bg-primary text-on-primary hover:bg-primary-deep'
                    : 'border border-outline-variant text-on-surface hover:border-primary'
                }`}
              >
                All Calgary Quadrants
              </button>
              <button
                type="button"
                onClick={() => setSelectedArea('nearby')}
                className={`btn-architectural px-gutter-md py-2.5 text-center font-headline text-label-lg uppercase cursor-pointer ${
                  selectedArea === 'nearby'
                    ? 'bg-primary text-on-primary hover:bg-primary-deep'
                    : 'border border-outline-variant text-on-surface hover:border-primary'
                }`}
              >
                Nearby Communities
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
