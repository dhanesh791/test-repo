import requests
import pytest

def test_health_endpoint(api_base_url):
    """Test that health endpoint returns status ok and a current ISO timestamp"""
    r = requests.get(f'{api_base_url}/health')
    assert r.status_code == 200
    body = r.json()
    assert body['status'] == 'ok'
    assert 'timestamp' in body

def test_ingest_valid_event_then_list(api_base_url):
    """Test ingesting a valid event and then listing events"""
    # Ingest valid event
    r = requests.post(f'{api_base_url}/ingest', json={
        'event_type': 'purchase',
        'traits': {
            'user_id': 'u1',
            'consent_given': True
        },
        'event_properties': {
            'category': 'books',
            'price': 9.99
        }
    })
    
    assert r.status_code == 200
    body = r.json()
    assert body['status'] == 'ok'
    assert body['inserted_count'] == 1
    assert body['rejected_count'] == 0
    
    # List events
    r = requests.get(f'{api_base_url}/events')
    assert r.status_code == 200
    body = r.json()
    assert isinstance(body, list)
    assert len(body) >= 1

def test_reject_event_without_consent(api_base_url):
    """Test that event ingestion is rejected when consent is not given"""
    # Attempt to ingest an event without consent
    r = requests.post(f'{api_base_url}/ingest', json={
        'event_type': 'purchase',
        'traits': {
            'user_id': 'u2',
            'consent_given': False
        },
        'event_properties': {
            'category': 'books',
            'price': 19.99
        }
    })
    
    # Verify the response status code
    assert r.status_code == 400, f"Expected 400 but got {r.status_code}"
    
    # Verify the response body contains expected fields
    body = r.json()
    assert 'error' in body, "Response should contain an 'error' field"
    assert 'message' in body, "Response should contain a 'message' field"