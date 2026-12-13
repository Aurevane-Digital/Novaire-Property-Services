import { FormEvent, useLayoutEffect, useRef, useState } from 'react';
import { CONTACT_INFO, IMAGES, NOVAIRE_MAPS_URL, ServiceOption } from '../data/novaireData';
import {
  animateSplitWords,
  animateStaggerGroup,
  gsap,
  MOTION_EASE,
  prefersReducedMotion,
} from '../motion/gsapConfig';
import { MagneticWrap } from './MagneticButton';
import { PhotoUploadField, UploadedPhoto } from './PhotoUploadField';
import { FacebookLogo, InstagramLogo } from './SocialIcons';
import { SplitWords } from './SplitWords';

export function ContactAndFooter() {
  const contactSectionRef = useRef<HTMLElement | null>(null);
  const contactHeadingRef = useRef<HTMLHeadingElement | null>(null);
  const contactLeftRef = useRef<HTMLDivElement | null>(null);
  const contactFormWrapRef = useRef<HTMLDivElement | null>(null);

  const ctaBarRef = useRef<HTMLElement | null>(null);
  const ctaHeadingRef = useRef<HTMLHeadingElement | null>(null);

  const footerRef = useRef<HTMLElement | null>(null);
  const footerGridRef = useRef<HTMLDivElement | null>(null);

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState<ServiceOption>('Junk Removal');
  const [details, setDetails] = useState('');
  const [photos, setPhotos] = useState<UploadedPhoto[]>([]);
  const [submittedInfo, setSubmittedInfo] = useState<{
    ref: string;
    service: ServiceOption;
    photoCount: number;
  } | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !phone.trim() || !email.trim()) {
      setErrorMsg('Please complete your name, phone, and email.');
      return;
    }
    setErrorMsg(null);
    const refCode = `NV-${Math.floor(1000 + Math.random() * 9000)}`;
    setSubmittedInfo({
      ref: refCode,
      service,
      photoCount: photos.length,
    });
    photos.forEach((p) => URL.revokeObjectURL(p.previewUrl));
    setPhotos([]);
    setFullName('');
    setPhone('');
    setEmail('');
    setDetails('');
  };

  useLayoutEffect(() => {
    const contactEl = contactSectionRef.current;
    const ctaEl = ctaBarRef.current;
    const footerEl = footerRef.current;

    const ctx = gsap.context(() => {
      if (contactEl) {
        animateSplitWords(contactHeadingRef.current, {
          trigger: contactEl,
          start: 'top 82%',
          stagger: 0.045,
        });

        if (contactLeftRef.current) {
          animateStaggerGroup(
            contactLeftRef.current.querySelectorAll('.contact-reveal-item'),
            {
              trigger: contactEl,
              start: 'top 82%',
              stagger: 0.085,
              x: -14,
              y: 0,
            }
          );
        }

        if (!prefersReducedMotion() && contactFormWrapRef.current) {
          gsap.fromTo(
            contactFormWrapRef.current,
            { y: 34, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.85,
              ease: MOTION_EASE.editorial,
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: contactEl,
                start: 'top 80%',
                once: true,
              },
            }
          );
        }
      }

      if (ctaEl) {
        animateSplitWords(ctaHeadingRef.current, {
          trigger: ctaEl,
          start: 'top 88%',
          stagger: 0.045,
        });

        animateStaggerGroup(ctaEl.querySelectorAll('.cta-bar-item'), {
          trigger: ctaEl,
          start: 'top 88%',
          stagger: 0.09,
          y: 18,
        });
      }

      if (footerEl && footerGridRef.current) {
        animateStaggerGroup(footerGridRef.current.querySelectorAll('.footer-col'), {
          trigger: footerEl,
          start: 'top 88%',
          stagger: 0.09,
          y: 22,
        });
      }
    });

    return () => ctx.revert();
  }, []);

  return (
    <>
      {/* 13. CONTACT DETAILS LEFT, FORM RIGHT */}
      <section
        ref={contactSectionRef}
        id="contact"
        className="w-full bg-surface py-section-sm md:py-section-lg"
      >
        <div className="max-w-[1140px] mx-auto px-page-margin grid grid-cols-1 md:grid-cols-12 gap-gutter-xl items-start">
          <div ref={contactLeftRef} className="md:col-span-5 flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-gutter-xs">
              <p className="contact-reveal-item font-body text-label-sm uppercase text-accent-text">
                Contact Us
              </p>
              <h2
                ref={contactHeadingRef}
                className="font-headline text-display-lg-mobile md:text-display-lg uppercase text-on-surface"
              >
                <SplitWords text="Or Send The Form." />
              </h2>
              <p className="contact-reveal-item font-body text-body-md text-on-surface-variant">
                Reach out directly to schedule a free estimate in Calgary or nearby
                communities.
              </p>
            </div>

            <div className="flex flex-col gap-gutter-md">
              <div className="contact-reveal-item flex items-start gap-gutter-sm">
                <span
                  className="material-symbols-outlined text-xl text-accent-text mt-0.5"
                  aria-hidden="true"
                >
                  call
                </span>
                <div>
                  <p className="font-body text-label-sm uppercase text-on-surface-variant">
                    Phone
                  </p>
                  <a
                    href={CONTACT_INFO.phoneHref}
                    className="font-body text-title-md text-on-surface hover:text-accent-text transition-colors duration-state-change tabular-nums"
                  >
                    {CONTACT_INFO.phoneDisplay}
                  </a>
                </div>
              </div>
              <div className="contact-reveal-item flex items-start gap-gutter-sm">
                <span
                  className="material-symbols-outlined text-xl text-accent-text mt-0.5"
                  aria-hidden="true"
                >
                  mail
                </span>
                <div className="min-w-0">
                  <p className="font-body text-label-sm uppercase text-on-surface-variant">
                    Email
                  </p>
                  <a
                    href={CONTACT_INFO.emailHref}
                    className="font-body text-title-md text-on-surface hover:text-accent-text transition-colors duration-state-change break-all"
                  >
                    {CONTACT_INFO.email}
                  </a>
                </div>
              </div>
              <div className="contact-reveal-item flex items-start gap-gutter-sm">
                <span
                  className="material-symbols-outlined text-xl text-accent-text mt-0.5"
                  aria-hidden="true"
                >
                  location_on
                </span>
                <div>
                  <p className="font-body text-label-sm uppercase text-on-surface-variant">
                    Service Area
                  </p>
                  <a
                    href={NOVAIRE_MAPS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-body text-title-md text-on-surface hover:text-accent-text transition-colors duration-state-change"
                  >
                    Calgary, AB &amp; Nearby Communities
                  </a>
                </div>
              </div>
              <div className="contact-reveal-item flex items-start gap-gutter-sm">
                <span
                  className="material-symbols-outlined text-xl text-accent-text mt-0.5"
                  aria-hidden="true"
                >
                  share
                </span>
                <div>
                  <p className="font-body text-label-sm uppercase text-on-surface-variant mb-1.5">
                    Social
                  </p>
                  <div className="flex items-center gap-gutter-sm">
                    <a
                      href={CONTACT_INFO.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Novaire Property Services on Instagram"
                      title="Instagram"
                      className="btn-architectural w-10 h-10 border border-outline-variant bg-surface-cream text-on-surface hover:bg-primary hover:text-on-primary hover:border-primary flex items-center justify-center"
                    >
                      <InstagramLogo className="w-5 h-5" />
                    </a>
                    <a
                      href={CONTACT_INFO.facebookUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Novaire Property Services on Facebook"
                      title="Facebook"
                      className="btn-architectural w-10 h-10 border border-outline-variant bg-surface-cream text-on-surface hover:bg-primary hover:text-on-primary hover:border-primary flex items-center justify-center"
                    >
                      <FacebookLogo className="w-5 h-5" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div
            ref={contactFormWrapRef}
            className="md:col-span-7 bg-surface-cream border border-outline-variant p-gutter-md md:p-gutter-xl"
          >
            <form className="flex flex-col gap-gutter-md" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-body text-label-sm uppercase text-on-surface">
                    Full Name
                  </span>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => {
                      setFullName(e.target.value);
                      if (submittedInfo) setSubmittedInfo(null);
                    }}
                    placeholder="Your name"
                    className="w-full px-3 py-2.5 bg-surface border border-outline-variant text-on-surface placeholder-on-surface-variant rounded-none font-body text-body-md focus:border-primary focus:outline-none focus:ring-0"
                  />
                </label>
                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-body text-label-sm uppercase text-on-surface">
                    Phone
                  </span>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      if (submittedInfo) setSubmittedInfo(null);
                    }}
                    placeholder={CONTACT_INFO.phoneDisplay}
                    className="w-full px-3 py-2.5 bg-surface border border-outline-variant text-on-surface placeholder-on-surface-variant rounded-none font-body text-body-md focus:border-primary focus:outline-none focus:ring-0"
                  />
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-body text-label-sm uppercase text-on-surface">
                    Email
                  </span>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (submittedInfo) setSubmittedInfo(null);
                    }}
                    placeholder="you@example.com"
                    className="w-full px-3 py-2.5 bg-surface border border-outline-variant text-on-surface placeholder-on-surface-variant rounded-none font-body text-body-md focus:border-primary focus:outline-none focus:ring-0"
                  />
                </label>
                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-body text-label-sm uppercase text-on-surface">
                    Service Needed
                  </span>
                  <select
                    value={service}
                    onChange={(e) => setService(e.target.value as ServiceOption)}
                    className="w-full px-3 py-2.5 bg-surface border border-outline-variant text-on-surface rounded-none font-body text-body-md focus:border-primary focus:outline-none focus:ring-0"
                  >
                    <option value="Junk Removal">Junk Removal</option>
                    <option value="Landscaping">Landscaping</option>
                    <option value="Lawn Mowing">Lawn Mowing</option>
                    <option value="Winter Membership">Winter Membership</option>
                  </select>
                </label>
              </div>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-body text-label-sm uppercase text-on-surface">
                  Project Details
                </span>
                <textarea
                  rows={4}
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  placeholder="Describe what needs to be hauled or the property work needed..."
                  className="w-full px-3 py-2.5 bg-surface border border-outline-variant text-on-surface placeholder-on-surface-variant rounded-none font-body text-body-md focus:border-primary focus:outline-none focus:ring-0"
                />
              </label>

              <PhotoUploadField
                photos={photos}
                onChange={(next) => {
                  setPhotos(next);
                  if (submittedInfo) setSubmittedInfo(null);
                }}
                surfaceVariant="white"
              />

              {errorMsg && (
                <p
                  role="alert"
                  className="font-body text-body-sm text-error bg-surface p-gutter-sm border border-error"
                >
                  {errorMsg}
                </p>
              )}

              <button
                type="submit"
                className="btn-architectural w-full inline-flex items-center justify-center px-gutter-lg py-3 bg-accent text-on-accent hover:bg-accent-hover hover:text-on-accent-hover rounded-none uppercase cursor-pointer"
              >
                <span className="font-headline text-label-lg uppercase">
                  Request a Free Estimate
                </span>
              </button>

              {submittedInfo && (
                <div
                  id="contact-confirm"
                  role="status"
                  className="font-body text-body-sm text-on-surface bg-surface p-gutter-sm border border-outline-variant"
                >
                  Thank you. Your inquiry for{' '}
                  <strong>{submittedInfo.service}</strong>
                  {submittedInfo.photoCount > 0 && (
                    <>
                      {' '}
                      with{' '}
                      <strong className="tabular-nums">
                        {submittedInfo.photoCount}
                      </strong>{' '}
                      {submittedInfo.photoCount === 1 ? 'photo' : 'photos'} attached
                    </>
                  )}{' '}
                  has been recorded (Ref:{' '}
                  <span className="tabular-nums font-bold">{submittedInfo.ref}</span>).
                </div>
              )}
            </form>
          </div>
        </div>
      </section>

      {/* 14A. GOLD CALL-TO-ACTION BAR */}
      <section
        ref={ctaBarRef}
        aria-label="Call to Action"
        className="w-full bg-accent text-on-accent py-gutter-lg md:py-gutter-xl"
      >
        <div className="max-w-[1140px] mx-auto px-page-margin flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-md md:gap-gutter-lg">
          <div>
            <p className="cta-bar-item font-body text-label-sm uppercase">
              Ready To Clear Your Space?
            </p>
            <h2
              ref={ctaHeadingRef}
              className="font-headline text-headline-lg-mobile md:text-headline-lg uppercase"
            >
              <SplitWords text="Request a Free Estimate Today." />
            </h2>
          </div>
          <div className="cta-bar-item flex flex-wrap items-center gap-gutter-md w-full md:w-auto">
            <MagneticWrap strength={5}>
              <a
                href="#quote"
                className="btn-architectural inline-block px-gutter-lg py-3 bg-surface text-on-surface hover:bg-surface-cream font-headline text-label-lg uppercase rounded-none text-center whitespace-nowrap"
              >
                Request a Quote
              </a>
            </MagneticWrap>
            <MagneticWrap strength={5}>
              <a
                href={CONTACT_INFO.phoneHref}
                className="btn-architectural inline-block px-gutter-lg py-3 border-2 border-on-accent text-on-accent hover:bg-primary hover:text-on-primary hover:border-primary font-headline text-label-lg uppercase rounded-none text-center whitespace-nowrap tabular-nums"
              >
                {CONTACT_INFO.phoneDisplay}
              </a>
            </MagneticWrap>
          </div>
        </div>
      </section>

      {/* 14B. DARK FOREST GREEN FOOTER */}
      <footer ref={footerRef} className="w-full bg-primary-deep text-on-primary-deep py-section-sm">
        <div
          ref={footerGridRef}
          className="max-w-[1140px] mx-auto px-page-margin grid grid-cols-2 md:grid-cols-12 gap-gutter-lg md:gap-gutter-xl pb-gutter-xl border-b border-primary-muted/20"
        >
          <div className="footer-col col-span-2 md:col-span-4 flex flex-col gap-gutter-sm">
            <img
              src={IMAGES.logoWhite}
              alt="Novaire Property Services"
              referrerPolicy="no-referrer"
              className="h-12 md:h-14 w-auto object-contain mix-blend-screen self-start"
            />
            <p className="font-body text-body-sm text-primary-muted">
              Calgary junk removal, landscaping, lawn mowing, and winter memberships for
              residential and commercial properties.
            </p>
          </div>

          <div className="footer-col col-span-1 md:col-span-2 flex flex-col gap-gutter-xs">
            <p className="font-body text-label-sm uppercase text-accent mb-gutter-xs">
              Company
            </p>
            <a
              href="#home"
              className="font-body text-body-sm text-on-primary-deep hover:text-accent transition-colors duration-state-change"
            >
              Home
            </a>
            <a
              href="#about"
              className="font-body text-body-sm text-on-primary-deep hover:text-accent transition-colors duration-state-change"
            >
              About
            </a>
            <a
              href="#service-area"
              className="font-body text-body-sm text-on-primary-deep hover:text-accent transition-colors duration-state-change"
            >
              Service Area
            </a>
            <a
              href="#faq"
              className="font-body text-body-sm text-on-primary-deep hover:text-accent transition-colors duration-state-change"
            >
              FAQ
            </a>
          </div>

          <div className="footer-col col-span-1 md:col-span-3 flex flex-col gap-gutter-xs">
            <p className="font-body text-label-sm uppercase text-accent mb-gutter-xs">
              Services
            </p>
            <a
              href="#services"
              className="font-body text-body-sm text-on-primary-deep hover:text-accent transition-colors duration-state-change"
            >
              Junk Removal
            </a>
            <a
              href="#services"
              className="font-body text-body-sm text-on-primary-deep hover:text-accent transition-colors duration-state-change"
            >
              Landscaping
            </a>
            <a
              href="#services"
              className="font-body text-body-sm text-on-primary-deep hover:text-accent transition-colors duration-state-change"
            >
              Lawn Mowing
            </a>
            <a
              href="#services"
              className="font-body text-body-sm text-on-primary-deep hover:text-accent transition-colors duration-state-change"
            >
              Winter Memberships
            </a>
          </div>

          <div className="footer-col col-span-2 md:col-span-3 flex flex-col gap-gutter-xs">
            <p className="font-body text-label-sm uppercase text-accent mb-gutter-xs">
              Contact
            </p>
            <a
              href={CONTACT_INFO.phoneHref}
              className="font-body text-body-sm text-on-primary-deep hover:text-accent transition-colors duration-state-change tabular-nums"
            >
              {CONTACT_INFO.phoneDisplay}
            </a>
            <a
              href={CONTACT_INFO.emailHref}
              className="font-body text-body-sm text-on-primary-deep hover:text-accent transition-colors duration-state-change break-all"
            >
              {CONTACT_INFO.email}
            </a>
            <a
              href={NOVAIRE_MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-body text-body-sm text-on-primary-deep hover:text-accent transition-colors duration-state-change"
            >
              Calgary, AB (Google Maps)
            </a>
            <div className="flex items-center gap-gutter-sm pt-2">
              <a
                href={CONTACT_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Novaire Property Services on Instagram"
                title="Instagram"
                className="btn-architectural w-9 h-9 border border-primary-muted/30 text-on-primary-deep hover:border-accent hover:text-accent flex items-center justify-center"
              >
                <InstagramLogo className="w-4 h-4" />
              </a>
              <a
                href={CONTACT_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Novaire Property Services on Facebook"
                title="Facebook"
                className="btn-architectural w-9 h-9 border border-primary-muted/30 text-on-primary-deep hover:border-accent hover:text-accent flex items-center justify-center"
              >
                <FacebookLogo className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="max-w-[1140px] mx-auto px-page-margin pt-gutter-lg flex flex-col sm:flex-row gap-gutter-sm items-start sm:items-center justify-between">
          <div className="flex flex-col sm:flex-row sm:items-center gap-gutter-xs sm:gap-gutter-md">
            <p className="font-body text-body-sm text-primary-muted">
              © 2026 Novaire Property Services. All rights reserved.
            </p>
            <span className="hidden sm:inline text-primary-muted/50" aria-hidden="true">
              ·
            </span>
            <p className="font-body text-body-sm text-primary-muted">
              Calgary &amp; Surrounding Communities
            </p>
          </div>

          <a
            href="https://aurevanedigital.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-body text-body-sm text-primary-muted hover:text-accent transition-colors duration-state-change group whitespace-nowrap shrink-0"
          >
            <span>Developed by</span>
            <img
              src="/assets/aistudio/aurevane-icon_c85a41d0.png"
              alt="Aurevane Digital logo"
              className="h-5 w-5 object-contain shrink-0"
            />
            <span className="text-on-primary-deep group-hover:text-accent font-bold">
              Aurevane Digital
            </span>
          </a>
        </div>
      </footer>

      {/* MOBILE PINNED BOTTOM CALL & TEXT BAR */}
      <div className="fixed bottom-0 inset-x-0 z-50 bg-primary-deep border-t border-accent p-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] md:hidden">
        <div className="grid grid-cols-2 gap-2">
          <a
            href={CONTACT_INFO.phoneHref}
            aria-label={`Call Novaire Property Services at ${CONTACT_INFO.phoneDisplay}`}
            className="w-full py-3 px-2 bg-accent text-on-accent hover:bg-accent-hover flex items-center justify-center gap-gutter-xs rounded-none font-headline text-label-lg uppercase whitespace-nowrap transition-colors duration-state-change"
          >
            <span className="material-symbols-outlined text-lg" aria-hidden="true">
              call
            </span>
            <span>Call Now</span>
          </a>
          <a
            href={CONTACT_INFO.smsHref}
            aria-label={`Text Novaire Property Services at ${CONTACT_INFO.phoneDisplay}`}
            className="w-full py-3 px-2 bg-primary border border-accent text-on-primary hover:bg-accent hover:text-on-accent flex items-center justify-center gap-gutter-xs rounded-none font-headline text-label-lg uppercase whitespace-nowrap transition-colors duration-state-change"
          >
            <span className="material-symbols-outlined text-lg" aria-hidden="true">
              sms
            </span>
            <span>Text Us</span>
          </a>
        </div>
      </div>
    </>
  );
}
