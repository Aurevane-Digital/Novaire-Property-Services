import { FormEvent, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { CONTACT_INFO, QUOTE_CHECKLIST, ServiceOption } from '../data/novaireData';
import {
  animateClipReveal,
  animateSplitWords,
  animateStaggerGroup,
  gsap,
  MOTION_EASE,
  prefersReducedMotion,
} from '../motion/gsapConfig';
import { MagneticWrap } from './MagneticButton';
import { PhotoUploadField, UploadedPhoto } from './PhotoUploadField';
import { SplitWords } from './SplitWords';

interface QuoteSectionProps {
  selectedService: ServiceOption;
  onSelectService: (service: ServiceOption) => void;
}

export function QuoteSection({ selectedService, onSelectService }: QuoteSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const formCardRef = useRef<HTMLDivElement | null>(null);
  const formHeaderRef = useRef<HTMLDivElement | null>(null);
  const rightHeadlineRef = useRef<HTMLHeadingElement | null>(null);
  const rightCopyRef = useRef<HTMLDivElement | null>(null);
  const checklistRef = useRef<HTMLDivElement | null>(null);

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState<ServiceOption>(selectedService);
  const [photos, setPhotos] = useState<UploadedPhoto[]>([]);
  const [submittedInfo, setSubmittedInfo] = useState<{
    ref: string;
    service: ServiceOption;
    photoCount: number;
  } | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    setService(selectedService);
  }, [selectedService]);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      if (!prefersReducedMotion() && formCardRef.current) {
        gsap.fromTo(
          formCardRef.current,
          { y: 36, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            ease: MOTION_EASE.editorial,
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: section,
              start: 'top 82%',
              once: true,
            },
          }
        );
      }

      animateClipReveal(formHeaderRef.current, {
        trigger: section,
        start: 'top 82%',
        direction: 'left',
        duration: 0.8,
        delay: 0.12,
        innerScale: 1,
      });

      animateSplitWords(rightHeadlineRef.current, {
        trigger: section,
        start: 'top 80%',
        stagger: 0.045,
        duration: 0.72,
      });

      if (rightCopyRef.current) {
        animateStaggerGroup(rightCopyRef.current.querySelectorAll('.quote-fade-item'), {
          trigger: section,
          start: 'top 80%',
          stagger: 0.1,
          y: 18,
          delay: 0.08,
        });
      }

      if (checklistRef.current) {
        animateStaggerGroup(checklistRef.current.querySelectorAll('.quote-check-item'), {
          trigger: checklistRef.current,
          start: 'top 85%',
          stagger: 0.08,
          x: -14,
          y: 0,
        });
      }
    }, section);

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || !phone.trim()) {
      setErrorMsg('Please complete all required fields.');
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
    setEmail('');
    setPhone('');
  };

  return (
    <section
      ref={sectionRef}
      id="quote"
      className="w-full bg-primary text-on-primary py-section-sm md:py-section-lg"
    >
      <div className="max-w-[1140px] mx-auto px-page-margin grid grid-cols-1 md:grid-cols-12 gap-gutter-xl items-start">
        {/* Left: White Quote Form Card */}
        <div
          ref={formCardRef}
          className="md:col-span-5 bg-surface text-on-surface border border-outline-variant rounded-none"
        >
          <div
            ref={formHeaderRef}
            className="bg-accent text-on-accent px-gutter-lg py-gutter-md flex items-center gap-gutter-sm"
          >
            <span className="material-symbols-outlined text-xl" aria-hidden="true">
              assignment
            </span>
            <div>
              <p className="font-body text-label-sm uppercase">No-Obligation Estimate</p>
              <p className="font-headline text-headline-sm uppercase">Free On-Site Quote</p>
            </div>
          </div>

          <form
            className="p-gutter-md md:p-gutter-lg flex flex-col gap-gutter-md"
            onSubmit={handleSubmit}
          >
            <div>
              <h2 className="font-headline text-headline-md uppercase text-on-surface">
                Get a Free Quote
              </h2>
              <p className="font-body text-body-sm text-on-surface-variant">
                Tell us about your load or property job in Calgary.
              </p>
            </div>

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
                className="w-full px-3 py-2.5 bg-surface-cream border border-outline-variant text-on-surface placeholder-on-surface-variant rounded-none font-body text-body-md focus:border-primary focus:outline-none focus:ring-0"
              />
            </label>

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
                className="w-full px-3 py-2.5 bg-surface-cream border border-outline-variant text-on-surface placeholder-on-surface-variant rounded-none font-body text-body-md focus:border-primary focus:outline-none focus:ring-0"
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
                className="w-full px-3 py-2.5 bg-surface-cream border border-outline-variant text-on-surface placeholder-on-surface-variant rounded-none font-body text-body-md focus:border-primary focus:outline-none focus:ring-0"
              />
            </label>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-body text-label-sm uppercase text-on-surface">
                Service Needed
              </span>
              <select
                value={service}
                onChange={(e) => {
                  const val = e.target.value as ServiceOption;
                  setService(val);
                  onSelectService(val);
                }}
                className="w-full px-3 py-2.5 bg-surface-cream border border-outline-variant text-on-surface rounded-none font-body text-body-md focus:border-primary focus:outline-none focus:ring-0"
              >
                <option value="Junk Removal">Junk Removal</option>
                <option value="Landscaping">Landscaping</option>
                <option value="Lawn Mowing">Lawn Mowing</option>
                <option value="Winter Membership">Winter Membership</option>
              </select>
            </label>

            <PhotoUploadField
              photos={photos}
              onChange={(next) => {
                setPhotos(next);
                if (submittedInfo) setSubmittedInfo(null);
              }}
              surfaceVariant="cream"
            />

            {errorMsg && (
              <p
                role="alert"
                className="font-body text-body-sm text-error bg-surface-cream p-gutter-sm border border-error"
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
                id="quote-confirm"
                role="status"
                className="font-body text-body-sm text-on-surface bg-surface-cream p-gutter-sm border border-outline-variant"
              >
                Thank you. Your estimate request for{' '}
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

        {/* Right: Dark Panel */}
        <div ref={rightCopyRef} className="md:col-span-7 flex flex-col gap-gutter-lg md:pt-gutter-md">
          <div className="flex flex-col gap-gutter-sm">
            <p className="quote-fade-item font-body text-label-sm uppercase text-accent">
              Get a Free Quote
            </p>
            <h2
              ref={rightHeadlineRef}
              className="font-headline text-display-lg-mobile md:text-display-lg uppercase text-on-primary text-balance"
            >
              <SplitWords text="Tell Us What Needs to Go" />
            </h2>
            <p className="quote-fade-item font-body text-body-md md:text-body-lg text-on-primary-deep text-pretty max-w-prose">
              Whether it is a single bulky item, a full garage cleanout, or ongoing yard and
              snow care, Novaire Property Services gives you clear, upfront estimates for
              your Calgary property.
            </p>
          </div>

          <div
            ref={checklistRef}
            className="border border-primary-muted/30 bg-primary-deep p-gutter-md md:p-gutter-lg flex flex-col gap-gutter-sm"
          >
            {QUOTE_CHECKLIST.map((point) => (
              <div key={point} className="quote-check-item flex items-start gap-gutter-sm">
                <span
                  className="material-symbols-outlined text-lg text-accent shrink-0 mt-0.5"
                  aria-hidden="true"
                >
                  check_box
                </span>
                <p className="font-body text-body-md text-on-primary-deep">{point}</p>
              </div>
            ))}
          </div>

          <div className="quote-fade-item flex flex-wrap items-center gap-gutter-md">
            <MagneticWrap strength={5} className="w-full md:w-auto inline-block">
              <a
                href={CONTACT_INFO.phoneHref}
                className="btn-architectural w-full md:w-auto inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 border border-on-primary text-on-primary hover:bg-accent hover:text-on-accent hover:border-accent rounded-none uppercase whitespace-nowrap"
              >
                <span className="material-symbols-outlined text-lg" aria-hidden="true">
                  call
                </span>
                <span className="font-headline text-label-lg uppercase tabular-nums">
                  Call {CONTACT_INFO.phoneDisplay}
                </span>
              </a>
            </MagneticWrap>
          </div>
        </div>
      </div>
    </section>
  );
}
