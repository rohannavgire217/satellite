import React, { useState, useEffect } from 'react';
import { Satellite, Database, Activity, ShieldCheck } from 'lucide-react';

export default function LoadingScreen() {
  const [text, setText] = useState('');
  const fullText = "INITIALIZING SENTINEL AI...";
  
  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setText(fullText.substring(0, i));
      i++;
      if (i > fullText.length) clearInterval(interval);
    }, 50);
    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{
      position: 'fixed',
      top: 0, left: 0, right: 0, bottom: 0,
      background: 'var(--bg-primary)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 9999,
      color: 'var(--text-primary)'
    }}>
      {/* Radar sweep / satellite animation */}
      <div style={{ position: 'relative', width: '120px', height: '120px', marginBottom: '40px' }}>
        <div style={{
          position: 'absolute', inset: 0,
          border: '2px solid rgba(6, 214, 160, 0.2)',
          borderRadius: '50%',
          animation: 'pulse 2s infinite'
        }} />
        <div style={{
          position: 'absolute', inset: '20px',
          border: '1px dashed rgba(6, 214, 160, 0.4)',
          borderRadius: '50%',
          animation: 'pulse 2s infinite',
          animationDelay: '0.5s'
        }} />
        <div style={{
          position: 'absolute', top: '50%', left: '50%',
          transform: 'translate(-50%, -50%)',
          color: 'var(--accent-primary)',
          filter: 'drop-shadow(0 0 10px rgba(6, 214, 160, 0.8))'
        }}>
          <Satellite size={48} />
        </div>
      </div>

      <h1 style={{ 
        fontFamily: 'JetBrains Mono, monospace', 
        fontSize: '1.5rem', 
        letterSpacing: '0.1em',
        marginBottom: '32px',
        height: '2rem'
      }}>
        {text}
        <span className="animate-pulse" style={{ color: 'var(--accent-primary)' }}>_</span>
      </h1>

      <div style={{ display: 'flex', gap: '32px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', opacity: 0.7 }} className="animate-slide-up">
          <Database size={20} color="var(--accent-info)" />
          <span style={{ fontSize: '0.75rem', fontFamily: 'JetBrains Mono' }}>Connecting DB</span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', opacity: 0.7 }} className="animate-slide-up" style={{ animationDelay: '0.2s' }}>
          <Activity size={20} color="var(--accent-warning)" />
          <span style={{ fontSize: '0.75rem', fontFamily: 'JetBrains Mono' }}>Fetching Telemetry</span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', opacity: 0.7 }} className="animate-slide-up" style={{ animationDelay: '0.4s' }}>
          <ShieldCheck size={20} color="var(--accent-primary)" />
          <span style={{ fontSize: '0.75rem', fontFamily: 'JetBrains Mono' }}>Securing Feed</span>
        </div>
      </div>
    </div>
  );
}
