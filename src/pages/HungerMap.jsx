import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Circle } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix for default marker icons in Leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const HungerMap = () => {
  const [mapData, setMapData] = useState({
    donationSpots: [
      { id: 1, name: 'Lagos Food Relief Center', lat: 6.5244, lng: 3.3792, type: 'food-bank', donations: 500 },
      { id: 2, name: 'Kinshasa Community Kitchen', lat: 4.2634, lng: 15.2429, type: 'community', donations: 300 },
      { id: 3, name: 'Accra Market Donation Hub', lat: 5.6037, lng: -0.1870, type: 'donor', donations: 150 },
      { id: 4, name: 'Addis Ababa Shelter', lat: 9.0320, lng: 38.7469, type: 'shelter', donations: 200 }
    ],
    hungerHotspots: [
      { lat: 2.0469, lng: 45.3182, intensity: 0.9 },
      { lat: -6.7924, lng: 39.2083, intensity: 0.8 },
      { lat: 12.5657, lng: 15.5007, intensity: 0.85 }
    ]
  });

  const center = [0, 20];

  const getMarkerColor = (type) => {
    switch(type) {
      case 'food-bank': return '🟢';
      case 'community': return '🟡';
      case 'donor': return '🔵';
      case 'shelter': return '🟠';
      default: return '🔴';
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Hunger Hotspot & Donation Map</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Map Container */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-md overflow-hidden" style={{ height: '500px' }}>
          <MapContainer center={center} zoom={13} style={{ height: '100%', width: '100%' }}>
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            
            {/* Donation Locations */}
            {mapData.donationSpots.map((spot) => (
              <Marker key={spot.id} position={[spot.lat, spot.lng]}>
                <Popup>
                  <div className="p-2">
                    <h3 className="font-semibold">{spot.name}</h3>
                    <p className="text-sm">Type: {spot.type}</p>
                    <p className="text-sm">Donations: {spot.donations} kg</p>
                  </div>
                </Popup>
              </Marker>
            ))}
            
            {/* Hunger Hotspots */}
            {mapData.hungerHotspots.map((hotspot, idx) => (
              <Circle
                key={idx}
                center={[hotspot.lat, hotspot.lng]}
                radius={hotspot.intensity * 500}
                pathOptions={{ color: 'red', fillColor: '#f03', fillOpacity: 0.3 }}
              >
                <Popup>
                  <div className="p-2">
                    <h3 className="font-semibold">Hunger Hotspot</h3>
                    <p className="text-sm">High food insecurity area</p>
                    <p className="text-sm">Intensity: {Math.round(hotspot.intensity * 100)}%</p>
                  </div>
                </Popup>
              </Circle>
            ))}
          </MapContainer>
        </div>

        {/* Legend and Info Panel */}
        <div className="bg-white rounded-xl shadow-md p-6">
          <h2 className="text-xl font-bold mb-4">Map Legend</h2>
          <div className="space-y-3 mb-6">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-green-500 rounded-full"></div>
              <span>Food Banks</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-yellow-500 rounded-full"></div>
              <span>Community Centers</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-blue-500 rounded-full"></div>
              <span>Donor Locations</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-red-500 rounded-full"></div>
              <span>Hunger Hotspots</span>
            </div>
          </div>

          <h3 className="font-semibold mb-2">Quick Stats</h3>
          <div className="space-y-2 text-sm">
            <p>📍 Active Donation Spots: {mapData.donationSpots.length}</p>
            <p>🔥 Critical Hotspots: {mapData.hungerHotspots.length}</p>
            <p>🚚 Active Pickups Today: 12</p>
            <p>⏱️ Average Response Time: 45 mins</p>
          </div>

          <div className="mt-6 p-4 bg-yellow-50 rounded-lg">
            <p className="text-sm text-gray-700">
              <strong>Need immediate assistance?</strong><br />
              Call our 24/7 hotline: <span className="font-semibold">1-800-FOOD-BRIDGE</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HungerMap;