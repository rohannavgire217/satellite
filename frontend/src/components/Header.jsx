import React from 'react';
import { Satellite, Clock } from 'lucide-react';

export default function Header({ selectedEvent }) {
  return (
    <header className="glass-panel" style={{ 
      margin: '16px 16px 0 16px', 
      padding: '16px 24px', 
      display: 'flex', 
      justifyContent: 'space-between', 
      alignItems: 'center',
      borderBottom: '1px solid rgba(6, 214, 160, 0.2)',
      boxShadow: '0 4px 20px rgba(6, 214, 160, 0.05)'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        <div style={{ 
          background: 'rgba(6, 214, 160, 0.1)', 
          padding: '10px', 
          borderRadius: '12px',
          color: 'var(--accent-primary)'
        }}>
          <Satellite size={28} />
        </div>
        <div>
          <h1 style={{ 
            fontSize: '1.25rem', 
            fontWeight: 700, 
            letterSpacing: '0.1em',
            margin: 0,
            color: 'var(--text-primary)'
          }}>SENTINEL AI</h1>
          <p style={{ 
            fontSize: '0.875rem', 
            color: 'var(--text-secondary)', 
            margin: '4px 0 0 0',
            fontFamily: 'JetBrains Mono, monospace'
          }}>SATELLITE CHANGE & ANOMALY INTELLIGENCE</p>
        </div>
      </div>
      
      {selectedEvent && (
        <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginBottom: '4px' }}>ACTIVE EVENT</div>
            <div style={{ fontWeight: 600, fontSize: '1rem' }}>{selectedEvent.name}</div>
          </div>
          
          <span className={`badge badge-${selectedEvent.severity}`}>
            <span style={{ 
              display: 'inline-block', 
              width: '6px', 
              height: '6px', 
              borderRadius: '50%', 
              backgroundColor: 'currentColor', 
              marginRight: '6px' 
            }} className="animate-pulse"></span>
            {selectedEvent.status}
          </span>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-secondary)', fontSize: '0.875rem', fontFamily: 'JetBrains Mono, monospace' }}>
            <Clock size={16} />
            <span>UPDATED: JUST NOW</span>
          </div>
        </div>
      )}
    </header>
  );
}
