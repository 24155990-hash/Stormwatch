import { useState } from 'react';
import {
  AdvancedMarker,
  AdvancedMarkerAnchorPoint,
} from '@vis.gl/react-google-maps';
import type { TrackPoint } from '../../types/cyclone';
import {
  formatCoord,
  formatDateTime,
  formatPressure,
  formatWind,
} from '../../utils/format';

interface TrackPointMarkerProps {
  point: TrackPoint;
}

export default function TrackPointMarker({ point }: TrackPointMarkerProps) {
  const [hovered, setHovered] = useState(false);

  return (
    <AdvancedMarker
      position={{ lat: point.lat, lng: point.lon }}
      anchorPoint={AdvancedMarkerAnchorPoint.CENTER}
      zIndex={hovered ? 40 : 5}
      clickable
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div style={{ position: 'relative' }}>
        <div
          style={{
            width: 10,
            height: 10,
            boxSizing: 'border-box',
            borderRadius: '50%',
            background: point.recorded ? '#1a73e8' : 'white',
            border: '2px solid #1a73e8',
          }}
        />
        {hovered && (
          <div
            style={{
              position: 'absolute',
              bottom: 18,
              left: '50%',
              transform: 'translateX(-50%)',
              width: 200,
              padding: '6px 8px',
              background: 'white',
              color: '#202124',
              borderRadius: 6,
              boxShadow: '0 2px 8px rgba(0,0,0,0.3)',
              fontSize: 12,
              lineHeight: 1.5,
            }}
          >
            <strong>{formatDateTime(point.time)}</strong>
            <div>{formatCoord(point.lat, point.lon)}</div>
            <div>Wind (IMD): {formatWind(point.windKt)}</div>
            <div>Pressure (IMD): {formatPressure(point.pressureMb)}</div>
            <div style={{ color: point.recorded ? '#137333' : '#b06000' }}>
              {point.recorded
                ? 'Recorded observation'
                : 'Estimated position (interpolated)'}
            </div>
          </div>
        )}
      </div>
    </AdvancedMarker>
  );
}