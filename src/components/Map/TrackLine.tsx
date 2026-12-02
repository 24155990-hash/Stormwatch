import { useEffect } from 'react';
import { useMap } from '@vis.gl/react-google-maps';

interface TrackLineProps {
  path: google.maps.LatLngLiteral[];
}

export default function TrackLine({ path }: TrackLineProps) {
  const map = useMap();

  useEffect(() => {
    if (!map || path.length === 0) return;

    const line = new google.maps.Polyline({
      path,
      strokeColor: '#1a73e8',
      strokeOpacity: 0.9,
      strokeWeight: 3,
      map,
    });

    const bounds = new google.maps.LatLngBounds();
    path.forEach((position) => bounds.extend(position));
    map.fitBounds(bounds, 80);

    return () => line.setMap(null);
  }, [map, path]);

  return null;
}