import { useEffect, useState } from 'react';
import {
  AdvancedMarker,
  APIProvider,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useMap,
} from '@vis.gl/react-google-maps';
import {
  HAUL_ITEMS,
  IMAGES,
  NOVAIRE_LOCATION,
  NOVAIRE_MAPS_URL,
  SERVICE_AREA_DETAILS,
  SERVICE_AREA_VIEWPORTS,
} from '../data/novaireData';
import { ResilientImage } from './ResilientImage';

type AreaKey = 'calgary' | 'nearby';

const MAPS_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;

function MapCameraController({ selectedArea }: { selectedArea: AreaKey }) {
  const map = useMap();

  useEffect(() => {
    if (!map) return;
    const viewport = SERVICE_AREA_VIEWPORTS[selectedArea];
    map.panTo(viewport.center);
    map.setZoom(viewport.zoom);
  }, [map, selectedArea]);

  return null;
}

function NovaireLocationMarker() {
  const [infoOpen, setInfoOpen] = useState(true);
  const [markerRef, marker] = useAdvancedMarkerRef();

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={NOVAIRE_LOCATION}
        title="Novaire Property Services"
        onClick={() => setInfoOpen((prev) => !prev)}
      >
        <Pin
          background="#14281D"
          borderColor="#B68D40"
          glyphColor="#B68D40"
          scale={1.15}
        />
      </AdvancedMarker>
      {infoOpen && marker && (
        <InfoWindow
          anchor={marker}
          maxWidth={240}
          onCloseClick={() => setInfoOpen(false)}
        >
          <div className="p-1 text-on-surface font-body">
            <p className="font-headline text-sm uppercase font-bold text-primary">
              Novaire Property Services
            </p>
            <p className="text-xs text-on-surface-variant mt-0.5">
              Calgary &amp; Surrounding Communities
            </p>
            <a
              href={NOVAIRE_MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-bold uppercase text-accent-text hover:underline mt-2"
            >
              <span>Open in Google Maps</span>
              <span className="material-symbols-outlined text-xs" aria-hidden="true">
                open_in_new
              </span>
            </a>
          </div>
        </InfoWindow>
      )}
    </>
  );
}

export function ServiceAreaSection() {
  const [selectedArea, setSelectedArea] = useState<AreaKey>('calgary');

  return (
    <section
      id="service-area"
      className="w-full bg-surface-cream py-section-sm md:py-section-lg border-b border-outline-variant"
    >
      <div className="max-w-[1140px] mx-auto px-page-margin flex flex-col gap-gutter-lg md:gap-gutter-xl">
        <div className="text-center flex flex-col items-center gap-gutter-xs">
          <h2 className="font-headline text-display-lg-mobile md:text-display-lg uppercase text-on-surface">
            Calgary &amp; Nearby Communities.
            <br />
            <span className="text-accent-text">One Reliable Crew.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-lg md:gap-gutter-xl items-stretch">
          {/* Interactive Google Map Left */}
          <div className="md:col-span-6 flex flex-col border border-outline-variant bg-surface">
            <div className="flex-1 min-h-[300px] md:min-h-[380px] h-[340px] md:h-auto relative overflow-hidden">
              {MAPS_API_KEY ? (
                <APIProvider
                  apiKey={MAPS_API_KEY}
                  libraries={['marker']}
                  language="en"
                  region="CA"
                >
                  <GoogleMap
                    mapId="DEMO_MAP_ID"
                    defaultCenter={SERVICE_AREA_VIEWPORTS.calgary.center}
                    defaultZoom={SERVICE_AREA_VIEWPORTS.calgary.zoom}
                    gestureHandling="cooperative"
                    disableDefaultUI={false}
                    streetViewControl={false}
                    mapTypeControl={false}
                    internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
                    className="w-full h-full"
                  >
                    <MapCameraController selectedArea={selectedArea} />
                    <NovaireLocationMarker />
                  </GoogleMap>
                </APIProvider>
              ) : (
                <ResilientImage
                  src={IMAGES.calgaryServiceMap}
                  alt="Map of Calgary and nearby service communities"
                  className="w-full h-full object-cover"
                  fallbackLabel="Calgary Service Map"
                  fallbackIcon="map"
                />
              )}
            </div>
            <div className="bg-primary text-on-primary px-gutter-md py-gutter-sm flex flex-wrap items-center justify-between gap-gutter-sm">
              <span className="font-body text-label-sm uppercase">
                Calgary · Airdrie · Cochrane · Okotoks · Chestermere
              </span>
              <a
                href={NOVAIRE_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-body text-label-sm uppercase text-accent hover:text-on-primary transition-colors duration-state-change whitespace-nowrap shrink-0"
              >
                <span className="material-symbols-outlined text-base" aria-hidden="true">
                  location_on
                </span>
                <span>Google Maps</span>
              </a>
            </div>
          </div>

          {/* List of What We Haul Right */}
          <div className="md:col-span-6 bg-surface border border-outline-variant p-gutter-md md:p-gutter-lg flex flex-col justify-between gap-gutter-lg">
            <div className="flex flex-col gap-gutter-md">
              <div>
                <h3 className="font-headline text-headline-md uppercase text-on-surface mb-gutter-xs">
                  What We Haul
                </h3>
                <p className="font-body text-body-sm text-on-surface-variant">
                  From single bulky items to full property cleanouts across Calgary:
                </p>
              </div>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-gutter-md gap-y-gutter-sm">
                {HAUL_ITEMS.map((item) => (
                  <li key={item} className="flex items-center gap-gutter-xs">
                    <span
                      className="material-symbols-outlined text-base text-accent-text"
                      aria-hidden="true"
                    >
                      check
                    </span>
                    <span className="font-body text-body-md">{item}</span>
                  </li>
                ))}
              </ul>

              <div className="bg-surface-cream border border-outline-variant p-gutter-sm">
                <p className="font-body text-label-sm uppercase text-accent-text mb-1">
                  {SERVICE_AREA_DETAILS[selectedArea].label}
                </p>
                <p className="font-body text-body-sm text-on-surface-variant">
                  {SERVICE_AREA_DETAILS[selectedArea].summary}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm pt-gutter-sm border-t border-outline-variant">
              <button
                type="button"
                onClick={() => setSelectedArea('calgary')}
                className={`px-gutter-md py-2.5 text-center font-headline text-label-lg uppercase transition-colors duration-state-change cursor-pointer ${
                  selectedArea === 'calgary'
                    ? 'bg-primary text-on-primary hover:bg-primary-deep'
                    : 'border border-outline-variant text-on-surface hover:border-primary'
                }`}
              >
                All Calgary Quadrants
              </button>
              <button
                type="button"
                onClick={() => setSelectedArea('nearby')}
                className={`px-gutter-md py-2.5 text-center font-headline text-label-lg uppercase transition-colors duration-state-change cursor-pointer ${
                  selectedArea === 'nearby'
                    ? 'bg-primary text-on-primary hover:bg-primary-deep'
                    : 'border border-outline-variant text-on-surface hover:border-primary'
                }`}
              >
                Nearby Communities
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
