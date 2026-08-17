import React, { useState, useEffect, useCallback } from 'react';
import Header from '../components/Header';
import EventList from '../components/EventList';
import PriorityList from '../components/PriorityList';
import MapViewer from '../components/MapViewer';
import ImpactAnalysis from '../components/ImpactAnalysis';
import LoadingScreen from '../components/LoadingScreen';
import TemporalSlider from '../components/TemporalSlider';
import ExplainabilityPanel from '../components/ExplainabilityPanel';
import LiveFeed from '../components/LiveFeed';
import RadarSweep from '../components/RadarSweep';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

// Fallback data if backend is not reachable
const FALLBACK_EVENTS = [{
  id: "evt_assam_flood_2026",
  name: "Assam Floods 2026",
  type: "flood",
  severity: "critical",
  date_detected: "2026-07-20",
  status: "active",
  center: [26.2, 91.7],
  description: "Severe flooding across multiple districts in Assam due to heavy monsoon rainfall and Brahmaputra river overflow."
}];

const FALLBACK_IMPACT = {
  affected_area_sqkm: 3250,
  affected_population: 1850000,
  damaged_roads_km: 480,
  damaged_bridges: 23,
  shelters_needed: 156,
  crops_affected_hectares: 89000
};

const FALLBACK_FLOOD_EXTENT = {
  type: "FeatureCollection",
  features: [
    {
      type: "Feature",
      properties: { name: "Nagaon District", severity: "critical" },
      geometry: {
        type: "Polygon",
        coordinates: [[[92.5, 26.3], [92.8, 26.3], [92.8, 26.5], [92.5, 26.5], [92.5, 26.3]]]
      }
    },
    {
      type: "Feature",
      properties: { name: "Morigaon District", severity: "critical" },
      geometry: {
        type: "Polygon",
        coordinates: [[[92.1, 26.2], [92.4, 26.2], [92.4, 26.4], [92.1, 26.4], [92.1, 26.2]]]
      }
    },
    {
      type: "Feature",
      properties: { name: "Barpeta District", severity: "high" },
      geometry: {
        type: "Polygon",
        coordinates: [[[90.9, 26.3], [91.2, 26.3], [91.2, 26.5], [90.9, 26.5], [90.9, 26.3]]]
      }
    },
    {
      type: "Feature",
      properties: { name: "Dhubri District", severity: "high" },
      geometry: {
        type: "Polygon",
        coordinates: [[[89.9, 26.0], [90.2, 26.0], [90.2, 26.2], [89.9, 26.2], [89.9, 26.0]]]
      }
    },
    {
      type: "Feature",
      properties: { name: "Cachar District", severity: "moderate" },
      geometry: {
        type: "Polygon",
        coordinates: [[[92.7, 24.7], [93.0, 24.7], [93.0, 24.9], [92.7, 24.9], [92.7, 24.7]]]
      }
    }
  ]
};

const FALLBACK_PRIORITY_ZONES = [
  {
    "id": "pz_001", "name": "Zone A: Cachar (Silchar)", "risk_score": 98, "lat": 24.83, "lng": 92.77, "population_at_risk": 150000, "recommended_action": "Evacuate immediately", "status": "critical", "confidence_score": 94, "context_factors": ["Record rainfall from Cyclone Remal", "Barak River breached embankments"], "consequences": ["Silchar town severely inundated"], "evolution_trend": "Expanding rapidly"
  }
];

const FALLBACK_TIMELINE = [
    { "date": "2026-07-19", "label": "Heavy Monsoon Onset", "affected_districts": 4, "affected_population": 50000, "severity": "moderate" },
    { "date": "2026-07-25", "label": "First Wave Peak", "affected_districts": 13, "affected_population": 535000, "severity": "high" },
    { "date": "2026-08-10", "label": "Second Wave (Inundation)", "affected_districts": 22, "affected_population": 1200000, "severity": "critical" }
];

