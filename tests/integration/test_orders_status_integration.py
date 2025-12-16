import httpx
import pytest


def test_pending_order_status_display(api_base_url, auth_headers):
    """Test that Pending orders display correct status with no tracking link."""
    # Create a pending order
    order_data = {
        "status": "Pending"
    }
    
    # Create order
    response = httpx.post(
        f"{api_base_url}/orders",
        json=order_data,
        headers=auth_headers
    )
    assert response.status_code == 201
    order_id = response.json()["id"]
    
    try:
        # Get orders list
        response = httpx.get(
            f"{api_base_url}/orders",
            headers=auth_headers
        )
        assert response.status_code == 200
        
        # Parse response
        body = response.json()
        orders = body["orders"]
        
        # Find our pending order
        pending_order = None
        for order in orders:
            if order["id"] == order_id:
                pending_order = order
                break
        
        assert pending_order is not None, "Created pending order not found in orders list"
        assert pending_order["status"] == "Pending"
        # Verify no tracking link is present
        assert "tracking_number" not in pending_order or pending_order["tracking_number"] is None
        assert "tracking_url" not in pending_order or pending_order["tracking_url"] is None
    finally:
        # Cleanup - delete the created order
        httpx.delete(
            f"{api_base_url}/orders/{order_id}",
            headers=auth_headers
        )


def test_shipped_order_tracking_link_functionality(api_base_url, auth_headers):
    """Test that Shipped orders display correct status with tracking link."""
    # Create a shipped order with tracking info
    order_data = {
        "status": "Shipped",
        "tracking_number": "123456789",
        "tracking_url": "https://carrier.example/track/123456789"
    }
    
    # Create order
    response = httpx.post(
        f"{api_base_url}/orders",
        json=order_data,
        headers=auth_headers
    )
    assert response.status_code == 201
    order_id = response.json()["id"]
    
    try:
        # Get orders list
        response = httpx.get(
            f"{api_base_url}/orders",
            headers=auth_headers
        )
        assert response.status_code == 200
        
        # Parse response
        body = response.json()
        orders = body["orders"]
        
        # Find our shipped order
        shipped_order = None
        for order in orders:
            if order["id"] == order_id:
                shipped_order = order
                break
        
        assert shipped_order is not None, "Created shipped order not found in orders list"
        assert shipped_order["status"] == "Shipped"
        # Verify tracking link is present
        assert "tracking_number" in shipped_order
        assert shipped_order["tracking_number"] == "123456789"
        assert "tracking_url" in shipped_order
        assert shipped_order["tracking_url"] == "https://carrier.example/track/123456789"
        
        # Test that tracking URL is accessible (basic check)
        tracking_response = httpx.get(shipped_order["tracking_url"])
        # We expect either a successful response or a redirect
        assert tracking_response.status_code in [200, 301, 302]
    finally:
        # Cleanup - delete the created order
        httpx.delete(
            f"{api_base_url}/orders/{order_id}",
            headers=auth_headers
        )


def test_delivered_order_status_display(api_base_url, auth_headers):
    """Test that Delivered orders display correct status with no tracking link."""
    # Create a delivered order
    order_data = {
        "status": "Delivered"
    }
    
    # Create order
    response = httpx.post(
        f"{api_base_url}/orders",
        json=order_data,
        headers=auth_headers
    )
    assert response.status_code == 201
    order_id = response.json()["id"]
    
    try:
        # Get orders list
        response = httpx.get(
            f"{api_base_url}/orders",
            headers=auth_headers
        )
        assert response.status_code == 200
        
        # Parse response
        body = response.json()
        orders = body["orders"]
        
        # Find our delivered order
        delivered_order = None
        for order in orders:
            if order["id"] == order_id:
                delivered_order = order
                break
        
        assert delivered_order is not None, "Created delivered order not found in orders list"
        assert delivered_order["status"] == "Delivered"
        # Verify no tracking link is present
        assert "tracking_number" not in delivered_order or delivered_order["tracking_number"] is None
        assert "tracking_url" not in delivered_order or delivered_order["tracking_url"] is None
    finally:
        # Cleanup - delete the created order
        httpx.delete(
            f"{api_base_url}/orders/{order_id}",
            headers=auth_headers
        )


