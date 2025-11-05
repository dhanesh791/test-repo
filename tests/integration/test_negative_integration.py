import requests

def test_health(api_base_url):
    r = requests.get(f'{api_base_url}/health')
    assert r.status_code == 200
    assert r.json()['status'] == 'ok'

def test_ingest_valid_event_and_list(api_base_url):
    # Ingest valid event
    r = requests.post(f'{api_base_url}/ingest', json={'event_type': 'purchase', 'traits': {'user_id': 'u1', 'consent_given': True}, 'event_properties': {'category': 'books', 'price': 9.99}})
    assert r.status_code == 200
    body = r.json()
    assert body['status'] == 'ok'
    assert body['inserted_count'] == 1
    assert body['rejected_count'] == 0

    # List events
    r = requests.get(f'{api_base_url}/events')
    assert r.status_code == 200
    assert r.json() is not None

def test_reject_when_consent_not_given(api_base_url):
    # Ingest event without consent
    r = requests.post(f'{api_base_url}/ingest', json={'event_type': 'purchase', 'traits': {'user_id': 'u2', 'consent_given': False}})
    assert r.status_code == 200
    body = r.json()
    assert body['status'] == 'ok'
    assert body['inserted_count'] == 0
    assert body['rejected_count'] == 1