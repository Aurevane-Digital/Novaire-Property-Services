import {
  CONTACT_INFO,
  FAQ_ITEMS,
  IMAGES,
  NOVAIRE_MAPS_URL,
  REVIEW_CARDS,
} from '../data/novaireData';
import { ResilientImage } from './ResilientImage';
import { InstagramLogo } from './SocialIcons';

export function ProofAndFaq() {
  return (
    <>
      {/* 10. REVIEWS: CONTINUOUS MOVING VERIFIED GOOGLE REVIEWS */}
      <section
        id="reviews"
        className="w-full bg-surface py-section-sm md:py-section-lg border-b border-outline-variant overflow-hidden"
      >
        <div className="max-w-[1140px] mx-auto px-page-margin flex flex-col items-center gap-gutter-xs mb-gutter-lg md:mb-gutter-xl text-center">
          <p className="font-body text-label-sm uppercase text-accent-text">
            Verified Google Reviews
          </p>
          <h2 className="font-headline text-display-lg-mobile md:text-display-lg uppercase text-on-surface">
            What Clients Say
          </h2>
          <p className="font-body text-body-sm text-on-surface-variant">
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

        <div className="w-full overflow-hidden">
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
                    className="w-[310px] sm:w-[350px] md:w-[380px] shrink-0 bg-surface-cream border border-outline-variant rounded-none p-gutter-md md:p-gutter-lg flex flex-col justify-between gap-gutter-md"
                  >
                    <div className="flex flex-col gap-gutter-sm">
                      <div className="flex items-center justify-between gap-gutter-sm">
                        <div
                          role="img"
                          aria-label="5 out of 5 stars"
                          className="flex items-center gap-0.5 text-accent"
                        >
                          {[0, 1, 2, 3, 4].map((starIdx) => (
                            <span
                              key={starIdx}
                              className="material-symbols-outlined text-base"
                              aria-hidden="true"
                            >
                              star
                            </span>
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
                          Google Review · {review.timeframe}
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
        id="on-the-job"
        className="w-full bg-surface py-section-sm md:py-section-lg border-b border-outline-variant"
      >
        <div className="max-w-[1140px] mx-auto px-page-margin flex flex-col items-center gap-gutter-lg md:gap-gutter-xl">
          <div className="text-center flex flex-col items-center gap-gutter-xs">
            <p className="font-body text-label-sm uppercase text-on-surface-variant">
              Follow The Work
            </p>
            <h2 className="font-headline text-display-lg-mobile md:text-display-lg uppercase text-on-surface">
              On The Job.
              <br />
              <span className="text-accent-text">On Instagram.</span>
            </h2>
            <p className="font-body text-body-sm text-on-surface-variant">
              Recent cleanouts and property care across Calgary ·{' '}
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
            <a
              href={CONTACT_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="View Novaire Property Services on Instagram"
              className="group relative aspect-[3/4] overflow-hidden border border-outline-variant bg-surface-cream block"
            >
              <ResilientImage
                src={IMAGES.jobInstagram1}
                alt="Novaire crew member loading yard waste in Calgary"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-surface-enter"
                fallbackLabel="On The Job · Calgary"
                fallbackIcon="photo_camera"
              />
              <div className="absolute top-2 right-2 md:top-3 md:right-3 bg-primary text-on-primary p-2 flex items-center justify-center group-hover:bg-accent group-hover:text-on-accent transition-colors duration-state-change">
                <InstagramLogo className="w-5 h-5" />
              </div>
            </a>

            <a
              href={CONTACT_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="View Novaire Property Services on Instagram"
              className="group relative aspect-[3/4] overflow-hidden border border-outline-variant bg-surface-cream block"
            >
              <ResilientImage
                src={IMAGES.jobInstagram2}
                alt="Cleared Calgary residential patio and driveway"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-surface-enter"
                fallbackLabel="Cleared Residential Patio"
                fallbackIcon="photo_camera"
              />
              <div className="absolute top-2 right-2 md:top-3 md:right-3 bg-primary text-on-primary p-2 flex items-center justify-center group-hover:bg-accent group-hover:text-on-accent transition-colors duration-state-change">
                <InstagramLogo className="w-5 h-5" />
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* 12. FAQ LIST ABOUT JUNK REMOVAL */}
      <section
        id="faq"
        className="w-full bg-surface-cream py-section-sm md:py-section-lg border-b border-outline-variant"
      >
        <div className="max-w-[780px] mx-auto px-page-margin flex flex-col gap-gutter-lg md:gap-gutter-xl">
          <div className="text-center">
            <h2 className="font-headline text-display-lg-mobile md:text-display-lg uppercase text-on-surface">
              Questions, Answered.
            </h2>
          </div>

          <div className="flex flex-col divide-y divide-outline-variant border-y border-outline-variant">
            {FAQ_ITEMS.map((item) => (
              <article
                key={item.question}
                className="py-gutter-md md:py-gutter-lg flex flex-col gap-gutter-xs"
              >
                <h3 className="font-headline text-headline-sm uppercase text-on-surface">
                  {item.question}
                </h3>
                <p className="font-body text-body-md text-on-surface-variant">
                  {item.answer}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
