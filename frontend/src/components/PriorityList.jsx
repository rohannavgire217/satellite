import React from 'react';
import { Target, Users, ArrowRight } from 'lucide-react';

export default function PriorityList({ zones, onSelectZone }) {
  if (!zones || zones.length === 0) return null;
  
  return (
    <div className="glass-panel" style={{ display: 'flex', flexDirection: 'column', flex: 1, minHeight: '300px' }}>
      <div style={{ padding: '16px', borderBottom: '1px solid var(--border-glass)' }}>
        <h2 style={{ fontSize: '1rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Target size={18} color="var(--accent-warning)" />
          PRIORITY ZONES
        </h2>
      </div>
      
      <div style={{ padding: '12px', display: 'flex', flexDirection: 'column', gap: '10px', overflowY: 'auto' }}>
        {zones.map((zone, index) => {
          let scoreColor = 'var(--accent-info)';
          if (zone.risk_score >= 80) scoreColor = 'var(--accent-danger)';
          else if (zone.risk_score >= 60) scoreColor = 'var(--accent-warning)';
          
          return (
            <div 
              key={zone.id}
              onClick={() => onSelectZone(zone)}
              style={{
                padding: '12px',
                background: 'rgba(0, 0, 0, 0.2)',
                border: '1px solid var(--border-glass)',
                borderRadius: '8px',
                cursor: 'pointer',
                transition: 'background 0.2s',
                display: 'flex',
                flexDirection: 'column',
                gap: '8px'
              }}
              onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)'}
              onMouseLeave={(e) => e.currentTarget.style.background = 'rgba(0, 0, 0, 0.2)'}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ 
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: '20px', 
                    height: '20px', 
                    background: 'rgba(255, 255, 255, 0.1)', 
                    borderRadius: '4px',
                    fontSize: '0.7rem',
                    fontWeight: 'bold',
                    color: 'var(--text-secondary)'
                  }}>
                    {index + 1}
                  </span>
                  <span style={{ fontWeight: 600, fontSize: '0.9rem' }}>{zone.name}</span>
                </div>
                <div style={{ fontSize: '0.8rem', fontFamily: 'JetBrains Mono, monospace', color: scoreColor, fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <span>{zone.risk_score}/100</span>
                  <span style={{color: '#94a3b8', fontSize: '0.7rem'}}>({zone.confidence_score}% Conf)</span>
                </div>
              </div>
              
              {/* Progress bar */}
              <div style={{ width: '100%', height: '4px', background: 'rgba(255, 255, 255, 0.1)', borderRadius: '2px', overflow: 'hidden' }}>
                <div style={{ 
                  width: `${zone.risk_score}%`, 
                  height: '100%', 
                  background: scoreColor,
                  transition: 'width 1s ease-out' 
                }} className="animate-fade-in" />
              </div>
              
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <Users size={12} />
                  <span>{(zone.population_at_risk / 1000).toFixed(1)}k at risk</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--text-primary)' }}>
                  <span>{zone.recommended_action}</span>
                  <ArrowRight size={12} color={scoreColor} />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
