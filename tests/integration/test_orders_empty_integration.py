import httpx
import pytest


def test_no_orders_message_display(api_base_url, auth_headers):
    """Test that the orders page displays appropriate message when user has no orders."""
    # Get orders list for user with no orders
    response = httpx.get(
        f"{api_base_url}/orders",
        headers=auth_headers
    )
    
    # Assert successful response
    assert response.status_code == 200
    
    # Parse response
    body = response.json()
    
    # Validate response structure
    assert "orders" in body
    assert isinstance(body["orders"], list)
    
    # For users with no orders, the list should be empty
    assert len(body["orders"]) == 0
    
    # Alternative implementation if API returns a specific message
    # (This would depend on the actual API implementation)
    # assert "message" in body
    # assert "no orders" in body["message"].lower()