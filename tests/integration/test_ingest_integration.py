import pytest
import requests

def test_ingest_valid_event_and_list(api_base_url):
    # Ingest valid event
    ingest_data = {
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
    
    response = requests.post(f'{api_base_url}/ingest', json=ingest_data)
    assert response.status_code == 200
    
    # Verify response body fields
    body = response.json()
    assert body['status'] == 'ok'
    
    # List events to verify ingestion
    response = requests.get(f'{api_base_url}/events')
    assert response.status_code == 200
    
    # Verify that events endpoint returns a list
    events = response.json()
    assert isinstance(events, list)
