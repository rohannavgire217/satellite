import React, { useEffect, useState } from 'react';
import { 
  BarChart3, 
  Map as MapIcon, 
  Users, 
  Car, 
  Home, 
  Wheat, 
  TrendingDown,
  Activity,
  CheckCircle,
  Radio
} from 'lucide-react';

// Animated Counter Hook
const useAnimatedCounter = (end, duration = 1500) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTime = null;
    let animationFrame;

    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      
      // Easing function (easeOutQuart)
      const easeProgress = 1 - Math.pow(1 - progress, 4);
      setCount(Math.floor(easeProgress * end));

      if (progress < 1) {
        animationFrame = window.requestAnimationFrame(step);
      }
    };

    animationFrame = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(animationFrame);
  }, [end, duration]);

  return count;
};

const StatCard = ({ icon: Icon, value, label, color, format = (v) => v }) => {
  const animatedValue = useAnimatedCounter(value);
  
  return (
    <div style={{
      background: 'rgba(0, 0, 0, 0.2)',
      border: '1px solid var(--border-glass)',
      borderRadius: '8px',
      padding: '16px',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      textAlign: 'center',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Decorative top border */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '2px', background: color, opacity: 0.7 }} />
      
      <Icon size={20} color={color} style={{ marginBottom: '12px' }} />
      <div style={{ fontSize: '1.5rem', fontWeight: 700, fontFamily: 'JetBrains Mono, monospace', color: 'var(--text-primary)', marginBottom: '4px' }}>
        {format(animatedValue)}
      </div>
      <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
        {label}
      </div>
    </div>
  );
};

