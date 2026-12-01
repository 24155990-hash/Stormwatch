import { useState } from 'react';
import {
  AdvancedMarker,
  AdvancedMarkerAnchorPoint,
} from '@vis.gl/react-google-maps';
import type { CycloneSummary } from '../../types/cyclone';

const KT_TO_KMH = 1.852;

function formatWind(kt: number | null): string {
  if (kt === null) return 'Not available';
  return `${kt} kt (${Math.round(kt * KT_TO_KMH)} km/h)`;
}

function formatPressure(mb: number | null): string {
  if (mb === null) return 'Not available';
  return `${mb} mb`;
}

function formatDate(time: string): string {
  // Our times look like "2019-04-25 18:00:00" and are in UTC.
  const date = new Date(time.replace(' ', 'T') + 'Z');
  return (
    date.toLocaleDateString('en-GB', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      timeZone: 'UTC',
    }) + ' (UTC)'
  );
}

interface CycloneMarkerProps {
  cyclone: CycloneSummary;
}

export default function CycloneMarker({ cyclone }: CycloneMarkerProps) {
  const [hovered, setHovered] = useState(false);

  return (
      <AdvancedMarker
      position={{ lat: cyclone.startLat, lng: cyclone.startLon }}
      anchorPoint={AdvancedMarkerAnchorPoint.CENTER}
      zIndex={hovered ? 10 : 1}
      clickable
      onMouseEnter={() => {
        setHovered(true);
      }}
      onMouseLeave={() => setHovered(false)}
    >
      <div
        style={{ position: 'relative' }}
      >
        <div
          style={{
            width: 16,
            height: 16,
            borderRadius: '50%',
            background: '#d93025',
            border: '2px solid white',
            boxShadow: '0 1px 4px rgba(0,0,0,0.4)',
          }}
        />
        {hovered && (
          <div
            style={{
              position: 'absolute',
              bottom: 24,
              left: '50%',
              transform: 'translateX(-50%)',
              width: 220,
              padding: '8px 10px',
              background: 'white',
              color: '#202124',
              borderRadius: 6,
              boxShadow: '0 2px 8px rgba(0,0,0,0.3)',
              fontSize: 12,
              lineHeight: 1.5,
            }}
          >
            <strong style={{ fontSize: 14 }}>{cyclone.name}</strong>
            <div>Year: {cyclone.season}</div>
            <div>First recorded: {formatDate(cyclone.startTime)}</div>
            <div>Basin: North Indian Ocean</div>
            <div>Max wind (IMD): {formatWind(cyclone.maxWindKt)}</div>
            <div>Min pressure (IMD): {formatPressure(cyclone.minPressureMb)}</div>
            {cyclone.trackType !== 'main' && (
              <div style={{ color: '#b06000' }}>
                Provisional data, still under quality check
              </div>
            )}
          </div>
        )}
      </div>
    </AdvancedMarker>
  );
}