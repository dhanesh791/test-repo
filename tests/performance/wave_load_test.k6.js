import http from 'k6/http';
import { check } from 'k6';

const BASE_URL = __ENV.API_BASE_URL;

export const options = {
  scenarios: {
    wave_load_test: {
      executor: 'ramping-vus',
      stages: [
        { duration: '300s', target: 100 },
        { duration: '300s', target: 20 },
      ],
      startVUs: 20,
    },
  },
  thresholds: {
    'http_req_duration{scenario:wave_load_test}': ['p(95)<2000'],
    'error_rate{scenario:wave_load_test}': ['rate<=0.01'],
  },
};

export default function () {
  const res = http.get(`${BASE_URL}/api/orders`, {
    headers: {
      Authorization: 'Bearer test_token',
    },
  });
  check(res, {
    'status is 200': (r) => r.status === 200,
  });
}