import requests

def test_healthcheck(api_base_url):
    # Healthcheck
    r = requests.get(f'{api_base_url}/health')
    assert r.status_code == 200
    body = r.json()
    assert body['status'] == 'ok'