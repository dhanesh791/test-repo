import os

import pytest

@pytest.fixture(scope='session')
def api_base_url():
    base = os.environ.get('API_BASE_URL')
    assert base, 'Set API base URL via environment'
    return base

@pytest.fixture(scope='session')
def auth_headers():
    token = os.environ.get('API_TOKEN')
    return {'Authorization': f'Bearer {token}'} if token else {}

@pytest.fixture(scope='function')
def variables():
    return {}
