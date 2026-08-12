import React from 'react';
import { AlertTriangle, MapPin, Activity } from 'lucide-react';

export default function EventList({ events, selectedEvent, onSelectEvent }) {
  return (
    <div className="glass-panel" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div style={{ padding: '16px', borderBottom: '1px solid var(--border-glass)' }}>
        <h2 style={{ fontSize: '1rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Activity size={18} color="var(--accent-primary)" />
          DETECTED EVENTS
        </h2>
      </div>
      
      <div style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '12px', overflowY: 'auto' }}>
        {events.map((event) => {
          const isActive = selectedEvent?.id === event.id;
          
          return (
            <div 
              key={event.id}
              onClick={() => onSelectEvent(event)}
              style={{
                padding: '16px',
                background: isActive ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.2)',
                border: `1px solid ${isActive ? 'var(--accent-primary)' : 'var(--border-glass)'}`,
                borderRadius: '8px',
                cursor: 'pointer',
                transition: 'all 0.2s',
                boxShadow: isActive ? '0 0 15px rgba(6, 214, 160, 0.1)' : 'none'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                <h3 style={{ fontSize: '0.95rem', fontWeight: 600, margin: 0 }}>{event.name}</h3>
                <span className={`badge badge-${event.severity}`}>{event.severity}</span>
              </div>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <AlertTriangle size={14} />
                  <span>Type: {event.type.toUpperCase()}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <MapPin size={14} />
                  <span>Lat: {event.center[0].toFixed(2)}, Lng: {event.center[1].toFixed(2)}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
