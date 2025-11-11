import os
import requests
from locust import HttpUser, task, between


def get_base_url():
    return os.environ.get("API_BASE_URL", "http://localhost:8000")

class WishlistSaveFromCartUser(HttpUser):
    wait_time = between(1, 5)
    
    def on_start(self):
        # Initialize user session and authentication
        self.base_url = get_base_url()
        # Example: login or set up session
        # self.client.post("/login", json={"username": "testuser", "password": "testpass"})
        
    @task
    def save_item_to_wishlist(self):
        # Simulate saving an item from cart to wishlist
        # Using testData from scenario
        test_data = {
            "username": "<username>",
            "item_name": "<item_name>"
        }
        
        # Construct the full URL
        url = f"{self.base_url}{self.locust.client.base_url}/api/wishlist/save"
        
        # Make the request
        response = self.client.post(url, json=test_data)
        
        # Check response status
        if response.status_code != 200:
            print(f"Error: {response.status_code} - {response.text}")