import React, { useState, useEffect, useRef } from 'react';
import './LiveFeed.css';

const FEED_MESSAGES = [
  { type: 'sys', text: '[SYS] Connecting to ISRO Bhuvan Earth Station...' },
  { type: 'sys', text: '[SYS] Satellite uplink established — Sentinel-2 L2A' },
  { type: 'data', text: '[DATA] Ingesting SAR imagery — Assam, 26.1°N 91.7°E' },
  { type: 'data', text: '[DATA] Multi-spectral bands loaded (B2, B3, B4, B8)' },
  { type: 'ai', text: '[AI] Running temporal change detection model...' },
  { type: 'ai', text: '[AI] Water signature anomaly detected — Golaghat District' },
  { type: 'data', text: '[DATA] Fusing DEM elevation data (SRTM 30m)...' },
  { type: 'data', text: '[DATA] Overlaying road network from OpenStreetMap...' },
  { type: 'ai', text: '[AI] Computing impact radius for Zone A: Cachar...' },
  { type: 'warn', text: '[WARN] Confidence 94% — exceeds alert threshold' },
  { type: 'ai', text: '[AI] Generating Intelligence Brief for Zone A...' },
  { type: 'warn', text: '[ALERT] Zone A classified as CRITICAL PRIORITY' },
  { type: 'data', text: '[DATA] Ingesting rainfall data — IMD gauges (24hr)...' },
  { type: 'ai', text: '[AI] Cross-referencing river gauge levels — CWC API...' },
  { type: 'ai', text: '[AI] Brahmaputra at Dibrugarh: 3.2m above danger mark' },
  { type: 'warn', text: '[WARN] Flood extent expanding — 12% increase in 6hrs' },
  { type: 'sys', text: '[SYS] Scheduling next SAR pass — ETA 6hrs 23min' },
  { type: 'ai', text: '[AI] Updating priority scores across all zones...' },
  { type: 'data', text: '[DATA] Population density layer loaded — Census 2021' },
  { type: 'ai', text: '[AI] 150,000 people in Zone A exposure radius' },
  { type: 'warn', text: '[ALERT] Dispatching Intelligence Brief to NDRF Command' },
  { type: 'sys', text: '[SYS] Heartbeat OK — All subsystems nominal' },
];

function LiveFeed() {
  const [messages, setMessages] = useState([]);
  const feedRef = useRef(null);
  const indexRef = useRef(0);

  useEffect(() => {
    const interval = setInterval(() => {
      const msg = FEED_MESSAGES[indexRef.current % FEED_MESSAGES.length];
      const timestamp = new Date().toLocaleTimeString('en-IN', { hour12: false });
      setMessages(prev => {
        const updated = [...prev, { ...msg, timestamp, id: Date.now() }];
        return updated.slice(-50); // Keep last 50 messages
      });
      indexRef.current++;
    }, 2200);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (feedRef.current) {
      feedRef.current.scrollTop = feedRef.current.scrollHeight;
    }
  }, [messages]);

  return (
    <div className="live-feed glass-panel">
      <div className="feed-header">
        <div className="feed-title">
          <span className="pulse-dot"></span>
          SATELLITE UPLINK
        </div>
        <span className="feed-status">LIVE</span>
      </div>
      <div className="feed-messages" ref={feedRef}>
        {messages.map((msg) => (
          <div key={msg.id} className={`feed-msg feed-${msg.type}`}>
            <span className="feed-time">{msg.timestamp}</span>
            <span className="feed-text">{msg.text}</span>
          </div>
        ))}
        <div className="feed-cursor">_</div>
      </div>
    </div>
  );
}

export default LiveFeed;
