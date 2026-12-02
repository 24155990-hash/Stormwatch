import { useState } from 'react';
import {
  AdvancedMarker,
  AdvancedMarkerAnchorPoint,
} from '@vis.gl/react-google-maps';
import type { CycloneSummary } from '../../types/cyclone';
import { formatDate, formatPressure, formatWind } from '../../utils/format';

interface CycloneMarkerProps {
  cyclone: CycloneSummary;
  selected: boolean;
  onSelect: (id: string) => void;
}

export default function CycloneMarker({
  cyclone,
  selected,
  onSelect,
}: CycloneMarkerProps) {
  const [hovered, setHovered] = useState(false);

  return (
    <AdvancedMarker
      position={{ lat: cyclone.startLat, lng: cyclone.startLon }}
      anchorPoint={AdvancedMarkerAnchorPoint.CENTER}
      zIndex={hovered ? 30 : selected ? 10 : 1}
      clickable
      onClick={() => onSelect(cyclone.id)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div style={{ position: 'relative' }}>
        <div
          style={{
            width: selected ? 20 : 16,
            height: selected ? 20 : 16,
            borderRadius: '50%',
            background: selected ? '#b31412' : '#d93025',
            border: '2px solid white',
            boxShadow: '0 1px 4px rgba(0,0,0,0.4)',
            cursor: 'pointer',
          }}
        />
        {hovered && (
          <div
            style={{
              position: 'absolute',
              bottom: 28,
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
            <div style={{ color: '#5f6368', marginTop: 4 }}>
              Click to show the track
            </div>
          </div>
        )}
      </div>
    </AdvancedMarker>
  );
}