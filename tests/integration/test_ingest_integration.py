import pytest
import requests

def test_ingest_valid_event_and_list(api_base_url):
    # Ingest valid event
    ingest_response = requests.post(f'{api_base_url}/ingest', json={
        'event_type': 'purchase',
        'traits': {'user_id': 'u1', 'consent_given': True},
        'event_properties': {'category': 'books', 'price': 9.99}
    })
    assert ingest_response.status_code == 200
    ingest_body = ingest_response.json()
    assert ingest_body['status'] == 'ok'

    # List events
    events_response = requests.get(f'{api_base_url}/events')
    assert events_response.status_code == 200
    events_body = events_response.json()
    assert isinstance(events_body, list)


def test_health(api_base_url):
    # Health check
    health_response = requests.get(f'{api_base_url}/health')
    assert health_response.status_code == 200