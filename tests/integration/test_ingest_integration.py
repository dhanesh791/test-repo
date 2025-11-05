import requests
import pytest


def test_ingest_valid_event_and_list(api_base_url):
    # Test POST /ingest with valid event
    ingest_payload = {
        'event_type': 'purchase',
        'traits': {
            'user_id': 'u1',
            'consent_given': True
        },
        'event_properties': {
            'category': 'books',
            'price': 9.99
        }
    }
    r = requests.post(f'{api_base_url}/ingest', json=ingest_payload)
    assert r.status_code == 200
    body = r.json()
    assert body['status'] == 'ok'
    assert body['inserted_count'] == 1
    assert body['rejected_count'] == 0

    # Test GET /events
    r = requests.get(f'{api_base_url}/events')
    assert r.status_code == 200
    body = r.json()
    # Basic validation that we get a list of events
    assert isinstance(body, list)