def test_cancelled_order_status_display(api_base_url, auth_headers):
    """Test that Cancelled orders display correct status with no tracking link."""
    # Create a cancelled order
    order_data = {
        "status": "Cancelled"
    }
    
    # Create order
    response = httpx.post(
        f"{api_base_url}/orders",
        json=order_data,
        headers=auth_headers
    )
    assert response.status_code == 201
    order_id = response.json()["id"]
    
    try:
        # Get orders list
        response = httpx.get(
            f"{api_base_url}/orders",
            headers=auth_headers
        )
        assert response.status_code == 200
        
        # Parse response
        body = response.json()
        orders = body["orders"]
        
        # Find our cancelled order
        cancelled_order = None
        for order in orders:
            if order["id"] == order_id:
                cancelled_order = order
                break
        
        assert cancelled_order is not None, "Created cancelled order not found in orders list"
        assert cancelled_order["status"] == "Cancelled"
        # Verify no tracking link is present
        assert "tracking_number" not in cancelled_order or cancelled_order["tracking_number"] is None
        assert "tracking_url" not in cancelled_order or cancelled_order["tracking_url"] is None
    finally:
        # Cleanup - delete the created order
        httpx.delete(
            f"{api_base_url}/orders/{order_id}",
            headers=auth_headers
        )


def test_shipped_order_missing_tracking_link(api_base_url, auth_headers):
    """Test that Shipped orders without tracking link display correctly."""
    # Create a shipped order without tracking info
    order_data = {
        "status": "Shipped"
    }
    
    # Create order
    response = httpx.post(
        f"{api_base_url}/orders",
        json=order_data,
        headers=auth_headers
    )
    assert response.status_code == 201
    order_id = response.json()["id"]
    
    try:
        # Get orders list
        response = httpx.get(
            f"{api_base_url}/orders",
            headers=auth_headers
        )
        assert response.status_code == 200
        
        # Parse response
        body = response.json()
        orders = body["orders"]
        
        # Find our shipped order
        shipped_order = None
        for order in orders:
            if order["id"] == order_id:
                shipped_order = order
                break
        
        assert shipped_order is not None, "Created shipped order not found in orders list"
        assert shipped_order["status"] == "Shipped"
        # Verify no tracking link is present
        assert "tracking_number" not in shipped_order or shipped_order["tracking_number"] is None
        assert "tracking_url" not in shipped_order or shipped_order["tracking_url"] is None
    finally:
        # Cleanup - delete the created order
        httpx.delete(
            f"{api_base_url}/orders/{order_id}",
            headers=auth_headers
        )


def test_multiple_orders_different_statuses(api_base_url, auth_headers):
    """Test that multiple orders with different statuses display correctly."""
    # Create orders with different statuses
    test_orders = [
        {"status": "Pending"},
        {"status": "Shipped", "tracking_number": "ABC123", "tracking_url": "https://carrier.example/track/ABC123"},
        {"status": "Delivered"},
        {"status": "Cancelled"}
    ]
    
    created_order_ids = []
    
    try:
        # Create all test orders
        for order_data in test_orders:
            response = httpx.post(
                f"{api_base_url}/orders",
                json=order_data,
                headers=auth_headers
            )
            assert response.status_code == 201
            created_order_ids.append(response.json()["id"])
        
        # Get orders list
        response = httpx.get(
            f"{api_base_url}/orders",
            headers=auth_headers
        )
        assert response.status_code == 200
        
        # Parse response
        body = response.json()
        orders = body["orders"]
        
        # Verify we have at least as many orders as we created
        assert len(orders) >= len(test_orders)
        
        # Check each order type is present with correct properties
        status_checks = {
            "Pending": {"found": False, "tracking_expect": False},
            "Shipped": {"found": False, "tracking_expect": True},
            "Delivered": {"found": False, "tracking_expect": False},
            "Cancelled": {"found": False, "tracking_expect": False}
        }
        
        # Check each order in the response
        for order in orders:
            status = order["status"]
            if status in status_checks:
                status_checks[status]["found"] = True
                
                # Check tracking link presence/absence
                has_tracking = (
                    "tracking_number" in order and order["tracking_number"] is not None and
                    "tracking_url" in order and order["tracking_url"] is not None
                )
                
                if status_checks[status]["tracking_expect"]:
                    # Should have tracking info
                    assert has_tracking, f"Shipped order should have tracking info: {order}"
                else:
                    # Should not have tracking info
                    assert not has_tracking, f"{status} order should not have tracking info: {order}"
        
        # Verify all expected statuses were found
        for status, checks in status_checks.items():
            assert checks["found"], f"Expected order with status '{status}' not found"
    finally:
        # Cleanup - delete all created orders
        for order_id in created_order_ids:
            httpx.delete(
                f"{api_base_url}/orders/{order_id}",
                headers=auth_headers
            )
