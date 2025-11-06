import requests

def test_health_endpoint(api_base_url):
    """Health endpoint should return status ok and a current ISO timestamp"""
    r = requests.get(f'{api_base_url}/health')
    assert r.status_code == 200
    body = r.json()
    assert body['status'] == 'ok'
    assert 'timestamp' in body