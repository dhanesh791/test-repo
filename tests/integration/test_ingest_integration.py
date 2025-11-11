import pytest
import requests

def test_ingest_valid_event_and_list(api_base_url):
    """Test ingesting a valid event and then listing events"""
    # Ingest a valid purchase event
    ingest_data = {
        "event_type": "purchase",
        "traits": {
            "user_id": "u1",
            "consent_given": True
        },
        "event_properties": {
            "category": "books",
            "price": 9.99
        }
    }
    
    response = requests.post(f'{api_base_url}/ingest', json=ingest_data)
    assert response.status_code == 200
    
    # Verify response fields
    body = response.json()
    assert body["status"] == "ok"
    
    # List events to verify the event was stored
    response = requests.get(f'{api_base_url}/events')
    assert response.status_code == 200
    
    # Verify that events are returned
    body = response.json()
    assert "count" in body
    assert "events" in body
    assert isinstance(body["count"], int)
    assert isinstance(body["events"], list)
    assert body["count"] >= 1