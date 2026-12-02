import type { CycloneSummary, TrackPoint } from '../../types/cyclone';
import { formatDateTime, formatPressure, formatWind } from '../../utils/format';

interface DetailsPanelProps {
  cyclone: CycloneSummary;
  track: TrackPoint[] | null;
  onClose: () => void;
}

const rowStyle = { margin: '4px 0' };

export default function DetailsPanel({
  cyclone,
  track,
  onClose,
}: DetailsPanelProps) {
  const recordedCount = track ? track.filter((p) => p.recorded).length : 0;
  const estimatedCount = track ? track.length - recordedCount : 0;

  return (
    <aside
      style={{
        position: 'absolute',
        top: 64,
        left: 12,
        width: 290,
        maxHeight: 'calc(100% - 90px)',
        overflowY: 'auto',
        padding: 14,
        background: 'white',
        color: '#202124',
        borderRadius: 8,
        boxShadow: '0 2px 10px rgba(0,0,0,0.3)',
        fontSize: 13,
        lineHeight: 1.45,
        zIndex: 5,
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
        }}
      >
        <div>
          <h2 style={{ margin: 0, fontSize: 18 }}>{cyclone.name}</h2>
          <div style={{ color: '#5f6368' }}>{cyclone.season} season</div>
        </div>
        <button onClick={onClose} aria-label="Close details">
          Close
        </button>
      </div>

      {cyclone.trackType !== 'main' && (
        <p style={{ color: '#b06000' }}>
          Provisional data, still under quality check.
        </p>
      )}

      <div style={rowStyle}>
        <strong>First recorded:</strong> {formatDateTime(cyclone.startTime)}
      </div>
      <div style={rowStyle}>
        <strong>Last recorded:</strong> {formatDateTime(cyclone.endTime)}
      </div>
      <div style={rowStyle}>
        <strong>Max wind (IMD):</strong> {formatWind(cyclone.maxWindKt)}
      </div>
      <div style={rowStyle}>
        <strong>Min pressure (IMD):</strong>{' '}
        {formatPressure(cyclone.minPressureMb)}
      </div>

      <hr />

      {track === null ? (
        <div>Loading track...</div>
      ) : (
        <>
          <div style={rowStyle}>
            <strong>Track points:</strong> {track.length}
          </div>
          <div style={rowStyle}>Recorded observations: {recordedCount}</div>
          <div style={rowStyle}>Estimated positions: {estimatedCount}</div>
          <p style={{ color: '#5f6368' }}>
            Filled dots on the map are recorded observations. Hollow dots are
            estimated positions. Hover over a dot for details.
          </p>
        </>
      )}

      <p style={{ color: '#5f6368', fontSize: 11 }}>
        Wind and pressure are IMD values from NOAA IBTrACS. &quot;Not
        available&quot; means no value was reported.
      </p>
    </aside>
  );
}