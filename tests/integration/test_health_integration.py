import pytest
import requests

def test_health_check(api_base_url):
    """Test that the health check endpoint returns 200 OK."""
    response = requests.get(f'{api_base_url}/health')
    assert response.status_code == 200
    assert response.json() == {'status': 'OK'}