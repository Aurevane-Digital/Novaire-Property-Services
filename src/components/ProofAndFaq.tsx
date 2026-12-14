import { useLayoutEffect, useRef, useState } from 'react';
import {
  CONTACT_INFO,
  FAQ_ITEMS,
  IMAGES,
  NOVAIRE_MAPS_URL,
  REVIEW_CARDS,
} from '../data/novaireData';
import {
  animateClipReveal,
  animateSplitWords,
  animateStaggerGroup,
  gsap,
  prefersReducedMotion,
} from '../motion/gsapConfig';
import { ResilientImage } from './ResilientImage';
import { InstagramLogo } from './SocialIcons';
import { SplitWords } from './SplitWords';

export function ProofAndFaq() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const reviewsSectionRef = useRef<HTMLElement | null>(null);
  const reviewsHeadingRef = useRef<HTMLHeadingElement | null>(null);
  const reviewsHeaderWrapRef = useRef<HTMLDivElement | null>(null);
  const reviewsMarqueeWrapRef = useRef<HTMLDivElement | null>(null);

  const jobSectionRef = useRef<HTMLElement | null>(null);
  const jobHeadingRef = useRef<HTMLHeadingElement | null>(null);
  const jobHeaderWrapRef = useRef<HTMLDivElement | null>(null);
  const jobFrame1Ref = useRef<HTMLAnchorElement | null>(null);
  const jobFrame2Ref = useRef<HTMLAnchorElement | null>(null);
  const jobParallax1Ref = useRef<HTMLDivElement | null>(null);
  const jobParallax2Ref = useRef<HTMLDivElement | null>(null);

  const faqSectionRef = useRef<HTMLElement | null>(null);
  const faqHeadingRef = useRef<HTMLHeadingElement | null>(null);
  const faqListRef = useRef<HTMLDivElement | null>(null);

  useLayoutEffect(() => {
    const reviewsEl = reviewsSectionRef.current;
    const jobEl = jobSectionRef.current;
    const faqEl = faqSectionRef.current;

    const ctx = gsap.context(() => {
      if (reviewsEl) {
        animateSplitWords(reviewsHeadingRef.current, {
          trigger: reviewsEl,
          start: 'top 84%',
          stagger: 0.045,
        });

        if (reviewsHeaderWrapRef.current) {
          animateStaggerGroup(
            reviewsHeaderWrapRef.current.querySelectorAll('.reviews-fade-item'),
            {
              trigger: reviewsEl,
              start: 'top 84%',
              stagger: 0.08,
              y: 16,
            }
          );
        }

        if (reviewsMarqueeWrapRef.current) {
          animateStaggerGroup([reviewsMarqueeWrapRef.current], {
            trigger: reviewsMarqueeWrapRef.current,
            start: 'top 88%',
            y: 26,
            duration: 0.85,
          });
        }
      }

      if (jobEl) {
        animateSplitWords(jobHeadingRef.current, {
          trigger: jobEl,
          start: 'top 82%',
          stagger: 0.045,
        });

        if (jobHeaderWrapRef.current) {
          animateStaggerGroup(
            jobHeaderWrapRef.current.querySelectorAll('.job-fade-item'),
            {
              trigger: jobEl,
              start: 'top 82%',
              stagger: 0.08,
              y: 16,
            }
          );
        }

        animateClipReveal(jobFrame1Ref.current, {
          trigger: jobEl,
          start: 'top 78%',
          direction: 'up',
          duration: 1.0,
          innerScale: 1.12,
        });

        animateClipReveal(jobFrame2Ref.current, {
          trigger: jobEl,
          start: 'top 78%',
          direction: 'up',
          duration: 1.0,
          delay: 0.14,
          innerScale: 1.12,
        });

        if (!prefersReducedMotion() && jobParallax1Ref.current && jobParallax2Ref.current) {
          const mm = gsap.matchMedia();
          mm.add('(min-width: 768px)', () => {
            gsap.fromTo(
              jobParallax1Ref.current,
              { y: 12 },
              {
                y: -12,
                ease: 'none',
                scrollTrigger: {
                  trigger: jobEl,
                  start: 'top bottom',
                  end: 'bottom top',
                  scrub: 0.6,
                },
              }
            );
            gsap.fromTo(
              jobParallax2Ref.current,
              { y: -12 },
              {
                y: 12,
                ease: 'none',
                scrollTrigger: {
                  trigger: jobEl,
                  start: 'top bottom',
                  end: 'bottom top',
                  scrub: 0.6,
                },
              }
            );
          });
        }
      }

      if (faqEl) {
        animateSplitWords(faqHeadingRef.current, {
          trigger: faqEl,
          start: 'top 84%',
          stagger: 0.045,
        });

        if (faqListRef.current) {
          animateStaggerGroup(faqListRef.current.querySelectorAll('.faq-item'), {
            trigger: faqListRef.current,
            start: 'top 85%',
            stagger: 0.08,
            y: 22,
          });
        }
      }
    });

    return () => ctx.revert();
  }, []);

  const toggleFaq = (idx: number) => {
    setOpenFaqIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <>
      {/* 10. REVIEWS: CONTINUOUS MOVING VERIFIED GOOGLE REVIEWS */}
      <section
        ref={reviewsSectionRef}
        id="reviews"
        className="w-full bg-surface py-section-sm md:py-section-lg border-b border-outline-variant overflow-hidden"
      >
        <div
          ref={reviewsHeaderWrapRef}
          className="max-w-[1140px] mx-auto px-page-margin flex flex-col items-center gap-gutter-xs mb-gutter-lg md:mb-gutter-xl text-center"
        >
          <p className="reviews-fade-item font-body text-label-sm uppercase text-accent-text">
            Verified Google Reviews
          </p>
          <h2
            ref={reviewsHeadingRef}
            className="font-headline text-display-lg-mobile md:text-display-lg uppercase text-on-surface"
          >
            <SplitWords text="What Clients Say" />
          </h2>
          <p className="reviews-fade-item font-body text-body-sm text-on-surface-variant">
            Calgary &amp; Surrounding Communities ·{' '}
            <a
              href={NOVAIRE_MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent-text hover:underline font-bold"
            >
              Read Reviews on Google Maps
            </a>
          </p>
        </div>

        <div ref={reviewsMarqueeWrapRef} className="w-full overflow-hidden">
          <div className="flex w-max animate-novaire-reviews transform-gpu">
            {[0, 1].map((dupIdx) => (
              <div
                key={dupIdx}
                className="flex items-stretch gap-gutter-md md:gap-gutter-lg pr-gutter-md md:pr-gutter-lg shrink-0"
                aria-hidden={dupIdx === 1}
              >
                {REVIEW_CARDS.map((review) => (
                  <article
                    key={`${dupIdx}-${review.name}`}
                    className="card-elevate w-[310px] sm:w-[350px] md:w-[380px] shrink-0 bg-surface-cream border border-outline-variant rounded-none p-gutter-md md:p-gutter-lg flex flex-col justify-between gap-gutter-md"
                  >
                    <div className="flex flex-col gap-gutter-sm">
                      <div className="flex items-center justify-between gap-gutter-sm">
                        <div
                          role="img"
                          aria-label="5 out of 5 stars"
                          className="flex items-center gap-0.5 text-accent"
                        >
                          {[0, 1, 2, 3, 4].map((starIdx) => (
                            <svg
                              key={starIdx}
                              viewBox="0 0 24 24"
                              fill="currentColor"
                              className="w-4 h-4"
                              aria-hidden="true"
                            >
                              <path d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                            </svg>
                          ))}
                        </div>
                        <span className="font-body text-label-sm uppercase text-on-surface-variant">
                          {review.category}
                        </span>
                      </div>
                      <p className="font-body text-body-md text-on-surface-variant">
                        &ldquo;{review.quote}&rdquo;
                      </p>
                    </div>

                    <div className="pt-gutter-sm border-t border-outline-variant flex items-center justify-between gap-gutter-sm">
                      <div>
                        <p className="font-body text-title-md text-on-surface">
                          {review.name}
                        </p>
                        <p className="font-body text-body-sm text-on-surface-variant">
                          Google Review
                        </p>
                      </div>
                      <span
                        className="material-symbols-outlined text-base text-accent-text shrink-0"
                        aria-hidden="true"
                      >
                        verified
                      </span>
                    </div>
                  </article>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 11. "ON THE JOB": TWO TALL PHOTO PLACEHOLDERS LINKING TO INSTAGRAM */}
      <section
        ref={jobSectionRef}
        id="on-the-job"
        className="w-full bg-surface py-section-sm md:py-section-lg border-b border-outline-variant"
      >
        <div className="max-w-[1140px] mx-auto px-page-margin flex flex-col items-center gap-gutter-lg md:gap-gutter-xl">
          <div
            ref={jobHeaderWrapRef}
            className="text-center flex flex-col items-center gap-gutter-xs"
          >
            <p className="job-fade-item font-body text-label-sm uppercase text-on-surface-variant">
              Follow The Work
            </p>
            <h2
              ref={jobHeadingRef}
              className="font-headline text-display-lg-mobile md:text-display-lg uppercase text-on-surface"
            >
              <SplitWords text="On The Job." />
              <br />
              <span className="text-accent-text">
                <SplitWords text="On Instagram." />
              </span>
            </h2>
            <p className="job-fade-item font-body text-body-sm text-on-surface-variant">
              Property care across Calgary ·{' '}
              <a
                href={CONTACT_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent-text hover:underline font-bold"
              >
                {CONTACT_INFO.instagramHandle}
              </a>
            </p>
          </div>

          <div className="grid grid-cols-2 gap-gutter-sm md:gap-gutter-lg max-w-2xl w-full">
            <div ref={jobParallax1Ref} className="will-change-transform">
              <a
                ref={jobFrame1Ref}
                href={CONTACT_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="View Novaire Property Services on Instagram"
                className="group relative aspect-[3/4] overflow-hidden border border-outline-variant bg-surface-cream block"
              >
                <ResilientImage
                  src={IMAGES.jobInstagram1}
                  alt="Novaire crew member loading yard waste in Calgary"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                  fallbackLabel="On The Job · Calgary"
                  fallbackIcon="photo_camera"
                />
                <div className="absolute top-2 right-2 md:top-3 md:right-3 bg-primary text-on-primary p-2 flex items-center justify-center group-hover:bg-accent group-hover:text-on-accent transition-colors duration-state-change">
                  <InstagramLogo className="w-5 h-5" />
                </div>
              </a>
            </div>

            <div ref={jobParallax2Ref} className="will-change-transform">
              <a
                ref={jobFrame2Ref}
                href={CONTACT_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="View Novaire Property Services on Instagram"
                className="group relative aspect-[3/4] overflow-hidden border border-outline-variant bg-surface-cream block"
              >
                <ResilientImage
                  src={IMAGES.jobInstagram2}
                  alt="Cleared Calgary residential patio and driveway"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                  fallbackLabel="Cleared Residential Patio"
                  fallbackIcon="photo_camera"
                />
                <div className="absolute top-2 right-2 md:top-3 md:right-3 bg-primary text-on-primary p-2 flex items-center justify-center group-hover:bg-accent group-hover:text-on-accent transition-colors duration-state-change">
                  <InstagramLogo className="w-5 h-5" />
                </div>
              </a>
            </div>
          </div>

          <p className="font-body text-body-sm text-on-surface-variant text-center -mt-gutter-sm">
            Example imagery
          </p>
        </div>
      </section>

      {/* 12. INTERACTIVE ANIMATED FAQ ACCORDION */}
      <section
        ref={faqSectionRef}
        id="faq"
        className="w-full bg-surface-cream py-section-sm md:py-section-lg border-b border-outline-variant"
      >
        <div className="max-w-[780px] mx-auto px-page-margin flex flex-col gap-gutter-lg md:gap-gutter-xl">
          <div className="text-center">
            <h2
              ref={faqHeadingRef}
              className="font-headline text-display-lg-mobile md:text-display-lg uppercase text-on-surface"
            >
              <SplitWords text="Questions, Answered." />
            </h2>
          </div>

          <div
            ref={faqListRef}
            className="flex flex-col divide-y divide-outline-variant border-y border-outline-variant"
          >
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaqIndex === idx;
              const panelId = `faq-panel-${idx}`;
              const triggerId = `faq-trigger-${idx}`;

              return (
                <article key={item.question} className="faq-item">
                  <h3>
                    <button
                      id={triggerId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleFaq(idx)}
                      className="w-full py-gutter-md md:py-gutter-lg flex items-center justify-between gap-gutter-md text-left cursor-pointer group"
                    >
                      <span className="font-headline text-headline-sm uppercase text-on-surface group-hover:text-accent-text transition-colors duration-state-change">
                        {item.question}
                      </span>
                      <span
                        className={`material-symbols-outlined text-xl text-accent-text shrink-0 transition-transform duration-300 ease-out ${
                          isOpen ? 'rotate-180' : 'rotate-0'
                        }`}
                        aria-hidden="true"
                      >
                        expand_more
                      </span>
                    </button>
                  </h3>
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={triggerId}
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                      isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="font-body text-body-md text-on-surface-variant pb-gutter-md md:pb-gutter-lg">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
