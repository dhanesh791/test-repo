import httpx


def test_create_then_fetch_order(api_base_url):
    # create
    response = httpx.post(f'{api_base_url}/orders', json={'item': 'book', 'qty': 1})
    assert response.status_code == 201
    order_id = response.json()['id']

    # fetch
    response = httpx.get(f'{api_base_url}/orders/{order_id}')
    assert response.status_code == 200
    body = response.json()
    assert body['id'] == order_id


def test_fetch_missing_order_returns_404(api_base_url):
    response = httpx.get(f'{api_base_url}/orders/999999')
    assert response.status_code == 404