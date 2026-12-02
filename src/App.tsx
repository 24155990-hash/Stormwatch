import { useEffect, useState } from 'react';
import StormMap from './components/Map/StormMap';
import DetailsPanel from './components/Sidebar/DetailsPanel';
import { loadCycloneIndex, loadTrack } from './services/cycloneData';
import type { CycloneSummary, TrackPoint } from './types/cyclone';

export default function App() {
  const [cyclones, setCyclones] = useState<CycloneSummary[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [loaded, setLoaded] = useState<{
    id: string;
    points: TrackPoint[];
  } | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadCycloneIndex()
      .then(setCyclones)
      .catch((err: Error) => setError(err.message));
  }, []);

  useEffect(() => {
    if (selectedId === null) return;
    let cancelled = false;
    loadTrack(selectedId)
      .then((points) => {
        if (!cancelled) setLoaded({ id: selectedId, points });
      })
      .catch((err: Error) => {
        if (!cancelled) setError(err.message);
      });
    return () => {
      cancelled = true;
    };
  }, [selectedId]);

  const handleSelect = (id: string) => {
    setError(null);
    setSelectedId(id);
  };

  const selected = cyclones.find((c) => c.id === selectedId) ?? null;
  const track =
    loaded !== null && loaded.id === selectedId ? loaded.points : null;

  return (
    <div style={{ position: 'relative', height: '100vh', width: '100%' }}>
      <StormMap
        cyclones={cyclones}
        selectedId={selectedId}
        track={track}
        onSelect={handleSelect}
      />

      {selected && (
        <DetailsPanel
          cyclone={selected}
          track={track}
          onClose={() => setSelectedId(null)}
        />
      )}

      {error && (
        <div
          style={{
            position: 'absolute',
            top: 12,
            left: '50%',
            transform: 'translateX(-50%)',
            padding: '8px 14px',
            background: '#fce8e6',
            color: '#a50e0e',
            borderRadius: 6,
            zIndex: 10,
          }}
        >
          {error}
        </div>
      )}
    </div>
  );
}