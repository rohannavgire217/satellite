import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import EventList from './components/EventList';
import PriorityList from './components/PriorityList';
import MapViewer from './components/MapViewer';
import ImpactAnalysis from './components/ImpactAnalysis';
import LoadingScreen from './components/LoadingScreen';

// Fallback data if backend is not reachable
const FALLBACK_EVENTS = [{
  id: "evt_001",
  name: "Assam Floods 2024",
  type: "flood",
  severity: "critical",
  date_detected: "2024-07-15",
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
  { id: "pz_001", name: "Nagaon Town Center", risk_score: 95, lat: 26.35, lng: 92.68, population_at_risk: 185000, recommended_action: "Immediate evacuation", status: "critical" },
  { id: "pz_002", name: "Morigaon River Banks", risk_score: 91, lat: 26.25, lng: 92.34, population_at_risk: 120000, recommended_action: "Deploy rescue teams", status: "critical" },
  { id: "pz_003", name: "Barpeta Road Corridor", risk_score: 82, lat: 26.32, lng: 91.0, population_at_risk: 95000, recommended_action: "Establish relief camps", status: "high" },
  { id: "pz_004", name: "Dhubri Riverside", risk_score: 78, lat: 26.02, lng: 89.97, population_at_risk: 78000, recommended_action: "Pre-position supplies", status: "high" },
  { id: "pz_005", name: "Cachar Lowlands", risk_score: 65, lat: 24.82, lng: 92.78, population_at_risk: 45000, recommended_action: "Monitor water levels", status: "warning" },
  { id: "pz_006", name: "Kamrup Rural", risk_score: 58, lat: 26.15, lng: 91.58, population_at_risk: 62000, recommended_action: "Alert local authorities", status: "warning" }
];

function App() {
  const [loading, setLoading] = useState(true);
  const [events, setEvents] = useState([]);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [impactData, setImpactData] = useState(null);
  const [floodExtent, setFloodExtent] = useState(null);
  const [priorityZones, setPriorityZones] = useState([]);
  const [mapCenter, setMapCenter] = useState([26.2, 91.7]);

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
          const [impactRes, floodRes, zonesRes] = await Promise.all([
            fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:8000'}/api/events/${event.id}/impact`),
            fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:8000'}/api/events/${event.id}/flood-extent`),
            fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:8000'}/api/events/${event.id}/priority-zones`),
          ]);

          if (impactRes.ok) setImpactData(await impactRes.json());
          if (floodRes.ok) setFloodExtent(await floodRes.json());
          if (zonesRes.ok) setPriorityZones(await zonesRes.json());
        }
      } catch (error) {
        console.warn('Using fallback data:', error.message);
        setEvents(FALLBACK_EVENTS);
        setSelectedEvent(FALLBACK_EVENTS[0]);
        setImpactData(FALLBACK_IMPACT);
        setFloodExtent(FALLBACK_FLOOD_EXTENT);
        setPriorityZones(FALLBACK_PRIORITY_ZONES);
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
  };

  if (loading) {
    return <LoadingScreen />;
  }

  return (
    <div className="app-container">
      <Header selectedEvent={selectedEvent} />
      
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
        
        <div className="center-map animate-slide-up" style={{ animationDelay: '0.2s' }}>
          <MapViewer 
            center={mapCenter} 
            floodExtent={floodExtent} 
            priorityZones={priorityZones} 
          />
        </div>
        
        <div className="sidebar-right animate-slide-up" style={{ animationDelay: '0.3s' }}>
          <ImpactAnalysis data={impactData} />
        </div>
      </div>
    </div>
  );
}

export default App;
