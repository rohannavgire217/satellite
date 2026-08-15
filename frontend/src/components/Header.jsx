import React, { useState } from 'react';
import { Satellite, Clock, Bell, Download, RefreshCw, Settings, Maximize2 } from 'lucide-react';
import './Header.css';

export default function Header({ selectedEvent, onRefresh, onToggleFullscreen }) {
  const [notifOpen, setNotifOpen] = useState(false);
  const [notifCount] = useState(3);

  return (
    <header className="header-bar glass-panel">
      <div className="header-left">
        <div className="header-logo">
          <Satellite size={28} />
        </div>
        <div>
          <h1 className="header-title">SENTINEL AI</h1>
          <p className="header-subtitle">SATELLITE CHANGE & ANOMALY INTELLIGENCE</p>
        </div>
      </div>
      
      {selectedEvent && (
        <div className="header-center">
          <div className="event-info">
            <div className="event-label">ACTIVE EVENT</div>
            <div className="event-name">{selectedEvent.name}</div>
          </div>
          
          <span className={`badge badge-${selectedEvent.severity}`}>
            <span className="badge-dot animate-pulse"></span>
            {selectedEvent.status}
          </span>
          
          <div className="header-time">
            <Clock size={16} />
            <span>UPDATED: JUST NOW</span>
          </div>
        </div>
      )}

      <div className="header-actions">
        <button className="header-btn" onClick={onRefresh} title="Refresh Data">
          <RefreshCw size={16} />
        </button>

        <div className="notif-wrapper">
          <button className="header-btn" onClick={() => setNotifOpen(!notifOpen)} title="Notifications">
            <Bell size={16} />
            {notifCount > 0 && <span className="notif-badge">{notifCount}</span>}
          </button>
          {notifOpen && (
            <div className="notif-dropdown glass-panel">
              <div className="notif-header">Notifications</div>
              <div className="notif-item notif-critical">
                <span className="notif-dot critical"></span>
                <div>
                  <div className="notif-text">Zone A breach detected — Cachar</div>
                  <div className="notif-time">2 min ago</div>
                </div>
              </div>
              <div className="notif-item notif-warn">
                <span className="notif-dot warn"></span>
                <div>
                  <div className="notif-text">New SAR imagery available</div>
                  <div className="notif-time">15 min ago</div>
                </div>
              </div>
              <div className="notif-item">
                <span className="notif-dot info"></span>
                <div>
                  <div className="notif-text">Dossier sent to NDRF Command</div>
                  <div className="notif-time">1 hr ago</div>
                </div>
              </div>
            </div>
          )}
        </div>

        <button className="header-btn" onClick={onToggleFullscreen} title="Fullscreen">
          <Maximize2 size={16} />
        </button>

        <button className="header-btn" title="Settings">
          <Settings size={16} />
        </button>

        <button className="header-btn-primary" title="Download Report">
          <Download size={16} />
          <span>Report</span>
        </button>
      </div>
    </header>
  );
}
