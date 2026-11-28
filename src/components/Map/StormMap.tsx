import { APIProvider, Map } from '@vis.gl/react-google-maps';
import type { CycloneSummary } from '../../types/cyclone';
import CycloneMarker from './CycloneMarker';

const API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;

// Roughly the centre of the North Indian Ocean region (Arabian Sea + Bay of Bengal).
const INDIA_CENTER = { lat: 15, lng: 80 };

interface StormMapProps {
  cyclones: CycloneSummary[];
}

export default function StormMap({ cyclones }: StormMapProps) {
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
          <CycloneMarker key={cyclone.id} cyclone={cyclone} />
        ))}
      </Map>
    </APIProvider>
  );
}