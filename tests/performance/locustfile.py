import os
from locust import HttpUser, task, between, constant, run_once


class WishlistUser(HttpUser):
    wait_time = between(1, 3)

    def on_start(self):
        host = os.getenv('API_BASE_URL')
        if not host:
            raise RuntimeError('API_BASE_URL must be set')
        self.host = host

    @task
    def save_to_wishlist(self):
        payload = {'username': 'perf_user', 'item_name': 'stylus'}
        with self.client.post('/api/wishlist/save', json=payload, catch_response=True) as resp:
            if resp.status_code != 200:
                resp.failure(f"Unexpected {resp.status_code}")

    @task
    def view_wishlist(self):
        with self.client.get('/api/wishlist/view?username=perf_user', catch_response=True) as resp:
            if resp.status_code != 200:
                resp.failure(f"Unexpected {resp.status_code}")

    @task
    def move_to_cart(self):
        payload = {'username': 'perf_user', 'item_name': 'stylus'}
        with self.client.post('/api/wishlist/move-to-cart', json=payload, catch_response=True) as resp:
            if resp.status_code != 200:
                resp.failure(f"Unexpected {resp.status_code}")

    @task
    def bulk_save_wishlist(self):
        payload = {'username': 'perf_user', 'item_names': ['stylus', 'pen', 'notebook']}
        with self.client.post('/api/wishlist/bulk-save', json=payload, catch_response=True) as resp:
            if resp.status_code != 200:
                resp.failure(f"Unexpected {resp.status_code}")

    @task
    def save_from_full_cart(self):
        payload = {'username': 'perf_user', 'item_name': 'stylus'}
        with self.client.post('/api/wishlist/save', json=payload, catch_response=True) as resp:
            if resp.status_code != 200:
                resp.failure(f"Unexpected {resp.status_code}")

    @task
    def purchase_from_wishlist(self):
        payload = {'username': 'perf_user', 'item_name': 'stylus'}
        with self.client.post('/api/wishlist/purchase', json=payload, catch_response=True) as resp:
            if resp.status_code != 200:
                resp.failure(f"Unexpected {resp.status_code}")

    @task
    def remove_from_wishlist(self):
        payload = {'username': 'perf_user', 'item_name': 'stylus'}
        with self.client.post('/api/wishlist/remove', json=payload, catch_response=True) as resp:
            if resp.status_code != 200:
                resp.failure(f"Unexpected {resp.status_code}")

    def setup_test_state(self):
        # Setup logic for prerequisite state
        pass

    def teardown_test_state(self):
        # Teardown logic for test state
        pass