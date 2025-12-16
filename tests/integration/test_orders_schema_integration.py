import httpx
import jsonschema
import os

# Define JSON schema for individual order based on OpenAPI spec
ORDER_SCHEMA = {
    "type": "object",
    "required": ["id", "status"],
    "properties": {
        "id": {"type": "integer"},
        "status": {"type": "string"},
        "tracking_number": {"type": ["string", "null"]},
        "tracking_url": {"type": ["string", "null"]}
    }
}

# Define JSON schema for orders list response
ORDERS_LIST_SCHEMA = {
    "type": "object",
    "required": ["orders"],
    "properties": {
        "orders": {
            "type": "array",
            "items": ORDER_SCHEMA
        }
    }
}

def test_order_schema_validation(api_base_url, auth_headers):
    # Create an order to validate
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
        # Get the created order
        response = httpx.get(
            f"{api_base_url}/orders/{order_id}",
            headers=auth_headers
        )
        assert response.status_code == 200
        
        # Validate response against schema
        body = response.json()
        jsonschema.validate(instance=body, schema=ORDER_SCHEMA)
        
        # Additional field validations
        assert "id" in body
        assert "status" in body
        assert body["status"] == "Pending"
    finally:
        # Cleanup - delete the created order
        httpx.delete(
            f"{api_base_url}/orders/{order_id}",
            headers=auth_headers
        )

def test_orders_list_schema_validation(api_base_url, auth_headers):
    # Get orders list
    response = httpx.get(
        f"{api_base_url}/orders",
        headers=auth_headers
    )
    assert response.status_code == 200
    
    # Validate response against schema
    body = response.json()
    jsonschema.validate(instance=body, schema=ORDERS_LIST_SCHEMA)
    
    # Additional structure validations
    assert "orders" in body
    assert isinstance(body["orders"], list)