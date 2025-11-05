import httpx

def test_reject_event_without_consent(api_base_url):
    """Test that the ingest endpoint rejects events when consent is not given"""
    ingest_url = f"{api_base_url}/ingest"
    event_data = {
        "event_type": "purchase",
        "traits": {
            "user_id": "u2",
            "consent_given": False
        }
    }
    
    response = httpx.post(ingest_url, json=event_data)
    assert response.status_code == 200
    
    response_data = response.json()
    assert response_data["status"] == "ok"
    assert response_data["inserted_count"] == 0
    assert response_data["rejected_count"] == 1