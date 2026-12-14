import { useLayoutEffect, useRef } from 'react';
import { ServiceOption, SERVICES } from '../data/novaireData';
import {
  animateClipReveal,
  animateSplitWords,
  animateStaggerGroup,
  gsap,
  prefersReducedMotion,
} from '../motion/gsapConfig';
import { BackgroundVideo } from './BackgroundVideo';
import { MagneticWrap } from './MagneticButton';
import { ResilientImage } from './ResilientImage';
import { SplitWords } from './SplitWords';

interface ServicesAndBannerProps {
  onSelectService: (service: ServiceOption) => void;
}

export function ServicesAndBanner({ onSelectService }: ServicesAndBannerProps) {
  const servicesSectionRef = useRef<HTMLElement | null>(null);
  const servicesHeadingRef = useRef<HTMLHeadingElement | null>(null);
  const servicesHeaderWrapRef = useRef<HTMLDivElement | null>(null);
  const servicesGridRef = useRef<HTMLDivElement | null>(null);

  const bannerSectionRef = useRef<HTMLElement | null>(null);
  const bannerParallaxRef = useRef<HTMLDivElement | null>(null);
  const bannerHeadingRef = useRef<HTMLHeadingElement | null>(null);
  const bannerCtaRef = useRef<HTMLDivElement | null>(null);

  useLayoutEffect(() => {
    const servicesEl = servicesSectionRef.current;
    const bannerEl = bannerSectionRef.current;

    const ctx = gsap.context(() => {
      if (servicesEl) {
        animateSplitWords(servicesHeadingRef.current, {
          trigger: servicesEl,
          start: 'top 82%',
          stagger: 0.045,
        });

        if (servicesHeaderWrapRef.current) {
          animateStaggerGroup(
            servicesHeaderWrapRef.current.querySelectorAll('.services-fade-item'),
            {
              trigger: servicesEl,
              start: 'top 82%',
              stagger: 0.08,
              y: 16,
            }
          );
        }

        if (servicesGridRef.current) {
          const cards = servicesGridRef.current.querySelectorAll<HTMLElement>('.service-card');
          animateStaggerGroup(cards, {
            trigger: servicesGridRef.current,
            start: 'top 84%',
            stagger: 0.1,
            y: 34,
          });

          const mediaFrames =
            servicesGridRef.current.querySelectorAll<HTMLElement>('.service-card-media');
          mediaFrames.forEach((frame, index) => {
            animateClipReveal(frame, {
              trigger: servicesGridRef.current ?? frame,
              start: 'top 84%',
              direction: 'up',
              duration: 0.95,
              delay: index * 0.09,
              innerScale: 1.12,
            });
          });
        }
      }

      if (bannerEl) {
        animateSplitWords(bannerHeadingRef.current, {
          trigger: bannerEl,
          start: 'top 82%',
          stagger: 0.05,
          duration: 0.78,
        });

        if (bannerCtaRef.current) {
          animateStaggerGroup([bannerCtaRef.current], {
            trigger: bannerEl,
            start: 'top 80%',
            y: 20,
            delay: 0.16,
          });
        }

        if (!prefersReducedMotion() && bannerParallaxRef.current) {
          const mm = gsap.matchMedia();
          mm.add('(min-width: 768px)', () => {
            gsap.fromTo(
              bannerParallaxRef.current,
              { yPercent: -7, scale: 1.08 },
              {
                yPercent: 7,
                scale: 1.02,
                ease: 'none',
                scrollTrigger: {
                  trigger: bannerEl,
                  start: 'top bottom',
                  end: 'bottom top',
                  scrub: 0.6,
                },
              }
            );
          });
        }
      }
    });

    return () => ctx.revert();
  }, []);

  const handleQuoteClick = (service: ServiceOption) => {
    onSelectService(service);
    document.getElementById('quote')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      {/* 7. "WHAT WE DO": FOUR PHOTO CARDS */}
      <section
        ref={servicesSectionRef}
        id="services"
        className="w-full bg-surface py-section-sm md:py-section-lg"
      >
        <div className="max-w-[1140px] mx-auto px-page-margin flex flex-col items-center gap-gutter-lg md:gap-gutter-xl">
          <div
            ref={servicesHeaderWrapRef}
            className="text-center flex flex-col items-center gap-gutter-xs"
          >
            <p className="services-fade-item font-body text-label-sm uppercase text-accent-text">
              Services
            </p>
            <h2
              ref={servicesHeadingRef}
              className="font-headline text-display-lg-mobile md:text-display-lg uppercase text-on-surface"
            >
              <SplitWords text="What We Do" />
            </h2>
            <p className="services-fade-item font-body text-body-md text-on-surface-variant max-w-prose text-pretty">
              Reliable hauling and four-season property maintenance tailored for Calgary
              homes and businesses.
            </p>
          </div>

          <div
            ref={servicesGridRef}
            className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md items-stretch"
          >
            {SERVICES.map((service) => (
              <article
                key={service.title}
                className="service-card card-elevate group bg-surface border border-outline-variant rounded-none flex flex-col h-full"
              >
                <div className="service-card-media aspect-[4/3] w-full overflow-hidden bg-surface-cream">
                  <ResilientImage
                    src={service.image}
                    alt={service.alt}
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    fallbackLabel={service.title}
                    fallbackIcon="home_repair_service"
                  />
                </div>
                <div className="p-gutter-md flex flex-col flex-1 justify-between gap-gutter-md">
                  <div>
                    <h3 className="font-headline text-headline-sm uppercase text-on-surface mb-gutter-xs">
                      {service.title}
                    </h3>
                    <p className="font-body text-body-sm text-on-surface-variant">
                      {service.description}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleQuoteClick(service.serviceValue)}
                    className="group/btn inline-flex items-center gap-gutter-xs font-headline text-label-lg uppercase text-accent-text hover:text-on-surface transition-colors duration-state-change cursor-pointer self-start whitespace-nowrap"
                  >
                    <span>Get a Quote</span>
                    <span
                      className="material-symbols-outlined text-base transition-transform duration-200 group-hover/btn:translate-x-1"
                      aria-hidden="true"
                    >
                      arrow_forward
                    </span>
                  </button>
                </div>
              </article>
            ))}
          </div>

          <p className="font-body text-body-sm text-on-surface-variant text-center -mt-gutter-sm">
            Example imagery
          </p>

          <MagneticWrap strength={5}>
            <a
              href="#quote"
              className="btn-architectural inline-flex items-center justify-center px-gutter-xl py-3 bg-primary text-on-primary hover:bg-primary-deep rounded-none uppercase whitespace-nowrap"
            >
              <span className="font-headline text-label-lg uppercase">
                Request a Free Estimate
              </span>
            </a>
          </MagneticWrap>
        </div>
      </section>

      {/* 8. FULL-WIDTH VIDEO BANNER: "JUNK GONE. SPACE BACK." */}
      <section
        ref={bannerSectionRef}
        className="relative w-full py-section-sm md:py-section-lg bg-neutral-950 overflow-hidden [contain:layout_paint]"
      >
        <div
          ref={bannerParallaxRef}
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none will-change-transform"
        >
          <BackgroundVideo
            src="/assets/hero-showcase-10s.mp4"
            poster="/assets/hero-showcase-poster.jpg"
            preload="metadata"
          />
        </div>
        <div className="absolute inset-0 bg-black/45 pointer-events-none" aria-hidden="true" />
        <div className="relative z-10 max-w-[1140px] mx-auto px-page-margin py-gutter-lg md:py-gutter-xl flex flex-col items-center text-center gap-gutter-md">
          <h2
            ref={bannerHeadingRef}
            className="font-headline text-display-xl-mobile md:text-display-xl uppercase text-on-primary leading-none"
          >
            <SplitWords text="Junk Gone." />
            <br />
            <span className="text-accent">
              <SplitWords text="Space Back." />
            </span>
          </h2>
          <div ref={bannerCtaRef}>
            <MagneticWrap strength={6}>
              <a
                href="#contact"
                className="btn-architectural inline-flex items-center justify-center px-gutter-xl py-3 border-2 border-on-primary text-on-primary hover:bg-accent hover:text-on-accent hover:border-accent rounded-none uppercase whitespace-nowrap"
              >
                <span className="font-headline text-label-lg uppercase">Get in Touch</span>
              </a>
            </MagneticWrap>
          </div>
        </div>
      </section>
    </>
  );
}
