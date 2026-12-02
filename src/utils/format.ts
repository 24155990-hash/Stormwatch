const KT_TO_KMH = 1.852;

export function formatWind(kt: number | null): string {
  if (kt === null) return 'Not available';
  return `${kt} kt (${Math.round(kt * KT_TO_KMH)} km/h)`;
}

export function formatPressure(mb: number | null): string {
  if (mb === null) return 'Not available';
  return `${mb} mb`;
}

function toDate(time: string): Date {
  return new Date(time.replace(' ', 'T') + 'Z');
}

export function formatDate(time: string): string {
  return (
    toDate(time).toLocaleDateString('en-GB', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      timeZone: 'UTC',
    }) + ' (UTC)'
  );
}

export function formatDateTime(time: string): string {
  return (
    toDate(time).toLocaleString('en-GB', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
      timeZone: 'UTC',
    }) + ' UTC'
  );
}

export function formatCoord(lat: number, lon: number): string {
  return `${lat.toFixed(1)}\u00b0N, ${lon.toFixed(1)}\u00b0E`;
}