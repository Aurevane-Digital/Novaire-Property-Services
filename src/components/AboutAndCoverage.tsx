import { CORE_HIGHLIGHTS, COVERAGE_CARDS, IMAGES } from '../data/novaireData';
import { ResilientImage } from './ResilientImage';

export function AboutAndCoverage() {
  return (
    <>
      {/* 4. ABOUT: "CALGARY JUNK REMOVAL. DONE RIGHT." TEXT LEFT, PHOTO RIGHT */}
      <section id="about" className="w-full bg-surface py-section-sm md:py-section-lg">
        <div className="max-w-[1140px] mx-auto px-page-margin grid grid-cols-1 md:grid-cols-12 gap-gutter-xl items-center">
          <div className="md:col-span-6 flex flex-col gap-gutter-md items-start">
            <p className="font-body text-label-sm uppercase text-accent-text">About Novaire</p>
            <h2 className="font-headline text-display-lg-mobile md:text-display-lg uppercase text-on-surface text-balance">
              Calgary Junk Removal. Done Right.
            </h2>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              Novaire Property Services helps Calgary homeowners, landlords, and businesses
              reclaim their space without the hassle. We start with straightforward junk
              removal—from single appliances to full property cleanouts—and back it up with
              year-round landscaping, lawn mowing, and winter memberships.
            </p>
            <ul className="flex flex-col gap-gutter-sm">
              <li className="flex items-center gap-gutter-sm">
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
              <li className="flex items-center gap-gutter-sm">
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
              <li className="flex items-center gap-gutter-sm">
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
            <a
              href="#services"
              className="inline-flex items-center justify-center px-gutter-lg py-3 bg-accent text-on-accent hover:bg-accent-hover hover:text-on-accent-hover rounded-none uppercase transition-colors duration-state-change whitespace-nowrap"
            >
              <span className="font-headline text-label-lg uppercase">Explore Services</span>
            </a>
          </div>

          <div className="md:col-span-6">
            <div className="aspect-[4/3] w-full overflow-hidden border border-outline-variant bg-surface-cream">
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
      </section>

      {/* 5. THREE CARDS: CALGARY, NEARBY COMMUNITIES, FREE QUOTES */}
      <section
        aria-label="Coverage and Estimates"
        className="w-full bg-surface-cream py-section-sm border-y border-outline-variant"
      >
        <div className="max-w-[1140px] mx-auto px-page-margin grid grid-cols-1 md:grid-cols-3 gap-gutter-md md:gap-gutter-lg items-stretch">
          {COVERAGE_CARDS.map((card) => (
            <article
              key={card.title}
              className="bg-surface border border-outline-variant rounded-none p-gutter-lg flex flex-col justify-between gap-gutter-md h-full"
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
                <span className="material-symbols-outlined text-base" aria-hidden="true">
                  arrow_forward
                </span>
              </a>
            </article>
          ))}
        </div>
      </section>

      {/* 6. DARK BAND WITH THREE LARGE HIGHLIGHTS */}
      <section
        aria-label="Core Highlights"
        className="w-full bg-primary text-on-primary py-section-sm"
      >
        <div className="max-w-[1140px] mx-auto px-page-margin grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-primary-muted/25 text-center">
          {CORE_HIGHLIGHTS.map((item) => (
            <div
              key={item.title}
              className="px-gutter-lg py-gutter-md md:py-gutter-sm flex flex-col items-center gap-gutter-xs"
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
