import requests

def test_health_check(api_base_url):
    r = requests.get(f'{api_base_url}/health')
    assert r.status_code == 200
    assert r.json()['status'] == 'ok'