import jsonschema
import httpx
import pytest

event_schema = {
    "type": "object",
    "required": ["id", "user_id", "consent_given", "category", "price"],
    "properties": {
        "id": {"type": "integer"},
        "user_id": {"type": "string"},
        "consent_given": {"type": "boolean"},
        "category": {"type": "string"},
        "price": {"type": "number"}
    }
}

events_list_schema = {
    "type": "object",
    "required": ["count", "events"],
    "properties": {
        "count": {"type": "integer"},
        "events": {"type": "array", "items": event_schema}
    }
}

def test_ingest_valid_event(api_base_url):
    # POST /ingest a valid purchase event
    response = httpx.post(
        f"{api_base_url}/ingest",
        json={
            "user_id": "u1",
            "consent_given": True,
            "category": "books",
            "price": 9.99
        }
    )
    assert response.status_code == 200
    body = response.json()
    assert body["status"] == "ok"
    assert body["inserted_count"] == 1
    assert body["rejected_count"] == 0

    # Validate response schema
    jsonschema.validate(instance=body, schema={
        "type": "object",
        "required": ["status", "inserted_count", "rejected_count"],
        "properties": {
            "status": {"type": "string"},
            "inserted_count": {"type": "integer"},
            "rejected_count": {"type": "integer"}
        }
    })

def test_ingest_invalid_event(api_base_url):
    # POST /ingest with consent_given=false
    response = httpx.post(
        f"{api_base_url}/ingest",
        json={
            "user_id": "u2",
            "consent_given": False,
            "category": "electronics",
            "price": 199.99
        }
    )
    assert response.status_code == 200
    body = response.json()
    assert body["inserted_count"] == 0
    assert body["rejected_count"] == 1

    # Validate response schema
    jsonschema.validate(instance=body, schema={
        "type": "object",
        "required": ["status", "inserted_count", "rejected_count"],
        "properties": {
            "status": {"type": "string"},
            "inserted_count": {"type": "integer"},
            "rejected_count": {"type": "integer"}
        }
    })

def test_list_events(api_base_url):
    # GET /events to list stored events
    response = httpx.get(f"{api_base_url}/events")
    assert response.status_code == 200
    body = response.json()
    assert "count" in body
    assert "events" in body
    assert isinstance(body["count"], int)
    assert isinstance(body["events"], list)

    # Validate events list schema
    jsonschema.validate(instance=body, schema=events_list_schema)

    # Verify at least one event exists
    assert body["count"] >= 1