import jsonschema
import requests
import os

def test_ingest_valid_event_and_list(api_base_url):
    # Ingest valid event
    r = requests.post(f'{api_base_url}/ingest', json={
        'event_type': 'purchase',
        'traits': {
            'user_id': 'user_001',
            'consent_given': True,
            'source': 'website'
        },
        'event_properties': {
            'category': 'books',
            'product_id': 'p-123',
            'price': 19.99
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
    assert 'count' in body
    assert 'events' in body
    assert body['count'] >= 1
    assert isinstance(body['events'], list)

def test_reject_when_consent_not_given(api_base_url):
    # Ingest event without consent
    r = requests.post(f'{api_base_url}/ingest', json={
        'event_type': 'purchase',
        'traits': {
            'user_id': 'user_002',
            'consent_given': False
        }
    })
    assert r.status_code == 200
    body = r.json()
    assert body['status'] == 'ok'
    assert body['inserted_count'] == 0
    assert body['rejected_count'] == 1

def test_healthcheck(api_base_url):
    # Healthcheck
    r = requests.get(f'{api_base_url}/health')
    assert r.status_code == 200
    body = r.json()
    assert body['status'] == 'ok'