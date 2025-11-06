import requests

def test_reject_event_without_consent(api_base_url):
    """Reject event when consent is not given for ingest"""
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
