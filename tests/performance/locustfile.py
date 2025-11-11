import os
from locust import HttpUser, task, between

class WishlistUser(HttpUser):
    wait_time = between(1, 3)

    def on_start(self):
        host = os.getenv('API_BASE_URL')
        if not host:
            raise RuntimeError('API_BASE_URL must be set')
        self.host = host

    @task
    def save_to_wishlist(self):
        payload = {
            'username': '<username>',
            'item_name': '<item_name>'
        }
        with self.client.post('/api/wishlist/save', json=payload, catch_response=True) as resp:
            if resp.status_code != 200:
                resp.failure(f"Unexpected {resp.status_code}")

    @task
    def view_wishlist(self):
        with self.client.get('/api/wishlist/view?username=<username>&item_name=<item_name>', catch_response=True) as resp:
            if resp.status_code != 200:
                resp.failure(f"Unexpected {resp.status_code}")

    @task
    def move_to_cart(self):
        payload = {
            'username': '<username>',
            'item_name': '<item_name>'
        }
        with self.client.post('/api/wishlist/move-to-cart', json=payload, catch_response=True) as resp:
            if resp.status_code != 200:
                resp.failure(f"Unexpected {resp.status_code}")

    @task
    def bulk_save_wishlist(self):
        payload = {
            'username': '<username>',
            'item_names': ['<item_name_1>', '<item_name_2>', '<item_name_3>']
        }
        with self.client.post('/api/wishlist/bulk-save', json=payload, catch_response=True) as resp:
            if resp.status_code != 200:
                resp.failure(f"Unexpected {resp.status_code}")

    @task
    def purchase_wishlist(self):
        payload = {
            'username': '<username>',
            'item_name': '<item_name>'
        }
        with self.client.post('/api/wishlist/purchase', json=payload, catch_response=True) as resp:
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