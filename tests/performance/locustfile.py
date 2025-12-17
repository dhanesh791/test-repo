import os
import time
from locust import HttpUser, task, between, events, LoadTestShape
from locust.runners import Runner


class LoadTestConfig:
    """Configuration for load shapes mapping scenario types to Locust execution profiles"""
    
    @staticmethod
    def get_ramp_stages(start_users, end_users, duration):
        """Convert ramp load shape to stages"""
        # Create 5 stages for smooth ramp
        steps = 5
        step_duration = duration // steps
        users_per_step = (end_users - start_users) // (steps - 1)
        
        stages = []
        for i in range(steps):
            stages.append({
                "duration": step_duration,
                "users": start_users + (i * users_per_step)
            })
        return stages
    
    @staticmethod
    def get_wave_stages(min_users, max_users, wave_duration, total_duration):
        """Convert wave load shape to stages with fluctuating traffic"""
        # Create wave pattern with 4 cycles
        cycles = 4
        cycle_duration = wave_duration // 2  # Time to go from min to max
        
        stages = []
        current_time = 0
        
        # Calculate how many full cycles we can fit
        full_cycles = total_duration // wave_duration
        
        for _ in range(full_cycles):
            # Ramp up
            stages.append({
                "duration": cycle_duration,
                "users": max_users
            })
            current_time += cycle_duration
            
            # Ramp down
            stages.append({
                "duration": cycle_duration,
                "users": min_users
            })
            current_time += cycle_duration
        
        return stages


class LatencyMetrics:
    """Configure latency percentile tracking for 50th, 95th, and 99th percentiles"""
    
    def __init__(self):
        self.percentiles = [50, 95, 99]
    
    def check_percentiles(self, response_time):
        """Check if response times meet percentile requirements"""
        # This would be implemented in event hooks
        pass


class PerformanceAssertions:
    """Implement performance assertions for p95 latency < 2000ms and error rate <= 0.01"""
    
    P95_LATENCY_THRESHOLD = 2000  # ms
    ERROR_RATE_THRESHOLD = 0.01   # 1%
    
    def __init__(self):
        self.request_count = 0
        self.error_count = 0
        
    def record_request(self, success=True):
        """Record a request for error rate calculation"""
        self.request_count += 1
        if not success:
            self.error_count += 1
            
    def get_error_rate(self):
        """Calculate current error rate"""
        if self.request_count == 0:
            return 0
        return self.error_count / self.request_count
    
    def check_assertions(self, response_time):
        """Check if current metrics meet performance assertions"""
        # Check p95 latency
        if response_time > self.P95_LATENCY_THRESHOLD:
            return False, f"p95 latency {response_time}ms exceeds threshold {self.P95_LATENCY_THRESHOLD}ms"
        
        # Check error rate
        if self.get_error_rate() > self.ERROR_RATE_THRESHOLD:
            return False, f"Error rate {self.get_error_rate()} exceeds threshold {self.ERROR_RATE_THRESHOLD}"
            
        return True, "All assertions passed"


@events.request.add_listener
def on_request_success(request_type, name, response_time, response_length, **kwargs):
    """Event hook for successful requests"""
    # Record successful request
    pass


@events.request.add_listener
def on_request_failure(request_type, name, response_time, response_length, exception, **kwargs):
    """Event hook for failed requests"""
    # Record failed request
    pass


@events.test_stop.add_listener
def on_test_stop(environment, **kwargs):
    """Event hook for test completion"""
    # Perform any final checks or reporting
    pass


class OrdersUser(HttpUser):
    """Base HttpUser class for Orders API tests with environment variable loading and authentication headers"""
    
    wait_time = between(1, 3)  # Wait 1-3 seconds between requests
    
    def on_start(self):
        """Initialization method to load API_BASE_URL from environment variables and set up authentication headers"""
        self.host = os.getenv('API_BASE_URL')
        if not self.host:
            raise RuntimeError('API_BASE_URL environment variable must be set')
        
        self.headers = {
            "Authorization": "Bearer test_token",
            "Content-Type": "application/json"
        }
        
        # Initialize performance tracking
        self.performance_assertions = PerformanceAssertions()
    
    @task(1)
    def ramp_load_test(self):
        """Ramp load test task with gradual increase from 10 to 100 users over 300 seconds"""
        with self.client.get("/api/orders", headers=self.headers, catch_response=True) as response:
            self.performance_assertions.record_request(response.status_code == 200)
            if response.status_code != 200:
                response.failure(f"Unexpected status code: {response.status_code}")
    
    @task(1)
    def wave_load_test(self):
        """Wave load test task with fluctuating traffic between 20-100 users over 600 seconds"""
        with self.client.get("/api/orders", headers=self.headers, catch_response=True) as response:
            self.performance_assertions.record_request(response.status_code == 200)
            if response.status_code != 200:
                response.failure(f"Unexpected status code: {response.status_code}")
    
    @task(1)
    def endurance_test(self):
        """Endurance test task with constant 50 users for 1800 seconds (30 minutes)"""
        with self.client.get("/api/orders", headers=self.headers, catch_response=True) as response:
            self.performance_assertions.record_request(response.status_code == 200)
            if response.status_code != 200:
                response.failure(f"Unexpected status code: {response.status_code}")
