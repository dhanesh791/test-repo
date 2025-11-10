import http from 'k6/http';
import { check, group, sleep } from 'k6';

// Read base URL from environment variable
const BASE_URL = __ENV.API_BASE_URL;

export const options = {
  scenarios: {
    health_check: {
      executor: 'constant-arrival-rate',
      rate: 10, // 10 requests per second
      timeUnit: '1s',
      duration: '1m',
      vus: 10,
    },
  },
  thresholds: {
    // P95 latency should be under 300ms
    http_req_duration: ['p(95)<300'],
    // Error rate should be below 1%
    http_req_failed: ['rate<0.01'],
  },
};

export default function () {
  group('Health Check', function () {
    const res = http.get(`${BASE_URL}/health`);
    
    // Validate status code
    check(res, {
      'is status 200': (r) => r.status === 200,
    });
    
    // Validate response fields
    check(res, {
      'has healthy field': (r) => r.json().healthy === true,
    });
    
    // Add a small delay to simulate realistic pacing
    sleep(1);
  });
}