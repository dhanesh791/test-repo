import os
import json
from locust import HttpUser, task, between

from . import helpers


class WishlistSaveFromFullCartUser(HttpUser):
    wait_time = between(1, 3)

    def on_start(self):
        host = os.getenv('API_BASE_URL')
        if not host:
            raise RuntimeError('API_BASE_URL must be set')
        self.host = host

    @task
    def save_from_full_cart(self):
        payload = {'username': '<username>', 'item_name': '<item_name>'}
        with self.client.post('/api/wishlist/save', json=payload, catch_response=True) as resp:
            if resp.status_code != 200:
                resp.failure(f"Unexpected {resp.status_code}")