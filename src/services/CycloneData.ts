import type { CycloneSummary, TrackPoint } from '../types/cyclone';

export async function loadCycloneIndex(): Promise<CycloneSummary[]> {
  const response = await fetch('/data/cyclones.json');
  if (!response.ok) {
    throw new Error(`Could not load cyclone index (HTTP ${response.status})`);
  }
  return response.json();
}

export async function loadTrack(id: string): Promise<TrackPoint[]> {
  const response = await fetch(`/data/tracks/${id}.json`);
  if (!response.ok) {
    throw new Error(`Could not load track ${id} (HTTP ${response.status})`);
  }
  return response.json();
}