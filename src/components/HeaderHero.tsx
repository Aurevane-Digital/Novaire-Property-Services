import { useEffect, useRef, useState } from 'react';
import { CONTACT_INFO, IMAGES, NAV_LINKS } from '../data/novaireData';

export function HeaderHero() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const videoEl = videoRef.current;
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
    const videoEl = videoRef.current;
    if (videoEl && videoEl.currentTime >= 10) {
      videoEl.currentTime = 0;
    }
  };

  return (
    <header
      id="home"
      className="relative w-full min-h-[420px] md:min-h-[540px] flex flex-col justify-center bg-neutral-950 overflow-hidden pt-16 md:pt-20"
    >
      <video
        ref={videoRef}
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
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-black/30 pointer-events-none"
      />

      {/* Fixed Nav: transparent at top (no crease), translucent dark green when scrolled */}
      <nav
        aria-label="Primary Navigation"
        className={`fixed top-0 inset-x-0 z-40 w-full transition-colors duration-200 ${
          isScrolled || mobileMenuOpen
            ? 'bg-primary-deep/75 backdrop-blur-md shadow-md'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-[1140px] mx-auto px-page-margin py-3 md:py-gutter-md flex items-center justify-between gap-gutter-lg">
          <a href="#home" className="flex items-center shrink-0">
            <img
              src={IMAGES.logoWhite}
              alt="Novaire Property Services"
              referrerPolicy="no-referrer"
              className="h-8 md:h-10 w-auto object-contain mix-blend-screen"
            />
          </a>

          <div className="hidden md:flex items-center gap-gutter-lg">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-body text-label-sm uppercase text-on-primary hover:text-accent transition-colors duration-state-change whitespace-nowrap shrink-0"
              >
                {link.label}
              </a>
            ))}
          </div>

          <a
            href={CONTACT_INFO.phoneHref}
            className="hidden md:inline-flex items-center gap-gutter-xs px-gutter-md py-2 border border-on-primary/70 text-on-primary hover:bg-accent hover:text-on-accent hover:border-accent rounded-none transition-colors duration-state-change whitespace-nowrap shrink-0"
          >
            <span className="material-symbols-outlined text-base" aria-hidden="true">
              call
            </span>
            <span className="font-body text-label-sm uppercase tabular-nums">
              {CONTACT_INFO.phoneDisplay}
            </span>
          </a>

          <button
            id="mobile-menu-btn"
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 border border-on-primary/60 text-on-primary rounded-none cursor-pointer"
          >
            <span className="material-symbols-outlined text-xl" aria-hidden="true">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>

        {mobileMenuOpen && (
          <div
            id="mobile-drawer"
            className="md:hidden bg-primary-deep border-t border-primary-muted/25 px-page-margin py-gutter-md flex flex-col gap-gutter-sm"
          >
            <a
              href="#about"
              onClick={() => setMobileMenuOpen(false)}
              className="font-headline text-label-lg uppercase text-on-primary py-1"
            >
              About
            </a>
            <a
              href="#services"
              onClick={() => setMobileMenuOpen(false)}
              className="font-headline text-label-lg uppercase text-on-primary py-1"
            >
              Services
            </a>
            <a
              href="#service-area"
              onClick={() => setMobileMenuOpen(false)}
              className="font-headline text-label-lg uppercase text-on-primary py-1"
            >
              Service Area
            </a>
            <a
              href="#faq"
              onClick={() => setMobileMenuOpen(false)}
              className="font-headline text-label-lg uppercase text-on-primary py-1"
            >
              FAQ
            </a>
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="font-headline text-label-lg uppercase text-accent py-1"
            >
              Contact
            </a>
          </div>
        )}
      </nav>

      {/* Centered Hero Logo & Single CTA */}
      <div className="relative z-10 max-w-[1140px] mx-auto px-page-margin py-section-sm md:py-section-lg flex flex-col items-center text-center gap-gutter-md md:gap-gutter-lg my-auto">
        <div className="flex flex-col items-center">
          <img
            src={IMAGES.logoWhite}
            alt="Novaire Property Services"
            referrerPolicy="no-referrer"
            className="h-32 md:h-44 w-auto object-contain mix-blend-screen"
          />
          <h1 className="sr-only">Novaire Property Services</h1>
        </div>

        <a
          href="#quote"
          className="inline-flex items-center justify-center px-gutter-lg md:px-gutter-xl py-3 border-2 border-on-primary text-on-primary hover:bg-accent hover:text-on-accent hover:border-accent rounded-none uppercase transition-colors duration-state-change whitespace-nowrap"
        >
          <span className="font-headline text-label-lg uppercase">
            Request a Free Estimate
          </span>
        </a>
      </div>
    </header>
  );
}
