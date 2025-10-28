import httpx

def test_fetch_missing_order_returns_404(api_base_url):
    response = httpx.get(f'{api_base_url}/orders/999999')
    assert response.status_code == 404