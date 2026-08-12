import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Polygon, CircleMarker, Tooltip, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { Layers, Map as MapIcon, ShieldAlert } from 'lucide-react';

// Component to handle dynamic map centering
function MapUpdater({ center }) {
  const map = useMap();
  useEffect(() => {
    if (center) {
      map.flyTo(center, 10, { duration: 1.5 });
    }
  }, [center, map]);
  return null;
}

export default function MapViewer({ center, floodExtent, priorityZones }) {
  const [activeLayer, setActiveLayer] = useState('both'); // 'flood', 'zones', 'both'

  const getSeverityColor = (severity) => {
    switch(severity) {
      case 'critical': return '#ef4444'; // var(--accent-danger)
      case 'high': return '#ff6b35'; // var(--accent-warning)
      case 'moderate': return '#38bdf8'; // var(--accent-info)
      default: return '#06d6a0'; // var(--accent-primary)
    }
  };

  return (
    <div style={{ height: '100%', width: '100%', position: 'relative' }}>
      {/* Map Controls */}
      <div style={{ 
        position: 'absolute', 
        top: '16px', 
        right: '16px', 
        zIndex: 400, 
        display: 'flex', 
        gap: '8px' 
      }}>
        <button 
          onClick={() => setActiveLayer(activeLayer === 'flood' ? 'both' : 'flood')}
          style={{
            background: activeLayer === 'flood' || activeLayer === 'both' ? 'var(--bg-glass)' : 'rgba(0,0,0,0.5)',
            border: `1px solid ${activeLayer === 'flood' || activeLayer === 'both' ? 'var(--accent-info)' : 'var(--border-glass)'}`,
            backdropFilter: 'blur(12px)',
            color: 'white',
            padding: '8px 12px',
            borderRadius: '8px',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            cursor: 'pointer',
            fontSize: '0.8rem',
            fontWeight: 600
          }}
        >
          <Layers size={14} /> FLOOD EXTENT
        </button>
        <button 
          onClick={() => setActiveLayer(activeLayer === 'zones' ? 'both' : 'zones')}
          style={{
            background: activeLayer === 'zones' || activeLayer === 'both' ? 'var(--bg-glass)' : 'rgba(0,0,0,0.5)',
            border: `1px solid ${activeLayer === 'zones' || activeLayer === 'both' ? 'var(--accent-warning)' : 'var(--border-glass)'}`,
            backdropFilter: 'blur(12px)',
            color: 'white',
            padding: '8px 12px',
            borderRadius: '8px',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            cursor: 'pointer',
            fontSize: '0.8rem',
            fontWeight: 600
          }}
        >
          <ShieldAlert size={14} /> PRIORITY ZONES
        </button>
      </div>

      <MapContainer 
        center={center} 
        zoom={9} 
        style={{ height: '100%', width: '100%', background: '#0a0e1a' }}
        zoomControl={false}
      >
        <MapUpdater center={center} />
        
        <TileLayer
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
        />

        {/* Render Flood Extent Polygons */}
        {(activeLayer === 'flood' || activeLayer === 'both') && floodExtent && floodExtent.features.map((feature, idx) => {
          // Leaflet expects [lat, lng], GeoJSON is [lng, lat]
          const positions = feature.geometry.coordinates[0].map(coord => [coord[1], coord[0]]);
          const color = getSeverityColor(feature.properties.severity);
          
          return (
            <Polygon 
              key={`flood-${idx}`} 
              positions={positions} 
              pathOptions={{ 
                color: color, 
                fillColor: color, 
                fillOpacity: 0.2, 
                weight: 2 
              }}
            >
              <Tooltip sticky className="glass-panel" style={{ background: 'var(--bg-glass)', border: 'none', color: 'white' }}>
                <div style={{ fontWeight: 'bold' }}>{feature.properties.name}</div>
                <div>Severity: {feature.properties.severity.toUpperCase()}</div>
              </Tooltip>
            </Polygon>
          );
        })}

        {/* Render Priority Zones */}
        {(activeLayer === 'zones' || activeLayer === 'both') && priorityZones && priorityZones.map((zone) => {
          const color = getSeverityColor(zone.status);
          
          return (
            <CircleMarker
              key={zone.id}
              center={[zone.lat, zone.lng]}
              radius={zone.risk_score / 10} // Size based on risk
              pathOptions={{
                color: color,
                fillColor: color,
                fillOpacity: 0.5,
                weight: 2
              }}
            >
              <Tooltip sticky direction="top" className="glass-panel" style={{ background: 'var(--bg-glass)', border: 'none', color: 'white' }}>
                <div style={{ fontWeight: 'bold' }}>{zone.name}</div>
                <div>Risk Score: {zone.risk_score}</div>
                <div>Action: {zone.recommended_action}</div>
              </Tooltip>
            </CircleMarker>
          );
        })}
      </MapContainer>

      {/* Legend Overlay */}
      <div className="glass-panel" style={{
        position: 'absolute',
        bottom: '24px',
        left: '24px',
        zIndex: 400,
        padding: '12px',
        display: 'flex',
        flexDirection: 'column',
        gap: '8px'
      }}>
        <div style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '4px' }}>SEVERITY LEVEL</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.8rem' }}>
          <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: 'var(--accent-danger)' }}></div>
          <span>Critical</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.8rem' }}>
          <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: 'var(--accent-warning)' }}></div>
          <span>High / Moderate</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.8rem' }}>
          <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: 'var(--accent-info)' }}></div>
          <span>Monitoring</span>
        </div>
      </div>
    </div>
  );
}
