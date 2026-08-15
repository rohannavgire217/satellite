from fastapi import APIRouter, HTTPException
from mock_data import EVENTS, FLOOD_EXTENT, IMPACT_STATS, PRIORITY_ZONES, IMAGERY, TIMELINE_DATA

router = APIRouter()

@router.get("/events")
def get_events():
    return EVENTS

@router.get("/events/{event_id}")
def get_event(event_id: str):
    event = next((e for e in EVENTS if e["id"] == event_id), None)
    if not event:
        raise HTTPException(status_code=404, detail="Event not found")
    return event

@router.get("/events/{event_id}/imagery")
def get_imagery(event_id: str):
    if event_id != "evt_assam_flood_2026":
        raise HTTPException(status_code=404, detail="Imagery not found for this event")
    return IMAGERY

@router.get("/events/{event_id}/impact")
def get_impact(event_id: str):
    if event_id != "evt_assam_flood_2026":
        raise HTTPException(status_code=404, detail="Impact data not found for this event")
    return IMPACT_STATS

@router.get("/events/{event_id}/flood-extent")
def get_flood_extent(event_id: str):
    if event_id != "evt_assam_flood_2026":
        raise HTTPException(status_code=404, detail="Flood extent not found for this event")
    return FLOOD_EXTENT

@router.get("/events/{event_id}/priority-zones")
def get_priority_zones(event_id: str):
    if event_id != "evt_assam_flood_2026":
        raise HTTPException(status_code=404, detail="Priority zones not found for this event")
    return PRIORITY_ZONES

@router.get("/events/{event_id}/timeline")
def get_timeline(event_id: str):
    if event_id != "evt_assam_flood_2026":
        raise HTTPException(status_code=404, detail="Timeline not found for this event")
    return TIMELINE_DATA
