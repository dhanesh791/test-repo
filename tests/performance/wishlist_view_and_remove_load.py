import os
from locust import HttpUser, task, between

class WishlistViewAndRemoveUser(HttpUser):
    wait_time = between(1, 3)

    def on_start(self):
        host = os.getenv('API_BASE_URL')
        if not host:
            raise RuntimeError('API_BASE_URL must be set')
        self.host = host

    @task
    def view_wishlist(self):
        with self.client.get('/api/wishlist/view?username=<username>&item_name=<item_name>', catch_response=True) as resp:
            if resp.status_code != 200:
                resp.failure(f"Unexpected {resp.status_code}")

    @task
    def remove_from_wishlist(self):
        payload = {
            'username': '<username>',
            'item_name': '<item_name>'
        }
        with self.client.post('/api/wishlist/remove', json=payload, catch_response=True) as resp:
            if resp.status_code != 200:
                resp.failure(f"Unexpected {resp.status_code}")