function Dashboard() {
  const navigate = useNavigate();
  const { logout } = useAuth();
  
  const [loading, setLoading] = useState(true);
  const [events, setEvents] = useState([]);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [impactData, setImpactData] = useState(null);
  const [floodExtent, setFloodExtent] = useState(null);
  const [priorityZones, setPriorityZones] = useState([]);
  const [timelineData, setTimelineData] = useState([]);
  const [timeIndex, setTimeIndex] = useState(0);
  const [mapCenter, setMapCenter] = useState([26.2, 91.7]);
  const [selectedZoneForPanel, setSelectedZoneForPanel] = useState(null);
  const [scanComplete, setScanComplete] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const saved = localStorage.getItem('theme');
    return saved ? saved === 'dark' : true;
  });

  const handleScanComplete = useCallback(() => {
    setScanComplete(true);
  }, []);

  const toggleTheme = useCallback(() => {
    setIsDarkMode(prev => {
      const newMode = !prev;
      localStorage.setItem('theme', newMode ? 'dark' : 'light');
      if (newMode) {
        document.documentElement.classList.remove('light-theme');
      } else {
        document.documentElement.classList.add('light-theme');
      }
      return newMode;
    });
  }, []);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.remove('light-theme');
    } else {
      document.documentElement.classList.add('light-theme');
    }
  }, [isDarkMode]);

  useEffect(() => {
    // Simulate initial data loading and attempt to fetch from backend
    const initializeData = async () => {
      try {
        const response = await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:8000'}/api/events`);
        if (!response.ok) throw new Error('Backend not available');
        const data = await response.json();
        setEvents(data);
        if (data.length > 0) {
          const event = data[0];
          setSelectedEvent(event);
          setMapCenter(event.center);

          // Fetch event-specific data in parallel
          const [impactRes, floodRes, zonesRes, timelineRes] = await Promise.all([
            fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:8000'}/api/events/${event.id}/impact`),
            fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:8000'}/api/events/${event.id}/flood-extent`),
            fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:8000'}/api/events/${event.id}/priority-zones`),
            fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:8000'}/api/events/${event.id}/timeline`),
          ]);

          if (impactRes.ok) setImpactData(await impactRes.json());
          if (floodRes.ok) setFloodExtent(await floodRes.json());
          if (zonesRes.ok) setPriorityZones(await zonesRes.json());
          if (timelineRes.ok) {
            const tl = await timelineRes.json();
            setTimelineData(tl);
            setTimeIndex(tl.length - 1);
          }
        }
      } catch (error) {
        console.warn('Using fallback data:', error.message);
        setEvents(FALLBACK_EVENTS);
        setSelectedEvent(FALLBACK_EVENTS[0]);
        setImpactData(FALLBACK_IMPACT);
        setFloodExtent(FALLBACK_FLOOD_EXTENT);
        setPriorityZones(FALLBACK_PRIORITY_ZONES);
        setTimelineData(FALLBACK_TIMELINE);
        setTimeIndex(FALLBACK_TIMELINE.length - 1);
      } finally {
        setTimeout(() => setLoading(false), 2000);
      }
    };

    initializeData();
  }, []);

  const handleSelectEvent = (event) => {
    setSelectedEvent(event);
    setMapCenter(event.center);
    // In a real app, you'd fetch the specific event data here
  };

  const handleSelectZone = (zone) => {
    setMapCenter([zone.lat, zone.lng]);
    setSelectedZoneForPanel(zone);
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (loading) {
    return <LoadingScreen />;
  }

  return (
    <div className="app-container">
      <Header 
        selectedEvent={selectedEvent} 
        priorityZones={priorityZones} 
        impactData={impactData} 
        onRefresh={() => window.location.reload()} 
        onToggleFullscreen={() => {
          if (!document.fullscreenElement) {
            document.documentElement.requestFullscreen();
          } else {
            document.exitFullscreen();
          }
        }}
        isDarkMode={isDarkMode}
        onToggleTheme={toggleTheme}
        onLogout={handleLogout}
      />
      
      <div className="main-content">
        <div className="sidebar-left animate-slide-up" style={{ animationDelay: '0.1s' }}>
          <EventList 
            events={events} 
            selectedEvent={selectedEvent} 
            onSelectEvent={handleSelectEvent} 
          />
          <PriorityList 
            zones={priorityZones} 
            onSelectZone={handleSelectZone}
          />
        </div>
        
        <div className="center-map animate-slide-up" style={{ animationDelay: '0.2s', position: 'relative' }}>
          <MapViewer 
            center={mapCenter} 
            floodExtent={scanComplete ? floodExtent : null} 
            priorityZones={scanComplete ? priorityZones : []} 
          />
          {!scanComplete && (
            <RadarSweep onComplete={handleScanComplete} />
          )}
          {scanComplete && (
            <TemporalSlider 
              timelineData={timelineData} 
              currentIndex={timeIndex} 
              onChange={setTimeIndex} 
            />
          )}
          <ExplainabilityPanel 
            zone={selectedZoneForPanel} 
            onClose={() => setSelectedZoneForPanel(null)} 
          />
        </div>
        
        <div className="sidebar-right animate-slide-up" style={{ animationDelay: '0.3s' }}>
          <ImpactAnalysis data={scanComplete ? impactData : null} />
          <LiveFeed />
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
