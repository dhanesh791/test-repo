import http from 'k6/http';
import { check } from 'k6';

const BASE_URL = __ENV.API_BASE_URL;

export const options = {
  scenarios: {
    ramp_load_test: {
      executor: 'ramping-vus',
      startVUs: 10,
      stages: [
        { duration: '300s', target: 100 },
      ],
    },
  },
  thresholds: {
    'http_req_duration{scenario:ramp_load_test}': ['p(95)<2000'],
    'error_rate{scenario:ramp_load_test}': ['rate<=0.01'],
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