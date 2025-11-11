import pytest
import requests

def test_health_endpoint_returns_200(api_base_url):
    """Test that the health endpoint returns HTTP 200 OK"""
    response = requests.get(f'{api_base_url}/health')
    assert response.status_code == 200
    assert response.json() is not None