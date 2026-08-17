import React, { useState } from 'react';
import { Satellite, Clock, Bell, Download, RefreshCw, Settings, Maximize2, Moon, Sun, LogOut, User, FileText, ShieldCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import './Header.css';

export default function Header({ selectedEvent, priorityZones = [], impactData = null, onRefresh, onToggleFullscreen, isDarkMode, onToggleTheme, onLogout }) {
  const [notifOpen, setNotifOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [notifCount] = useState(3);
  const { user } = useAuth();

  const liveZone = priorityZones[0] || selectedEvent || null;

  const handleDownloadReport = () => {
    const zoneName = liveZone?.name || selectedEvent?.name || 'Live Zone';
    const riskScore = liveZone?.risk_score || selectedEvent?.severity || 'High';
    const confidence = liveZone?.confidence_score || 94;
    const population = liveZone?.population_at_risk || impactData?.affected_population || 'N/A';
    const recommendedAction = liveZone?.recommended_action || 'Immediate response coordination';
    const contextFactors = (liveZone?.context_factors || [selectedEvent?.description || 'Live monitoring confirmed active anomaly']).join('; ');
    const consequences = (liveZone?.consequences || ['Regional impact likely']).join('; ');
    const affectedArea = impactData?.affected_area_sqkm ? `${Number(impactData.affected_area_sqkm).toLocaleString()} sqkm` : 'N/A';
    const affectedPopulation = impactData?.affected_population ? `${Number(impactData.affected_population).toLocaleString()} people` : 'N/A';

    const reportText = [
      'SENTINEL AI - LIVE ZONE REPORT',
      '================================',
      `Generated at: ${new Date().toLocaleString()}`,
      `Prepared for: ${user?.full_name || 'Operations Desk'}`,
      `Email: ${user?.email || 'ops@sentinel.ai'}`,
      '',
      `Live Zone: ${zoneName}`,
      `Status: ${liveZone?.status || selectedEvent?.status || 'active'}`,
      `Risk Score: ${riskScore}`,
      `Confidence: ${confidence}%`,
      `Population at Risk: ${population}`,
      `Affected Area: ${affectedArea}`,
      `Estimated Impacted Population: ${affectedPopulation}`,
      '',
      'Recommended Action:',
      recommendedAction,
      '',
      'Context Factors:',
      contextFactors,
      '',
      'Likely Consequences:',
      consequences,
      '',
      'Operational Summary:',
      'The active monitoring feed confirms a live anomaly zone with elevated risk. Immediate coordination with response teams, route planning, and resource deployment is recommended.'
    ].join('\n');

    const blob = new Blob([reportText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${(zoneName || 'live-zone-report').replace(/\s+/g, '-').toLowerCase()}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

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

        <button className="header-btn" onClick={onToggleTheme} title={isDarkMode ? "Light Mode" : "Dark Mode"}>
          {isDarkMode ? <Sun size={16} /> : <Moon size={16} />}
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

        <div className="user-menu-wrapper">
          <button 
            className="user-menu-btn" 
            onClick={() => setUserMenuOpen(!userMenuOpen)}
            title="User Menu"
          >
            <User size={16} />
            <span className="user-name">{user?.full_name?.split(' ')[0] || 'User'}</span>
          </button>
          {userMenuOpen && (
            <div className="user-dropdown glass-panel">
              <div className="user-info">
                <div className="user-avatar">{user?.full_name?.charAt(0) || 'U'}</div>
                <div>
                  <div className="user-display-name">{user?.full_name || 'User'}</div>
                  <div className="user-email">{user?.email || 'user@sentinel.ai'}</div>
                </div>
              </div>
              <div className="user-divider"></div>
              <button className="user-dropdown-item" onClick={() => { setUserMenuOpen(false); }}>
                <User size={14} />
                Profile
              </button>
              <button className="user-dropdown-item" onClick={() => { setUserMenuOpen(false); }}>
                <Settings size={14} />
                Settings
              </button>
              <button className="user-dropdown-item" onClick={() => { setUserMenuOpen(false); handleDownloadReport(); }}>
                <Download size={14} />
                Download report
              </button>
              <button className="user-dropdown-item logout" onClick={() => { setUserMenuOpen(false); onLogout(); }}>
                <LogOut size={14} />
                Logout
              </button>
            </div>
          )}
        </div>

        <button className="header-btn-primary" title="Download Report" onClick={handleDownloadReport}>
          <Download size={16} />
          <span>Report</span>
        </button>
      </div>
    </header>
  );
}
