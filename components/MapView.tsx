'use client';

import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import type { AVLocation } from '@/lib/types';

// Fix for default marker icons in Next.js
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Create custom colored markers
const createCustomIcon = (color: string) => {
  return L.divIcon({
    className: 'custom-marker',
    html: `
      <div style="
        background-color: ${color};
        width: 24px;
        height: 24px;
        border-radius: 50%;
        border: 3px solid white;
        box-shadow: 0 2px 8px rgba(0,0,0,0.4);
      "></div>
    `,
    iconSize: [24, 24],
    iconAnchor: [12, 12],
    popupAnchor: [0, -12],
  });
};

const statusColors = {
  operational: '#22c55e', // green
  testing: '#eab308', // yellow
  planned: '#3b82f6', // blue
  suspended: '#ef4444', // red
};

interface MapViewProps {
  locations: AVLocation[];
}

export default function MapView({ locations }: MapViewProps) {
  return (
    <MapContainer
      center={[30, 0]}
      zoom={2}
      style={{ height: '100%', width: '100%' }}
      scrollWheelZoom={true}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      
      {locations.map((location) => (
        <Marker
          key={location.id}
          position={[location.latitude, location.longitude]}
          icon={createCustomIcon(statusColors[location.status])}
        >
          <Popup>
            <div className="text-sm">
              <h3 className="font-bold text-base mb-2">
                {location.city}, {location.country}
              </h3>
              
              <div className="space-y-1 mb-2">
                <p>
                  <span className="font-semibold">Status:</span>{' '}
                  <span className="capitalize">{location.status}</span>
                </p>
                
                {location.companies && location.companies.length > 0 && (
                  <p>
                    <span className="font-semibold">Companies:</span>{' '}
                    {location.companies.join(', ')}
                  </p>
                )}
                
                {location.launch_date && (
                  <p>
                    <span className="font-semibold">Launch:</span>{' '}
                    {new Date(location.launch_date).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                    })}
                  </p>
                )}
              </div>
              
              {location.notes && (
                <p className="text-xs text-gray-600 border-t pt-2 mt-2">
                  {location.notes}
                </p>
              )}
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
