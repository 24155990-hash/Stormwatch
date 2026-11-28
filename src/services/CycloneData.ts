import type { CycloneSummary } from '../types/cyclone';

// Loads the small index file: one entry per cyclone.
export async function loadCycloneIndex(): Promise<CycloneSummary[]> {
  const response = await fetch('/data/cyclones.json');
  if (!response.ok) {
    throw new Error(`Could not load cyclone index (HTTP ${response.status})`);
  }
  return response.json();
}