import jsonschema
import requests
import time
import os

def test_health_endpoint(api_base_url):
    """Health endpoint should return 200 and a JSON body with status 'ok' and a current ISO timestamp field named 'time'."""
    r = requests.get(f'{api_base_url}/health')
    assert r.status_code == 200
    body = r.json()
    assert body['status'] == 'ok'
    assert 'time' in body
    # Basic timestamp validation - should be ISO format
    assert isinstance(body['time'], str)


def test_ingest_valid_event(api_base_url):
    """POST /ingest with a valid purchase event should return 200 with status 'ok', inserted_count 1 and rejected_count 0; afterwards GET /events should return 200 and include at least one event."""
    event = {
        'user_id': 'u1',
        'consent_given': True,
        'category': 'books',
        'price': 9.99,
        'event_type': 'purchase'
    }
    r = requests.post(f'{api_base_url}/ingest', json=event)
    assert r.status_code == 200
    body = r.json()
    assert body['status'] == 'ok'
    assert body['inserted_count'] == 1
    assert body['rejected_count'] == 0

    # Verify the event was stored
    r = requests.get(f'{api_base_url}/events')
    assert r.status_code == 200
    body = r.json()
    assert 'count' in body
    assert 'events' in body
    assert isinstance(body['count'], int)
    assert isinstance(body['events'], list)
    assert len(body['events']) >= 1


def test_ingest_consent_false(api_base_url):
    """POST /ingest with consent_given=false should still return 200 but count it as rejected."""
    event = {
        'user_id': 'u2',
        'consent_given': False,
        'category': 'electronics',
        'price': 199.99,
        'event_type': 'purchase'
    }
    r = requests.post(f'{api_base_url}/ingest', json=event)
    assert r.status_code == 200
    body = r.json()
    assert body['status'] == 'ok'
    assert body['inserted_count'] == 0
    assert body['rejected_count'] == 1


def test_ingest_missing_event_type(api_base_url):
    """POST /ingest missing event_type should be counted as rejected."""
    event = {
        'user_id': 'u3',
        'consent_given': True,
        'category': 'books',
        'price': 14.99
        # Missing event_type
    }
    r = requests.post(f'{api_base_url}/ingest', json=event)
    assert r.status_code == 200
    body = r.json()
    assert body['status'] == 'ok'
    assert body['inserted_count'] == 0
    assert body['rejected_count'] == 1
    # Check that rejected payload contains error_code
    assert 'rejected' in body
    assert len(body['rejected']) >= 1
    rejected_event = body['rejected'][0]
    assert 'error_code' in rejected_event


def test_ingest_array_events(api_base_url):
    """POST /ingest with an array of two events should return 200 with inserted_count 1 and rejected_count 1."""
    events = [
        {
            'user_id': 'u4',
            'consent_given': True,
            'category': 'books',
            'price': 9.99,
            'event_type': 'purchase'
        },
        {
            'user_id': 'u5',
            'consent_given': False,
            'category': 'electronics',
            'price': 299.99,
            'event_type': 'purchase'
        }
    ]
    r = requests.post(f'{api_base_url}/ingest', json=events)
    assert r.status_code == 200
    body = r.json()
    assert body['status'] == 'ok'
    assert body['inserted_count'] == 1
    assert body['rejected_count'] == 1


def test_get_events(api_base_url):
    """GET /events should return 200 and a JSON object with integer 'count' and array 'events'."""
    r = requests.get(f'{api_base_url}/events')
    assert r.status_code == 200
    body = r.json()
    assert 'count' in body
    assert 'events' in body
    assert isinstance(body['count'], int)
    assert isinstance(body['events'], list)


# Schema validation for events
EVENTS_SCHEMA = {
    'type': 'object',
    'required': ['count', 'events'],
    'properties': {
        'count': {'type': 'integer'},
        'events': {
            'type': 'array',
            'items': {
                'type': 'object',
                'required': ['user_id', 'consent_given', 'category', 'price', 'event_type'],
                'properties': {
                    'user_id': {'type': 'string'},
                    'consent_given': {'type': 'boolean'},
                    'category': {'type': 'string'},
                    'price': {'type': 'number'},
                    'event_type': {'type': 'string'}
                }
            }
        }
    }
}

def test_events_schema_validation(api_base_url):
    """Validate the schema of the events endpoint response."""
    r = requests.get(f'{api_base_url}/events')
    assert r.status_code == 200
    body = r.json()
    jsonschema.validate(instance=body, schema=EVENTS_SCHEMA)
