import os
import pytest
import httpx

class TestIngestIntegration:
    @pytest.fixture(scope="session")
    def api_base_url(self):
        base = os.environ.get("API_BASE_URL")
        assert base, "Set API base URL via environment"
        return base

    def test_ingest_valid_event_and_list(self, api_base_url):
        # Test ingest endpoint with valid event
        ingest_url = f"{api_base_url}/ingest"
        event_data = {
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
        
        response = httpx.post(ingest_url, json=event_data)
        assert response.status_code == 200
        
        response_data = response.json()
        assert response_data["status"] == "ok"
        assert response_data["inserted_count"] == 1
        assert response_data["rejected_count"] == 0
        
        # Test events endpoint to verify event was ingested
        events_url = f"{api_base_url}/events"
        response = httpx.get(events_url)
        assert response.status_code == 200
        
        # Verify that we have at least one event
        events_data = response.json()
        assert isinstance(events_data, list)
        assert len(events_data) >= 1