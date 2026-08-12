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
        "name": "Barpeta Lowlands",
        "risk_score": 95,
        "lat": 26.3,
        "lng": 91.0,
        "population_at_risk": 45000,
        "recommended_action": "Evacuate immediately. Dispatch rescue boats.",
        "status": "critical"
    },
    {
        "id": "pz_002",
        "name": "Morigaon River Banks",
        "risk_score": 88,
        "lat": 26.4,
        "lng": 92.2,
        "population_at_risk": 32000,
        "recommended_action": "Distribute relief materials and establish medical camps.",
        "status": "high"
    },
    {
        "id": "pz_003",
        "name": "Dhubri Border Villages",
        "risk_score": 92,
        "lat": 26.0,
        "lng": 90.0,
        "population_at_risk": 55000,
        "recommended_action": "Emergency food supply drop required.",
        "status": "critical"
    },
    {
        "id": "pz_004",
        "name": "Nagaon Plains",
        "risk_score": 75,
        "lat": 26.3,
        "lng": 92.6,
        "population_at_risk": 20000,
        "recommended_action": "Monitor water levels closely.",
        "status": "moderate"
    },
    {
        "id": "pz_005",
        "name": "Cachar Valley",
        "risk_score": 85,
        "lat": 24.8,
        "lng": 92.8,
        "population_at_risk": 28000,
        "recommended_action": "Relocate population to higher grounds.",
        "status": "high"
    },
    {
        "id": "pz_006",
        "name": "Kamrup Rural",
        "risk_score": 90,
        "lat": 26.1,
        "lng": 91.4,
        "population_at_risk": 40000,
        "recommended_action": "Deploy additional SDRF teams.",
        "status": "critical"
    }
]

# Imagery Metadata
IMAGERY = {
    "before_event": "https://placeholder.tiles.url/before/{z}/{x}/{y}.png",
    "after_event": "https://placeholder.tiles.url/after/{z}/{x}/{y}.png",
    "resolution_meters": 10.0,
    "source": "Sentinel-2"
}
