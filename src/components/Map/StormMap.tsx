import { useMemo } from 'react';
import { APIProvider, Map } from '@vis.gl/react-google-maps';
import type { CycloneSummary, TrackPoint } from '../../types/cyclone';
import CycloneMarker from './CycloneMarker';
import TrackLine from './TrackLine';
import TrackPointMarker from './TrackPointMarker';

const API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;

const INDIA_CENTER = { lat: 15, lng: 80 };

interface StormMapProps {
  cyclones: CycloneSummary[];
  selectedId: string | null;
  track: TrackPoint[] | null;
  onSelect: (id: string) => void;
}

export default function StormMap({
  cyclones,
  selectedId,
  track,
  onSelect,
}: StormMapProps) {
  const path = useMemo(
    () => (track ?? []).map((p) => ({ lat: p.lat, lng: p.lon })),
    [track],
  );

  if (!API_KEY) {
    return <p>Missing VITE_GOOGLE_MAPS_API_KEY. Check your .env.local file.</p>;
  }

  return (
    <APIProvider apiKey={API_KEY}>
      <Map
        defaultCenter={INDIA_CENTER}
        defaultZoom={5}
        mapId="DEMO_MAP_ID"
        gestureHandling="greedy"
        style={{ width: '100%', height: '100%' }}
      >
        {cyclones.map((cyclone) => (
          <CycloneMarker
            key={cyclone.id}
            cyclone={cyclone}
            selected={cyclone.id === selectedId}
            onSelect={onSelect}
          />
        ))}

        {track && (
          <>
            <TrackLine path={path} />
            {track.map((point, index) => (
              <TrackPointMarker key={`${point.time}-${index}`} point={point} />
            ))}
          </>
        )}
      </Map>
    </APIProvider>
  );
}