import { useLayoutEffect, useRef } from 'react';
import { CORE_HIGHLIGHTS, COVERAGE_CARDS, IMAGES } from '../data/novaireData';
import {
  animateClipReveal,
  animateSplitWords,
  animateStaggerGroup,
  gsap,
  prefersReducedMotion,
} from '../motion/gsapConfig';
import { MagneticWrap } from './MagneticButton';
import { ResilientImage } from './ResilientImage';
import { SplitWords } from './SplitWords';

export function AboutAndCoverage() {
  const aboutSectionRef = useRef<HTMLElement | null>(null);
  const aboutHeadlineRef = useRef<HTMLHeadingElement | null>(null);
  const aboutCopyRef = useRef<HTMLDivElement | null>(null);
  const aboutPhotoFrameRef = useRef<HTMLDivElement | null>(null);
  const aboutPhotoParallaxRef = useRef<HTMLDivElement | null>(null);
  const coverageSectionRef = useRef<HTMLElement | null>(null);
  const highlightsSectionRef = useRef<HTMLElement | null>(null);

  useLayoutEffect(() => {
    const aboutEl = aboutSectionRef.current;
    const coverageEl = coverageSectionRef.current;
    const highlightsEl = highlightsSectionRef.current;

    const ctx = gsap.context(() => {
      if (aboutEl) {
        animateSplitWords(aboutHeadlineRef.current, {
          trigger: aboutEl,
          start: 'top 82%',
          stagger: 0.045,
        });

        if (aboutCopyRef.current) {
          animateStaggerGroup(aboutCopyRef.current.querySelectorAll('.about-reveal-item'), {
            trigger: aboutEl,
            start: 'top 80%',
            stagger: 0.085,
            y: 20,
            delay: 0.08,
          });
        }

        animateClipReveal(aboutPhotoFrameRef.current, {
          trigger: aboutEl,
          start: 'top 82%',
          direction: 'up',
          duration: 1.05,
          innerScale: 1.12,
        });

        if (!prefersReducedMotion() && aboutPhotoParallaxRef.current) {
          const mm = gsap.matchMedia();
          mm.add('(min-width: 768px)', () => {
            gsap.fromTo(
              aboutPhotoParallaxRef.current,
              { yPercent: -5 },
              {
                yPercent: 5,
                ease: 'none',
                scrollTrigger: {
                  trigger: aboutPhotoFrameRef.current,
                  start: 'top bottom',
                  end: 'bottom top',
                  scrub: 0.6,
                },
              }
            );
          });
        }
      }

      if (coverageEl) {
        animateStaggerGroup(coverageEl.querySelectorAll('.coverage-card'), {
          trigger: coverageEl,
          start: 'top 84%',
          stagger: 0.12,
          y: 34,
        });
      }

      if (highlightsEl) {
        animateStaggerGroup(highlightsEl.querySelectorAll('.highlight-item'), {
          trigger: highlightsEl,
          start: 'top 86%',
          stagger: 0.11,
          y: 26,
        });
      }
    });

    return () => ctx.revert();
  }, []);

  return (
    <>
      {/* 4. ABOUT: "CALGARY JUNK REMOVAL. DONE RIGHT." TEXT LEFT, PHOTO RIGHT */}
      <section
        ref={aboutSectionRef}
        id="about"
        className="w-full bg-surface py-section-sm md:py-section-lg"
      >
        <div className="max-w-[1140px] mx-auto px-page-margin grid grid-cols-1 md:grid-cols-12 gap-gutter-xl items-center">
          <div ref={aboutCopyRef} className="md:col-span-6 flex flex-col gap-gutter-md items-start">
            <p className="about-reveal-item font-body text-label-sm uppercase text-accent-text">
              About Novaire
            </p>
            <h2
              ref={aboutHeadlineRef}
              className="font-headline text-display-lg-mobile md:text-display-lg uppercase text-on-surface text-balance"
            >
              <SplitWords text="Calgary Junk Removal. Done Right." />
            </h2>
            <p className="about-reveal-item font-body text-body-md text-on-surface-variant text-pretty">
              Novaire Property Services helps Calgary homeowners, landlords, and businesses
              reclaim their space without the hassle. We start with straightforward junk
              removal—from single appliances to full property cleanouts—and back it up with
              year-round landscaping, lawn mowing, and winter memberships.
            </p>
            <ul className="flex flex-col gap-gutter-sm">
              <li className="about-reveal-item flex items-center gap-gutter-sm">
                <span
                  className="material-symbols-outlined text-base text-accent-text"
                  aria-hidden="true"
                >
                  check
                </span>
                <span className="font-body text-body-md text-on-surface">
                  Full-load lifting, loading, and sweep-up included
                </span>
              </li>
              <li className="about-reveal-item flex items-center gap-gutter-sm">
                <span
                  className="material-symbols-outlined text-base text-accent-text"
                  aria-hidden="true"
                >
                  check
                </span>
                <span className="font-body text-body-md text-on-surface">
                  Serving all Calgary quadrants and nearby communities
                </span>
              </li>
              <li className="about-reveal-item flex items-center gap-gutter-sm">
                <span
                  className="material-symbols-outlined text-base text-accent-text"
                  aria-hidden="true"
                >
                  check
                </span>
                <span className="font-body text-body-md text-on-surface">
                  One dependable team across every season
                </span>
              </li>
            </ul>
            <div className="about-reveal-item">
              <MagneticWrap strength={5}>
                <a
                  href="#services"
                  className="btn-architectural inline-flex items-center justify-center px-gutter-lg py-3 bg-accent text-on-accent hover:bg-accent-hover hover:text-on-accent-hover rounded-none uppercase whitespace-nowrap"
                >
                  <span className="font-headline text-label-lg uppercase">Explore Services</span>
                </a>
              </MagneticWrap>
            </div>
          </div>

          <div className="md:col-span-6">
            <div
              ref={aboutPhotoFrameRef}
              className="aspect-[4/3] w-full overflow-hidden border border-outline-variant bg-surface-cream"
            >
              <div ref={aboutPhotoParallaxRef} className="w-full h-full will-change-transform">
                <ResilientImage
                  src={IMAGES.aboutCrewHauling}
                  alt="Novaire crew loading unwanted furniture and boxes from a Calgary garage"
                  className="w-full h-full object-cover"
                  fallbackLabel="Calgary Crew Hauling"
                  fallbackIcon="local_shipping"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. THREE CARDS: CALGARY, NEARBY COMMUNITIES, FREE QUOTES */}
      <section
        ref={coverageSectionRef}
        aria-label="Coverage and Estimates"
        className="w-full bg-surface-cream py-section-sm border-y border-outline-variant"
      >
        <div className="max-w-[1140px] mx-auto px-page-margin grid grid-cols-1 md:grid-cols-3 gap-gutter-md md:gap-gutter-lg items-stretch">
          {COVERAGE_CARDS.map((card) => (
            <article
              key={card.title}
              className="coverage-card card-elevate group bg-surface border border-outline-variant rounded-none p-gutter-lg flex flex-col justify-between gap-gutter-md h-full"
            >
              <div>
                <div className="flex items-start justify-between gap-gutter-sm mb-gutter-xs">
                  <p className="font-body text-label-sm uppercase text-on-surface-variant">
                    {card.kicker}
                  </p>
                  {card.badge && (
                    <span className="bg-accent text-on-accent font-body text-label-sm uppercase px-gutter-sm py-gutter-xs shrink-0">
                      {card.badge}
                    </span>
                  )}
                </div>
                <h3 className="font-headline text-headline-md uppercase text-on-surface mb-gutter-xs">
                  {card.title}
                </h3>
                <p className="font-body text-body-md text-on-surface-variant">
                  {card.description}
                </p>
              </div>
              <a
                href={card.href}
                className="inline-flex items-center gap-gutter-xs font-headline text-label-lg uppercase text-accent-text hover:text-on-surface transition-colors duration-state-change whitespace-nowrap"
              >
                <span>{card.cta}</span>
                <span
                  className="material-symbols-outlined text-base transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                >
                  arrow_forward
                </span>
              </a>
            </article>
          ))}
        </div>
      </section>

      {/* 6. DARK BAND WITH THREE LARGE HIGHLIGHTS */}
      <section
        ref={highlightsSectionRef}
        aria-label="Core Highlights"
        className="w-full bg-primary text-on-primary py-section-sm"
      >
        <div className="max-w-[1140px] mx-auto px-page-margin grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-primary-muted/25 text-center">
          {CORE_HIGHLIGHTS.map((item) => (
            <div
              key={item.title}
              className="highlight-item px-gutter-lg py-gutter-md md:py-gutter-sm flex flex-col items-center gap-gutter-xs"
            >
              <span className="font-headline text-display-lg-mobile md:text-display-lg uppercase text-accent">
                {item.title}
              </span>
              <span className="font-body text-body-sm text-on-primary-deep">
                {item.subtitle}
              </span>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
