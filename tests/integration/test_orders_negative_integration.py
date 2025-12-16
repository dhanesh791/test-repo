import httpx
import pytest


def test_fetch_nonexistent_order_returns_404(api_base_url, auth_headers):
    """Test that fetching a non-existent order returns HTTP 404."""
    response = httpx.get(
        f"{api_base_url}/orders/999999",
        headers=auth_headers
    )
    assert response.status_code == 404


def test_unauthorized_access_to_orders_returns_401(api_base_url):
    """Test that accessing orders without authentication returns HTTP 401."""
    response = httpx.get(f"{api_base_url}/orders")
    assert response.status_code == 401


def test_invalid_order_data_submission_returns_400(api_base_url, auth_headers):
    """Test that submitting invalid order data returns HTTP 400."""
    # Send invalid data (missing required fields)
    invalid_order_data = {
        "invalid_field": "invalid_value"
    }
    
    response = httpx.post(
        f"{api_base_url}/orders",
        json=invalid_order_data,
        headers=auth_headers
    )
    assert response.status_code == 400
