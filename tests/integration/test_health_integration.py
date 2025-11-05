import pytest
import requests

def test_health(api_base_url):
    # Health check
    health_response = requests.get(f'{api_base_url}/health')
    assert health_response.status_code == 200