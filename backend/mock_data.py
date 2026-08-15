from datetime import datetime, timedelta

# Events
EVENTS = [
    {
        "id": "evt_assam_flood_2024",
        "name": "Assam Floods 2024",
        "type": "flood",
        "severity": "critical",
        "date_detected": (datetime.now() - timedelta(days=5)).isoformat(),
        "status": "active",
        "center": [26.1, 91.7],
        "description": "Severe flooding across multiple districts in Assam due to heavy monsoon rains. Brahmaputra river flowing above danger levels."
    }
]

# Flood extent GeoJSON (Realistic coordinates around Assam districts like Nagaon, Morigaon, Barpeta, Dhubri)
FLOOD_EXTENT = {
    "type": "FeatureCollection",
    "features": [
        {
            "type": "Feature",
            "properties": {"name": "Morigaon District", "severity": "critical"},
            "geometry": {
                "type": "Polygon",
                "coordinates": [
                    [
                        [92.0, 26.2],
                        [92.5, 26.2],
                        [92.5, 26.5],
                        [92.0, 26.5],
                        [92.0, 26.2]
                    ]
                ]
            }
        },
        {
            "type": "Feature",
            "properties": {"name": "Barpeta District", "severity": "critical"},
            "geometry": {
                "type": "Polygon",
                "coordinates": [
                    [
                        [90.9, 26.2],
                        [91.1, 26.2],
                        [91.1, 26.4],
                        [90.9, 26.4],
                        [90.9, 26.2]
                    ]
                ]
            }
        },
        {
            "type": "Feature",
            "properties": {"name": "Dhubri District", "severity": "high"},
            "geometry": {
                "type": "Polygon",
                "coordinates": [
                    [
                        [89.9, 25.9],
                        [90.1, 25.9],
                        [90.1, 26.1],
                        [89.9, 26.1],
                        [89.9, 25.9]
                    ]
                ]
            }
        }
    ]
}

# Impact Statistics
IMPACT_STATS = {
    "affected_area_sqkm": 2540.5,
    "affected_population": 1500000,
    "damaged_roads_km": 450.2,
    "damaged_bridges": 12,
    "shelters_needed": 350,
    "crops_affected_hectares": 85000
}

# Priority Zones
PRIORITY_ZONES = [
    {
        "id": "pz_001",
        "name": "Zone A: Cachar (Silchar)",
        "risk_score": 98,
        "lat": 24.83,
        "lng": 92.77,
        "population_at_risk": 150000,
        "recommended_action": "Evacuate immediately. Dispatch NDRF boats.",
        "status": "critical",
        "confidence_score": 94,
        "context_factors": ["Record rainfall from Cyclone Remal", "Barak River breached embankments", "Low elevation terrain"],
        "consequences": ["Silchar town severely inundated", "Major highways cut off", "Power outages in 45% of district"],
        "evolution_trend": "Expanding rapidly"
    },
    {
        "id": "pz_002",
        "name": "Zone B: Karimganj Border",
        "risk_score": 92,
        "lat": 24.86,
        "lng": 92.35,
        "population_at_risk": 85000,
        "recommended_action": "Distribute relief materials and establish medical camps.",
        "status": "critical",
        "confidence_score": 89,
        "context_factors": ["Upstream flooding from neighboring hills", "Soil saturation at 98%"],
        "consequences": ["Widespread crop destruction", "12 villages isolated", "Risk of waterborne diseases"],
        "evolution_trend": "Expanding"
    },
    {
        "id": "pz_003",
        "name": "Zone C: Kaziranga National Park",
        "risk_score": 85,
        "lat": 26.58,
        "lng": 93.17,
        "population_at_risk": 0,
        "recommended_action": "Deploy wildlife rescue teams. Restrict highway traffic.",
        "status": "high",
        "confidence_score": 91,
        "context_factors": ["Brahmaputra flowing above danger mark", "Forest cover waterlogged"],
        "consequences": ["High threat to rhino population", "Animal migration to highways", "Anti-poaching camps submerged"],
        "evolution_trend": "Stable but critical"
    },
    {
        "id": "pz_004",
        "name": "Zone D: Nagaon Plains",
        "risk_score": 75,
        "lat": 26.35,
        "lng": 92.68,
        "population_at_risk": 60000,
        "recommended_action": "Monitor Kopili river levels. Prepare relief camps.",
        "status": "moderate",
        "confidence_score": 82,
        "context_factors": ["Kopili River rising", "Continuous moderate rainfall"],
        "consequences": ["Agricultural land partially flooded", "Minor road blockages"],
        "evolution_trend": "Receding slowly"
    },
    {
        "id": "pz_005",
        "name": "Zone E: Dhubri Lowlands",
        "risk_score": 88,
        "lat": 26.02,
        "lng": 89.98,
        "population_at_risk": 110000,
        "recommended_action": "Emergency food supply drop required.",
        "status": "high",
        "confidence_score": 86,
        "context_factors": ["Downstream accumulation of floodwaters", "Poor drainage infrastructure"],
        "consequences": ["Extensive riverbank erosion", "Thousands displaced to higher ground"],
        "evolution_trend": "Expanding"
    }
]

# Imagery Metadata
IMAGERY = {
    "before_event": "https://placeholder.tiles.url/before/{z}/{x}/{y}.png",
    "after_event": "https://placeholder.tiles.url/after/{z}/{x}/{y}.png",
    "resolution_meters": 10.0,
    "source": "Sentinel-2"
}

# Timeline Data for Assam Floods 2024
TIMELINE_DATA = [
    {
        "date": "2024-05-28",
        "label": "Cyclone Remal Impact",
        "affected_districts": 4,
        "affected_population": 50000,
        "severity": "moderate"
    },
    {
        "date": "2024-06-02",
        "label": "First Wave Peak",
        "affected_districts": 13,
        "affected_population": 535000,
        "severity": "high"
    },
    {
        "date": "2024-06-20",
        "label": "Second Wave (Inundation)",
        "affected_districts": 22,
        "affected_population": 1200000,
        "severity": "critical"
    },
    {
        "date": "2024-07-03",
        "label": "Third Wave (Brahmaputra Breach)",
        "affected_districts": 29,
        "affected_population": 2100000,
        "severity": "critical"
    }
]