export default function ImpactAnalysis({ data }) {
  if (!data) return null;

  const formatNumber = (num) => new Intl.NumberFormat('en-US').format(num);

  return (
    <div className="glass-panel" style={{ display: 'flex', flexDirection: 'column', height: '100%', overflowY: 'auto' }}>
      <div style={{ padding: '16px', borderBottom: '1px solid var(--border-glass)' }}>
        <h2 style={{ fontSize: '1rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '8px' }}>
          <BarChart3 size={18} color="var(--accent-info)" />
          IMPACT OVERVIEW
        </h2>
      </div>

      <div style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
        
        {/* Stat Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
          <StatCard 
            icon={MapIcon} 
            value={data.affected_area_sqkm} 
            label="Area (sq km)" 
            color="var(--accent-primary)"
            format={formatNumber}
          />
          <StatCard 
            icon={Users} 
            value={data.affected_population} 
            label="Population At Risk" 
            color="var(--accent-danger)"
            format={(v) => (v / 1000000).toFixed(2) + 'M'}
          />
          <StatCard 
            icon={Car} 
            value={data.damaged_roads_km} 
            label="Roads Damaged (km)" 
            color="var(--accent-warning)"
            format={formatNumber}
          />
          <StatCard 
            icon={TrendingDown} 
            value={data.damaged_bridges} 
            label="Bridges Affected" 
            color="var(--accent-warning)"
            format={formatNumber}
          />
          <StatCard 
            icon={Home} 
            value={data.shelters_needed} 
            label="Relief Camps Needed" 
            color="var(--accent-info)"
            format={formatNumber}
          />
          <StatCard 
            icon={Wheat} 
            value={data.crops_affected_hectares} 
            label="Crops Affected (Ha)" 
            color="var(--accent-primary)"
            format={(v) => (v / 1000).toFixed(1) + 'k'}
          />
        </div>

        {/* Severity Assessment */}
        <div>
          <h3 style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', textTransform: 'uppercase', marginBottom: '16px' }}>Overall Severity Assessment</h3>
          <div style={{ display: 'flex', alignItems: 'center', gap: '24px', background: 'rgba(0,0,0,0.2)', padding: '16px', borderRadius: '8px', border: '1px solid var(--border-glass)' }}>
            
            {/* Circular Progress */}
            <div style={{ position: 'relative', width: '80px', height: '80px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg width="80" height="80" viewBox="0 0 80 80" style={{ transform: 'rotate(-90deg)' }}>
                <circle cx="40" cy="40" r="36" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="6" />
                <circle cx="40" cy="40" r="36" fill="none" stroke="var(--accent-danger)" strokeWidth="6" 
                  strokeDasharray={`${2 * Math.PI * 36}`} 
                  strokeDashoffset={`${2 * Math.PI * 36 * (1 - 0.92)}`} 
                  strokeLinecap="round" 
                  style={{ transition: 'stroke-dashoffset 1.5s ease-out' }}
                />
              </svg>
              <div style={{ position: 'absolute', fontSize: '1.25rem', fontWeight: 'bold', fontFamily: 'JetBrains Mono' }}>92</div>
            </div>
            
            <div>
              <div style={{ color: 'var(--accent-danger)', fontWeight: 600, fontSize: '1.1rem', marginBottom: '4px' }}>CRITICAL ALERT LEVEL</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.4 }}>Multi-agency response required immediately. High probability of infrastructure failure.</div>
            </div>
          </div>
        </div>

        {/* Response Timeline */}
        <div>
          <h3 style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', textTransform: 'uppercase', marginBottom: '16px' }}>Response Timeline</h3>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
            {/* Timeline Item 1 */}
            <div style={{ display: 'flex', gap: '16px', position: 'relative', paddingBottom: '20px' }}>
              <div style={{ position: 'absolute', left: '11px', top: '24px', bottom: 0, width: '2px', background: 'var(--accent-primary)', opacity: 0.5 }}></div>
              <div style={{ 
                width: '24px', height: '24px', borderRadius: '50%', background: 'rgba(6,214,160,0.2)', border: '2px solid var(--accent-primary)',
                display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 2
              }}>
                <CheckCircle size={12} color="var(--accent-primary)" />
              </div>
              <div>
                <div style={{ fontSize: '0.75rem', color: 'var(--accent-primary)', fontFamily: 'JetBrains Mono', marginBottom: '2px' }}>T-48 HOURS</div>
                <div style={{ fontSize: '0.9rem', fontWeight: 600 }}>Anomaly Detected</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>SAR satellite sweep identified abnormal soil moisture levels.</div>
              </div>
            </div>
            
            {/* Timeline Item 2 */}
            <div style={{ display: 'flex', gap: '16px', position: 'relative', paddingBottom: '20px' }}>
              <div style={{ position: 'absolute', left: '11px', top: '24px', bottom: 0, width: '2px', background: 'var(--accent-warning)', opacity: 0.5 }}></div>
              <div style={{ 
                width: '24px', height: '24px', borderRadius: '50%', background: 'rgba(255,107,53,0.2)', border: '2px solid var(--accent-warning)',
                display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 2
              }}>
                <Activity size={12} color="var(--accent-warning)" />
              </div>
              <div>
                <div style={{ fontSize: '0.75rem', color: 'var(--accent-warning)', fontFamily: 'JetBrains Mono', marginBottom: '2px' }}>T-12 HOURS</div>
                <div style={{ fontSize: '0.9rem', fontWeight: 600 }}>Impact Analyzed</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>AI models projected severe flood extent across 5 districts.</div>
              </div>
            </div>

            {/* Timeline Item 3 (Current) */}
            <div style={{ display: 'flex', gap: '16px', position: 'relative' }}>
              <div style={{ 
                width: '24px', height: '24px', borderRadius: '50%', background: 'var(--accent-danger)', border: '2px solid rgba(239,68,68,0.5)',
                display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 2, boxShadow: '0 0 10px rgba(239,68,68,0.5)'
              }}>
                <Radio size={12} color="white" />
              </div>
              <div>
                <div style={{ fontSize: '0.75rem', color: 'var(--accent-danger)', fontFamily: 'JetBrains Mono', marginBottom: '2px' }} className="animate-pulse">CURRENT (T-0)</div>
                <div style={{ fontSize: '0.9rem', fontWeight: 600 }}>Alert Disseminated</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Automated warnings sent to local response authorities.</div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
