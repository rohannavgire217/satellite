import React, { useState } from 'react';
import './ExplainabilityPanel.css';

function ExplainabilityPanel({ zone, onClose }) {
  const [reportPhase, setReportPhase] = useState('idle'); // idle, generating, sent

  if (!zone) return null;

  const handleExport = () => {
    setReportPhase('generating');
    setTimeout(() => setReportPhase('sent'), 2500);
    setTimeout(() => setReportPhase('idle'), 5500);
  };

  return (
    <div className="explainability-panel">
      <div className="xai-header">
        <h3>Intelligence Brief</h3>
        <button className="close-btn" onClick={onClose}>×</button>
      </div>
      
      <div className="xai-content">
        <h2 className="zone-name">{zone.name}</h2>
        <div className={`status-badge ${zone.status}`}>
          {zone.status.toUpperCase()} PRIORITY
        </div>

        <div className="metric-row">
          <div className="metric">
            <span className="metric-label">Risk Score</span>
            <span className="metric-value risk">{zone.risk_score}/100</span>
          </div>
          <div className="metric">
            <span className="metric-label">AI Confidence</span>
            <span className="metric-value confidence">{zone.confidence_score}%</span>
          </div>
        </div>

        <div className="c-section">
          <h4><span className="icon">🔄</span> Change & Evolution</h4>
          <p>{zone.evolution_trend}</p>
        </div>

        <div className="c-section">
          <h4><span className="icon">🌐</span> Context Factors</h4>
          <ul>
            {zone.context_factors.map((factor, idx) => (
              <li key={idx}>{factor}</li>
            ))}
          </ul>
        </div>

        <div className="c-section">
          <h4><span className="icon">⚠️</span> Consequences</h4>
          <ul>
            {zone.consequences.map((cons, idx) => (
              <li key={idx}>{cons}</li>
            ))}
          </ul>
        </div>

        <div className="action-box">
          <h4>Recommended Action</h4>
          <p>{zone.recommended_action}</p>
        </div>

        <button
          className={`export-btn ${reportPhase}`}
          onClick={handleExport}
          disabled={reportPhase !== 'idle'}
        >
          {reportPhase === 'idle' && (
            <><span className="export-icon">📄</span> Export Intelligence Dossier</>
          )}
          {reportPhase === 'generating' && (
            <div className="export-progress">
              <div className="export-spinner"></div>
              Compiling Dossier...
            </div>
          )}
          {reportPhase === 'sent' && (
            <><span className="export-icon">✅</span> Dossier Dispatched to NDRF</>
          )}
        </button>
      </div>
    </div>
  );
}

export default ExplainabilityPanel;
