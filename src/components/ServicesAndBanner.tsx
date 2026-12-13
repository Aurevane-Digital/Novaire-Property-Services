import { useEffect, useRef } from 'react';
import { ServiceOption, SERVICES } from '../data/novaireData';
import { ResilientImage } from './ResilientImage';

interface ServicesAndBannerProps {
  onSelectService: (service: ServiceOption) => void;
}

export function ServicesAndBanner({ onSelectService }: ServicesAndBannerProps) {
  const bannerVideoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const videoEl = bannerVideoRef.current;
    if (!videoEl) return;

    videoEl.muted = true;
    videoEl.defaultMuted = true;
    const playPromise = videoEl.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {
        // Autoplay may be deferred by browser power-saving policies; poster remains visible.
      });
    }
  }, []);

  const handleTimeUpdate = () => {
    const videoEl = bannerVideoRef.current;
    if (videoEl && videoEl.currentTime >= 10) {
      videoEl.currentTime = 0;
    }
  };

  const handleQuoteClick = (service: ServiceOption) => {
    onSelectService(service);
    document.getElementById('quote')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      {/* 7. "WHAT WE DO": FOUR PHOTO CARDS */}
      <section id="services" className="w-full bg-surface py-section-sm md:py-section-lg">
        <div className="max-w-[1140px] mx-auto px-page-margin flex flex-col items-center gap-gutter-lg md:gap-gutter-xl">
          <div className="text-center flex flex-col items-center gap-gutter-xs">
            <p className="font-body text-label-sm uppercase text-accent-text">Services</p>
            <h2 className="font-headline text-display-lg-mobile md:text-display-lg uppercase text-on-surface">
              What We Do
            </h2>
            <p className="font-body text-body-md text-on-surface-variant max-w-prose text-pretty">
              Reliable hauling and four-season property maintenance tailored for Calgary
              homes and businesses.
            </p>
          </div>

          <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md items-stretch">
            {SERVICES.map((service) => (
              <article
                key={service.title}
                className="bg-surface border border-outline-variant rounded-none flex flex-col h-full"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-surface-cream">
                  <ResilientImage
                    src={service.image}
                    alt={service.alt}
                    className="w-full h-full object-cover"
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
                    className="inline-flex items-center gap-gutter-xs font-headline text-label-lg uppercase text-accent-text hover:text-on-surface transition-colors duration-state-change cursor-pointer self-start whitespace-nowrap"
                  >
                    <span>Get a Quote</span>
                    <span className="material-symbols-outlined text-base" aria-hidden="true">
                      arrow_forward
                    </span>
                  </button>
                </div>
              </article>
            ))}
          </div>

          <a
            href="#quote"
            className="inline-flex items-center justify-center px-gutter-xl py-3 bg-primary text-on-primary hover:bg-primary-deep rounded-none uppercase transition-colors duration-state-change whitespace-nowrap"
          >
            <span className="font-headline text-label-lg uppercase">
              Request a Free Estimate
            </span>
          </a>
        </div>
      </section>

      {/* 8. FULL-WIDTH VIDEO BANNER: "JUNK GONE. SPACE BACK." */}
      <section className="relative w-full py-section-sm md:py-section-lg bg-neutral-950 overflow-hidden">
        <video
          ref={bannerVideoRef}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          disableRemotePlayback
          poster="/assets/hero-showcase-poster.jpg"
          onTimeUpdate={handleTimeUpdate}
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover transform-gpu will-change-transform pointer-events-none"
        >
          <source src="/assets/hero-showcase-10s.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-black/45 pointer-events-none" aria-hidden="true" />
        <div className="relative z-10 max-w-[1140px] mx-auto px-page-margin py-gutter-lg md:py-gutter-xl flex flex-col items-center text-center gap-gutter-md">
          <h2 className="font-headline text-display-xl-mobile md:text-display-xl uppercase text-on-primary leading-none">
            Junk Gone.
            <br />
            <span className="text-accent">Space Back.</span>
          </h2>
          <a
            href="#contact"
            className="inline-flex items-center justify-center px-gutter-xl py-3 border-2 border-on-primary text-on-primary hover:bg-accent hover:text-on-accent hover:border-accent rounded-none uppercase transition-colors duration-state-change whitespace-nowrap"
          >
            <span className="font-headline text-label-lg uppercase">Get in Touch</span>
          </a>
        </div>
      </section>
    </>
  );
}
