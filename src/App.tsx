import { useEffect, useState } from 'react';
import StormMap from './components/Map/StormMap';
import { loadCycloneIndex } from './services/CycloneData';
import type { CycloneSummary } from './types/cyclone';

export default function App() {
  const [cyclones, setCyclones] = useState<CycloneSummary[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadCycloneIndex()
      .then(setCyclones)
      .catch((err: Error) => setError(err.message));
  }, []);

  return (
    <div style={{ height: '100vh', width: '100%' }}>
      {error ? <p>{error}</p> : <StormMap {...({ cyclones } as any)} />}
    </div>
  );
}