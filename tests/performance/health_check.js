import http from 'k6/http';
import { check, sleep } from 'k6';
import { Rate } from 'k6/metrics';

// Environment variable for base URL
const API_BASE_URL = __ENV.API_BASE_URL || 'http://localhost:3000';

// Custom error rate metric
const errorRate = new Rate('errors');

export const options = {
  vus: 10, // Concurrent users to simulate
  rate: 2, // Users spawned per second
  duration: '1m', // Total test duration
};

export default function () {
  // Step 1: Health check endpoint
  const res = http.get(`${API_BASE_URL}/health`);

  // Validate status code
  const check1 = check(res, {
    'is status 200': (r) => r.status === 200,
  });

  // Validate response fields (basic check)
  const check2 = check(res, {
    'has valid response body': (r) => r.json().status !== undefined,
  });

  // Track errors
  errorRate.add(!check1 || !check2);

  // Add realistic pacing between requests
  sleep(1);
}

// Thresholds for performance expectations
export const thresholds = {
  // P95 latency threshold: 300ms
  'http_req_duration': ['p(95)<300'],
  // Max allowable error rate: 1%
  'errors': ['rate<0.01'],
};