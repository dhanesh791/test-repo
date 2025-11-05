import requests

def test_reject_when_consent_not_given(api_base_url):
    # Test POST /ingest with event where consent is not given
    ingest_payload = {
        'event_type': 'purchase',
        'traits': {
            'user_id': 'u2',
            'consent_given': False
        }
    }
    r = requests.post(f'{api_base_url}/ingest', json=ingest_payload)
    assert r.status_code == 200
    body = r.json()
    assert body['status'] == 'ok'
    assert body['inserted_count'] == 0
    assert body['rejected_count'] == 1
