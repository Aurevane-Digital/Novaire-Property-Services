import { useEffect } from 'react';
import { IMAGES, MARQUEE_ITEMS, ServiceOption } from '../data/novaireData';

interface ServiceMarqueeProps {
  onSelectService: (service: ServiceOption) => void;
}

const TRACK_COPIES = [0, 1, 2];

export function ServiceMarquee({ onSelectService }: ServiceMarqueeProps) {
  useEffect(() => {
    const preloadUrls = [
      IMAGES.serviceJunkRemoval,
      IMAGES.serviceLandscaping,
      IMAGES.serviceLawnMowing,
      IMAGES.serviceWinterMemberships,
      IMAGES.aboutCrewHauling,
      IMAGES.calgaryServiceMap,
      IMAGES.jobInstagram1,
      IMAGES.jobInstagram2,
    ];

    preloadUrls.forEach((src) => {
      const img = new Image();
      img.referrerPolicy = 'no-referrer';
      img.decoding = 'async';
      img.src = src;
    });
  }, []);

  const handleItemClick = (service?: ServiceOption) => {
    if (service) {
      onSelectService(service);
    }
    const target = document.getElementById('services');
    target?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      aria-label="Service Categories"
      className="w-full bg-surface border-b border-outline-variant py-gutter-lg overflow-hidden"
    >
      <div className="flex flex-col items-center gap-gutter-md">
        <p className="font-body text-label-sm uppercase text-on-surface-variant text-center px-page-margin">
          Calgary Junk Removal &amp; Year-Round Property Care
        </p>
        <div className="w-full overflow-hidden">
          <div className="flex w-max animate-novaire-marquee transform-gpu">
            {[0, 1].map((dupIdx) => (
              <div
                key={dupIdx}
                className="flex items-center gap-gutter-xl pr-gutter-xl shrink-0 transform-gpu"
                aria-hidden={dupIdx === 1}
              >
                {TRACK_COPIES.map((copyIdx) =>
                  MARQUEE_ITEMS.map((item) => (
                    <button
                      key={`${dupIdx}-${copyIdx}-${item.label}`}
                      type="button"
                      tabIndex={dupIdx === 1 || copyIdx > 0 ? -1 : 0}
                      onClick={() => handleItemClick(item.service)}
                      className="flex items-center gap-gutter-xs text-on-surface hover:text-accent-text transition-colors duration-state-change shrink-0 cursor-pointer"
                    >
                      <span
                        className="material-symbols-outlined text-lg text-accent-text"
                        aria-hidden="true"
                      >
                        {item.icon}
                      </span>
                      <span className="font-headline text-headline-sm uppercase whitespace-nowrap">
                        {item.label}
                      </span>
                    </button>
                  ))
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
