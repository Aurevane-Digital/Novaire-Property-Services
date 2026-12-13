import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { CONTACT_INFO, IMAGES, NAV_LINKS } from '../data/novaireData';
import { gsap, MOTION_EASE, prefersReducedMotion } from '../motion/gsapConfig';
import { BackgroundVideo } from './BackgroundVideo';
import { MagneticWrap } from './MagneticButton';

export function HeaderHero() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeHref, setActiveHref] = useState('#home');

  const headerRef = useRef<HTMLElement | null>(null);
  const heroMediaClipRef = useRef<HTMLDivElement | null>(null);
  const heroMediaParallaxRef = useRef<HTMLDivElement | null>(null);
  const navBarRef = useRef<HTMLElement | null>(null);
  const heroContentScrollRef = useRef<HTMLDivElement | null>(null);
  const heroLogoMaskRef = useRef<HTMLDivElement | null>(null);
  const heroLogoMouseRef = useRef<HTMLDivElement | null>(null);
  const heroCtaMouseRef = useRef<HTMLDivElement | null>(null);
  const mobileDrawerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Scroll-spy for desktop navigation active underline indicator
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const sectionIds = NAV_LINKS.map((l) => l.href.replace('#', ''));
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveHref(`#${entry.target.id}`);
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Cinematic page load sequence + layered scroll parallax + mouse depth
  useLayoutEffect(() => {
    const header = headerRef.current;
    if (!header || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const loadTl = gsap.timeline({ defaults: { ease: MOTION_EASE.editorial } });

      if (heroMediaClipRef.current) {
        loadTl.fromTo(
          heroMediaClipRef.current,
          { clipPath: 'inset(4% 3% 4% 3%)' },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 1.0,
            ease: MOTION_EASE.curtain,
            clearProps: 'clipPath',
          },
          0
        );
      }

      if (heroMediaParallaxRef.current) {
        loadTl.fromTo(
          heroMediaParallaxRef.current,
          { scale: 1.08 },
          { scale: 1, duration: 1.35, ease: MOTION_EASE.editorial },
          0
        );
      }

      if (navBarRef.current) {
        const navItems = navBarRef.current.querySelectorAll('.hero-nav-item');
        if (navItems.length > 0) {
          loadTl.fromTo(
            navItems,
            { y: -12, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.65,
              stagger: 0.045,
              clearProps: 'transform,opacity',
            },
            0.08
          );
        }
      }

      if (heroLogoMaskRef.current) {
        loadTl.fromTo(
          heroLogoMaskRef.current,
          { clipPath: 'inset(100% 0% 0% 0%)', y: 22, opacity: 0 },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            y: 0,
            opacity: 1,
            duration: 0.9,
            ease: MOTION_EASE.curtain,
            clearProps: 'clipPath,transform,opacity',
          },
          0.16
        );
      }

      if (heroCtaMouseRef.current) {
        loadTl.fromTo(
          heroCtaMouseRef.current,
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            clearProps: 'transform,opacity',
          },
          0.38
        );
      }

      // Layered scroll-linked parallax on desktop (skipped on mobile to prevent video layer recompositing lag)
      const mm = gsap.matchMedia();
      mm.add('(min-width: 768px)', () => {
        if (heroMediaParallaxRef.current) {
          gsap.to(heroMediaParallaxRef.current, {
            yPercent: 14,
            scale: 1.06,
            ease: 'none',
            scrollTrigger: {
              trigger: header,
              start: 'top top',
              end: 'bottom top',
              scrub: 0.5,
            },
          });
        }

        if (heroContentScrollRef.current) {
          gsap.to(heroContentScrollRef.current, {
            y: -34,
            opacity: 0.25,
            ease: 'none',
            scrollTrigger: {
              trigger: header,
              start: 'top top',
              end: 'bottom top',
              scrub: 0.5,
            },
          });
        }
      });
    });

    // Subtle cursor-responsive layered depth on desktop pointers
    let cleanupMouse: (() => void) | undefined;
    if (
      window.matchMedia('(pointer: fine) and (hover: hover)').matches &&
      heroLogoMouseRef.current &&
      heroCtaMouseRef.current
    ) {
      const logoX = gsap.quickTo(heroLogoMouseRef.current, 'x', {
        duration: 0.7,
        ease: MOTION_EASE.editorial,
      });
      const logoY = gsap.quickTo(heroLogoMouseRef.current, 'y', {
        duration: 0.7,
        ease: MOTION_EASE.editorial,
      });
      const ctaX = gsap.quickTo(heroCtaMouseRef.current, 'x', {
        duration: 0.7,
        ease: MOTION_EASE.editorial,
      });
      const ctaY = gsap.quickTo(heroCtaMouseRef.current, 'y', {
        duration: 0.7,
        ease: MOTION_EASE.editorial,
      });

      const onMouseMove = (e: MouseEvent) => {
        const rect = header.getBoundingClientRect();
        const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
        const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
        logoX(nx * 9);
        logoY(ny * 6);
        ctaX(nx * 5);
        ctaY(ny * 3.5);
      };

      const onMouseLeave = () => {
        logoX(0);
        logoY(0);
        ctaX(0);
        ctaY(0);
      };

      header.addEventListener('mousemove', onMouseMove);
      header.addEventListener('mouseleave', onMouseLeave);
      cleanupMouse = () => {
        header.removeEventListener('mousemove', onMouseMove);
        header.removeEventListener('mouseleave', onMouseLeave);
      };
    }

    return () => {
      cleanupMouse?.();
      ctx.revert();
    };
  }, []);

  // Smooth mobile drawer reveal animation
  useLayoutEffect(() => {
    const drawer = mobileDrawerRef.current;
    if (!mobileMenuOpen || !drawer || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        drawer,
        { clipPath: 'inset(0% 0% 100% 0%)', opacity: 0 },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          opacity: 1,
          duration: 0.35,
          ease: MOTION_EASE.editorial,
          clearProps: 'clipPath,opacity',
        }
      );
      const links = drawer.querySelectorAll('a');
      gsap.fromTo(
        links,
        { x: -12, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.35,
          stagger: 0.045,
          delay: 0.06,
          ease: MOTION_EASE.editorial,
          clearProps: 'transform,opacity',
        }
      );
    }, drawer);

    return () => ctx.revert();
  }, [mobileMenuOpen]);

  return (
    <>
      {/* Fixed Nav: positioned outside <header> so it always tracks viewport scroll */}
      <nav
        ref={navBarRef}
        aria-label="Primary Navigation"
        className={`fixed top-0 inset-x-0 z-40 w-full transition-colors duration-200 ${
          isScrolled || mobileMenuOpen
            ? 'bg-primary-deep/90 md:bg-primary-deep/75 md:backdrop-blur-md shadow-md'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-[1140px] mx-auto px-page-margin py-3 md:py-gutter-md flex items-center justify-between gap-gutter-lg">
          <a href="#home" className="hero-nav-item flex items-center shrink-0">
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
                data-active={activeHref === link.href ? 'true' : 'false'}
                className="hero-nav-item nav-link-underline font-body text-label-sm uppercase text-on-primary hover:text-accent transition-colors duration-state-change whitespace-nowrap shrink-0"
              >
                {link.label}
              </a>
            ))}
          </div>

          <MagneticWrap strength={4} className="hero-nav-item hidden md:inline-block shrink-0">
            <a
              href={CONTACT_INFO.phoneHref}
              className="btn-architectural inline-flex items-center gap-gutter-xs px-gutter-md py-2 border border-on-primary/70 text-on-primary hover:bg-accent hover:text-on-accent hover:border-accent rounded-none whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-base" aria-hidden="true">
                call
              </span>
              <span className="font-body text-label-sm uppercase tabular-nums">
                {CONTACT_INFO.phoneDisplay}
              </span>
            </a>
          </MagneticWrap>

          <button
            id="mobile-menu-btn"
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="hero-nav-item md:hidden inline-flex items-center justify-center w-10 h-10 border border-on-primary/60 text-on-primary rounded-none cursor-pointer transition-colors duration-state-change hover:border-accent hover:text-accent"
          >
            <span className="material-symbols-outlined text-xl" aria-hidden="true">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>

        {mobileMenuOpen && (
          <div
            ref={mobileDrawerRef}
            id="mobile-drawer"
            className="md:hidden bg-primary-deep border-t border-primary-muted/25 px-page-margin py-gutter-md flex flex-col gap-gutter-sm"
          >
            <a
              href="#about"
              onClick={() => setMobileMenuOpen(false)}
              className="font-headline text-label-lg uppercase text-on-primary hover:text-accent transition-colors py-1"
            >
              About
            </a>
            <a
              href="#services"
              onClick={() => setMobileMenuOpen(false)}
              className="font-headline text-label-lg uppercase text-on-primary hover:text-accent transition-colors py-1"
            >
              Services
            </a>
            <a
              href="#service-area"
              onClick={() => setMobileMenuOpen(false)}
              className="font-headline text-label-lg uppercase text-on-primary hover:text-accent transition-colors py-1"
            >
              Service Area
            </a>
            <a
              href="#faq"
              onClick={() => setMobileMenuOpen(false)}
              className="font-headline text-label-lg uppercase text-on-primary hover:text-accent transition-colors py-1"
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

      <header
        ref={headerRef}
        id="home"
        className="relative w-full min-h-[420px] md:min-h-[540px] flex flex-col justify-center bg-neutral-950 overflow-hidden pt-16 md:pt-20"
      >
        <div
          ref={heroMediaClipRef}
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none overflow-hidden [contain:layout_paint]"
        >
          <div ref={heroMediaParallaxRef} className="w-full h-full will-change-transform">
            <BackgroundVideo
              src="/assets/hero-showcase-10s.mp4"
              poster="/assets/hero-showcase-poster.jpg"
              preload="auto"
            />
          </div>
        </div>
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-black/30 pointer-events-none"
        />

        {/* Centered Hero Logo & Single CTA */}
        <div
          ref={heroContentScrollRef}
          className="relative z-10 max-w-[1140px] mx-auto px-page-margin py-section-sm md:py-section-lg flex flex-col items-center text-center gap-gutter-md md:gap-gutter-lg my-auto will-change-transform"
        >
        <div ref={heroLogoMouseRef} className="will-change-transform">
          <div ref={heroLogoMaskRef} className="flex flex-col items-center">
            <img
              src={IMAGES.logoWhite}
              alt="Novaire Property Services"
              referrerPolicy="no-referrer"
              className="h-32 md:h-44 w-auto object-contain mix-blend-screen"
            />
            <h1 className="sr-only">Novaire Property Services</h1>
          </div>
        </div>

        <div ref={heroCtaMouseRef} className="will-change-transform">
          <MagneticWrap strength={6}>
            <a
              href="#quote"
              className="btn-architectural inline-flex items-center justify-center px-gutter-lg md:px-gutter-xl py-3 border-2 border-on-primary text-on-primary hover:bg-accent hover:text-on-accent hover:border-accent rounded-none uppercase whitespace-nowrap"
            >
              <span className="font-headline text-label-lg uppercase">
                Request a Free Estimate
              </span>
            </a>
          </MagneticWrap>
        </div>
        </div>
      </header>
    </>
  );
}
