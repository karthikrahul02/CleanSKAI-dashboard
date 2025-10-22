import { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { delhiZones } from '../data/mockData';

export default function PollutionMap() {
  const mapRef = useRef<L.Map | null>(null);
  const mapContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) return;

    const map = L.map(mapContainerRef.current).setView([28.6139, 77.2090], 11);
    mapRef.current = map;

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors',
      maxZoom: 18,
    }).addTo(map);

    delhiZones.forEach(zone => {
      const circleColor = zone.color;
      const radius = zone.aqi * 30;

      L.circle([zone.lat, zone.lng], {
        color: circleColor,
        fillColor: circleColor,
        fillOpacity: 0.4,
        radius: radius,
        weight: 2,
      })
        .bindPopup(`
          <div style="text-align: center; padding: 8px;">
            <strong style="font-size: 16px; color: ${circleColor};">${zone.name}</strong><br/>
            <span style="font-size: 24px; font-weight: bold; color: ${circleColor};">${zone.aqi}</span><br/>
            <span style="font-size: 12px; color: #666;">${zone.category}</span>
          </div>
        `)
        .addTo(map);

      L.marker([zone.lat, zone.lng], {
        icon: L.divIcon({
          className: 'custom-div-icon',
          html: `<div style="
            background-color: ${circleColor};
            color: white;
            border-radius: 50%;
            width: 40px;
            height: 40px;
            display: flex;
            align-items: center;
            justify-content: center;
            font-weight: bold;
            font-size: 14px;
            border: 3px solid white;
            box-shadow: 0 2px 8px rgba(0,0,0,0.3);
          ">${zone.aqi}</div>`,
          iconSize: [40, 40],
          iconAnchor: [20, 20],
        }),
      })
        .bindPopup(`
          <div style="text-align: center; padding: 8px;">
            <strong style="font-size: 16px; color: ${circleColor};">${zone.name}</strong><br/>
            <span style="font-size: 24px; font-weight: bold; color: ${circleColor};">${zone.aqi}</span><br/>
            <span style="font-size: 12px; color: #666;">${zone.category}</span>
          </div>
        `)
        .addTo(map);
    });

    return () => {
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, []);

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 h-full">
      <h2 className="text-2xl font-bold text-gray-900 mb-4">Delhi NCR Pollution Heat Map</h2>
      <div
        ref={mapContainerRef}
        className="w-full rounded-lg overflow-hidden border-2 border-gray-200"
        style={{ height: '500px' }}
      />
      <div className="mt-4 flex items-center justify-between text-sm">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 rounded-full" style={{ backgroundColor: '#00E400' }}></div>
            <span className="text-gray-600">Good (0-50)</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 rounded-full" style={{ backgroundColor: '#FFFF00' }}></div>
            <span className="text-gray-600">Moderate (51-100)</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 rounded-full" style={{ backgroundColor: '#FF7E00' }}></div>
            <span className="text-gray-600">Unhealthy (101-150)</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 rounded-full" style={{ backgroundColor: '#FF0000' }}></div>
            <span className="text-gray-600">Very Unhealthy (151-200)</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 rounded-full" style={{ backgroundColor: '#8F3F97' }}></div>
            <span className="text-gray-600">Hazardous (201+)</span>
          </div>
        </div>
      </div>
    </div>
  );
}
