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
  NOVAIRE_LOCATION,
  NOVAIRE_MAPS_URL,
  SERVICE_AREA_VIEWPORTS,
} from '../data/novaireData';

export type AreaKey = 'calgary' | 'nearby';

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

interface InteractiveServiceMapProps {
  apiKey: string;
  selectedArea: AreaKey;
}

export default function InteractiveServiceMap({
  apiKey,
  selectedArea,
}: InteractiveServiceMapProps) {
  return (
    <APIProvider
      apiKey={apiKey}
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
  );
}
