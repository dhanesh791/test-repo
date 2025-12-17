import http from 'k6/http';
import { check } from 'k6';

const BASE_URL = __ENV.API_BASE_URL;

export const options = {
  scenarios: {
    endurance_test: {
      executor: 'constant-vus',
      vus: 50,
      duration: '1800s',
    },
  },
  thresholds: {
    'http_req_duration{scenario:endurance_test}': ['p(50)<2000', 'p(95)<2000', 'p(99)<2000'],
    'http_req_failed{scenario:endurance_test}': ['rate<=0.01'],
  },
};

export default function () {
  const headers = {
    'Authorization': 'Bearer test_token',
  };

  const res = http.get(`${BASE_URL}/api/orders`, { headers: headers });
  
  check(res, {
    'status is 200': (r) => r.status === 200,
  });
}
