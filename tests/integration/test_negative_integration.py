import requests

def test_fetch_missing_event_returns_404(api_base_url):
    r = requests.get(f'{api_base_url}/events/999999')
    assert r.status_code == 404
