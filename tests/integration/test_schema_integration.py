import jsonschema
import httpx

ORDER_SCHEMA = {
  'type': 'object',
  'required': ['id','item','qty','status'],
  'properties': {
    'id': {'type': 'integer'},
    'item': {'type': 'string'},
    'qty': {'type': 'integer'},
    'status': {'type': 'string'}
  }
}

def test_schema_validation(api_base_url):
    response = httpx.post(f'{api_base_url}/orders', json={'item': 'pen', 'qty': 2})
    assert response.status_code == 201
    body = response.json()
    jsonschema.validate(instance=body, schema=ORDER_SCHEMA)