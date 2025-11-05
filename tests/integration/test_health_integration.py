import httpx

def test_health_endpoint(api_base_url):
    """Test that the health endpoint returns 200 with status 'ok'"""
    response = httpx.get(f'{api_base_url}/health')
    assert response.status_code == 200
    assert response.json()['status'] == 'ok'