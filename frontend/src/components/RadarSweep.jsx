import React, { useState, useEffect } from 'react';
import './RadarSweep.css';

function RadarSweep({ onComplete }) {
  const [phase, setPhase] = useState('idle'); // idle, scanning, complete
  const [progress, setProgress] = useState(0);

  const startScan = () => {
    setPhase('scanning');
    setProgress(0);
  };

  useEffect(() => {
    if (phase !== 'scanning') return;

    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setPhase('complete');
          if (onComplete) onComplete();
          return 100;
        }
        return prev + 2;
      });
    }, 50);

    return () => clearInterval(interval);
  }, [phase, onComplete]);

  if (phase === 'complete') return null;

  return (
    <div className="radar-overlay">
      {phase === 'idle' && (
        <button className="scan-btn" onClick={startScan}>
          <span className="scan-icon">⚡</span>
          RUN AI ANALYSIS
        </button>
      )}

      {phase === 'scanning' && (
        <div className="scanning-container">
          <div className="radar-ring ring-1"></div>
          <div className="radar-ring ring-2"></div>
          <div className="radar-ring ring-3"></div>
          <div className="radar-sweep"></div>
          <div className="scan-info">
            <div className="scan-label">SCANNING REGION</div>
            <div className="scan-progress-bar">
              <div className="scan-progress-fill" style={{ width: `${progress}%` }}></div>
            </div>
            <div className="scan-percentage">{progress}%</div>
            <div className="scan-detail">
              {progress < 30 && 'Ingesting satellite imagery...'}
              {progress >= 30 && progress < 60 && 'Detecting anomalies...'}
              {progress >= 60 && progress < 85 && 'Computing impact assessment...'}
              {progress >= 85 && 'Generating priority map...'}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default RadarSweep;
