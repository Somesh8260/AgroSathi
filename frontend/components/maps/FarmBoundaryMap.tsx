'use client';

import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Polygon, Marker, Popup, Tooltip, LayersControl, Circle } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { Layers, MapPin, Satellite, Activity, Droplets, AlertTriangle, ShieldCheck, Eye } from 'lucide-react';
import { RegionalPreset } from '@/lib/data/mockAgriData';

// Fix Leaflet default icon URLs for Next.js bundlers
const iconDefault = L.icon({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  tooltipAnchor: [16, -28],
  shadowSize: [41, 41],
});

interface FarmBoundaryMapProps {
  preset: RegionalPreset;
  activeLayer?: 'ndvi' | 'moisture' | 'risk';
}

export const FarmBoundaryMap: React.FC<FarmBoundaryMapProps> = ({
  preset,
  activeLayer = 'ndvi',
}) => {
  const [isClient, setIsClient] = useState(false);
  const [selectedOverlay, setSelectedOverlay] = useState<'all' | 'ndvi' | 'moisture' | 'zones'>('all');

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) {
    return (
      <div className="h-[420px] w-full bg-stone-900/10 rounded-2xl flex items-center justify-center border border-stone-200 animate-pulse">
        <div className="flex flex-col items-center gap-2 text-stone-500">
          <Satellite className="w-8 h-8 text-emerald-600 animate-spin" />
          <span className="text-sm font-medium">Initializing Spatial GIS Map Engine...</span>
        </div>
      </div>
    );
  }

  const center: [number, number] = [preset.lat, preset.lng];

  // Farm Boundary coordinates around the preset location (approx 3.5 hectare parcel)
  const offset = 0.0035;
  const farmPolygon: [number, number][] = [
    [preset.lat - offset * 0.7, preset.lng - offset],
    [preset.lat + offset * 0.9, preset.lng - offset * 0.8],
    [preset.lat + offset * 1.2, preset.lng + offset * 0.6],
    [preset.lat + offset * 0.2, preset.lng + offset * 1.1],
    [preset.lat - offset * 1.0, preset.lng + offset * 0.5],
  ];

  // Micro-zones for NDVI spatial representation
  const zones = [
    {
      id: 'zone-1',
      name: 'North Sector (Paddy Block A)',
      center: [preset.lat + offset * 0.4, preset.lng - offset * 0.2] as [number, number],
      ndvi: preset.satelliteData?.ndvi || 0.74,
      moisture: preset.soilData?.moisturePercent || 38,
      status: 'High Vigor / Flourishing',
      color: '#10b981', // emerald
      radius: 95,
    },
    {
      id: 'zone-2',
      name: 'South-East Sector (Drainage Basin)',
      center: [preset.lat - offset * 0.3, preset.lng + offset * 0.3] as [number, number],
      ndvi: Math.max(0.3, (preset.satelliteData?.ndvi || 0.7) - 0.12),
      moisture: (preset.soilData?.moisturePercent || 38) + 6,
      status: 'Moderate Vigor / Saturated Soil',
      color: '#eab308', // amber
      radius: 80,
    },
    {
      id: 'zone-3',
      name: 'West Bund (Transition Area)',
      center: [preset.lat - offset * 0.2, preset.lng - offset * 0.5] as [number, number],
      ndvi: (preset.satelliteData?.ndvi || 0.7) + 0.04,
      moisture: (preset.soilData?.moisturePercent || 38) - 4,
      status: 'Optimal Canopy Health',
      color: '#059669', // dark emerald
      radius: 70,
    },
  ];

  return (
    <div className="relative rounded-2xl overflow-hidden border border-stone-200 shadow-md bg-stone-900">
      {/* Top Map Layer Selector Toolbar */}
      <div className="absolute top-3 left-3 z-[1000] bg-white/95 backdrop-blur-md px-3 py-2 rounded-xl shadow-lg border border-stone-200/80 flex items-center gap-2">
        <div className="flex items-center gap-1.5 text-xs font-semibold text-stone-800 border-r border-stone-200 pr-2.5">
          <Satellite className="w-3.5 h-3.5 text-emerald-600" />
          <span>GIS Telemetry</span>
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={() => setSelectedOverlay('all')}
            className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-all ${
              selectedOverlay === 'all'
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'text-stone-600 hover:bg-stone-100'
            }`}
          >
            All Layers
          </button>
          <button
            onClick={() => setSelectedOverlay('ndvi')}
            className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-all ${
              selectedOverlay === 'ndvi'
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'text-stone-600 hover:bg-stone-100'
            }`}
          >
            NDVI Vigor
          </button>
          <button
            onClick={() => setSelectedOverlay('moisture')}
            className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-all ${
              selectedOverlay === 'moisture'
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'text-stone-600 hover:bg-stone-100'
            }`}
          >
            Moisture
          </button>
        </div>
      </div>

      {/* Map Stats Badge */}
      <div className="absolute bottom-3 right-3 z-[1000] bg-stone-900/90 backdrop-blur-md text-white px-3 py-2 rounded-xl shadow-lg border border-stone-700/60 text-xs flex items-center gap-4">
        <div>
          <span className="text-stone-400 block text-[10px]">PARCEL AREA</span>
          <span className="font-bold text-emerald-400">3.48 Hectares</span>
        </div>
        <div className="border-l border-stone-700 pl-3">
          <span className="text-stone-400 block text-[10px]">PARCEL NDVI</span>
          <span className="font-bold text-teal-300">{preset.satelliteData?.ndvi || '0.74'}</span>
        </div>
        <div className="border-l border-stone-700 pl-3">
          <span className="text-stone-400 block text-[10px]">ZONE</span>
          <span className="font-bold text-stone-200">{preset.district}</span>
        </div>
      </div>

      {/* Leaflet Map Canvas */}
      <div className="h-[440px] w-full">
        <MapContainer
          center={center}
          zoom={15}
          scrollWheelZoom={false}
          className="h-full w-full"
        >
          <LayersControl position="topright">
            <LayersControl.BaseLayer checked name="ESRI Satellite Imagery">
              <TileLayer
                attribution="Tiles &copy; Esri &mdash; Source: Esri, i-cubed, USDA, USGS, AEX, GeoEye, Getmapping, Aerogrid, IGN, IGP, UPR-EGP, and the GIS User Community"
                url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
                maxZoom={18}
              />
            </LayersControl.BaseLayer>
            <LayersControl.BaseLayer name="OpenStreetMap Standard">
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
            </LayersControl.BaseLayer>
            <LayersControl.BaseLayer name="CartoDB Positron Light">
              <TileLayer
                attribution='&copy; <a href="https://carto.com/">CARTO</a>'
                url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
              />
            </LayersControl.BaseLayer>
          </LayersControl>

          {/* Farm Boundary Polygon */}
          <Polygon
            positions={farmPolygon}
            pathOptions={{
              color: '#10b981',
              weight: 3,
              fillColor: '#059669',
              fillOpacity: 0.22,
              dashArray: '6, 6',
            }}
          >
            <Tooltip permanent direction="center" className="bg-transparent border-0 shadow-none text-white font-bold text-xs">
              <span>Farm Plot #{preset.id.toUpperCase()}</span>
            </Tooltip>
            <Popup>
              <div className="p-1 space-y-1.5 text-xs">
                <div className="font-bold text-stone-900 border-b border-stone-200 pb-1">
                  🌾 {preset.farmerName}&apos;s Farm Plot
                </div>
                <div><strong>Location:</strong> {preset.district}, {preset.state}</div>
                <div><strong>Primary Crop:</strong> {preset.primaryCrop}</div>
                <div><strong>Soil Texture:</strong> {preset.soilType}</div>
                <div><strong>Current Season:</strong> {preset.season}</div>
                <div className="text-emerald-700 font-semibold mt-1">
                  ✓ Sentinel-2 Telemetry Active
                </div>
              </div>
            </Popup>
          </Polygon>

          {/* Micro-zones / NDVI hotspot circles */}
          {(selectedOverlay === 'all' || selectedOverlay === 'ndvi') &&
            zones.map((zone) => (
              <Circle
                key={zone.id}
                center={zone.center}
                radius={zone.radius}
                pathOptions={{
                  color: zone.color,
                  fillColor: zone.color,
                  fillOpacity: 0.35,
                  weight: 1.5,
                }}
              >
                <Popup>
                  <div className="text-xs space-y-1">
                    <strong className="block text-stone-900">{zone.name}</strong>
                    <div>NDVI Vigor: <span className="font-bold text-emerald-600">{zone.ndvi}</span></div>
                    <div>Root-zone Moisture: <span className="font-bold">{zone.moisture}%</span></div>
                    <div className="text-[11px] text-stone-600">{zone.status}</div>
                  </div>
                </Popup>
              </Circle>
            ))}

          {/* Main Farm Pin */}
          <Marker position={center} icon={iconDefault}>
            <Popup>
              <div className="p-1 text-xs">
                <strong className="text-emerald-700 block">{preset.farmerName}</strong>
                <span>Coordinates: {preset.lat.toFixed(4)}° N, {preset.lng.toFixed(4)}° E</span>
              </div>
            </Popup>
          </Marker>
        </MapContainer>
      </div>
    </div>
  );
};

export default FarmBoundaryMap;
