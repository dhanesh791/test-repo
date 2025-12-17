import http from 'k6/http';
import { check } from 'k6';
import { buildUrl, applyCommonOptions, validateResponse } from './helpers.js';

const BASE_URL = __ENV.API_BASE_URL;

export const options = {
  scenarios: {
    wave_load_test: {
      executor: 'ramping-vus',
      startVUs: 20,
      stages: [
        { duration: '150s', target: 100 },
        { duration: '150s', target: 20 },
        { duration: '150s', target: 100 },
        { duration: '150s', target: 20 },
      ],
    },
  },
  thresholds: {
    'http_req_duration{scenario:wave_load_test}': ['p(50)<2000', 'p(95)<2000', 'p(99)<2000'],
    'http_req_failed{scenario:wave_load_test}': ['rate<=0.01'],
  },
};

export default function () {
  const testData = {
    headers: {
      'Authorization': 'Bearer test_token',
    },
  };

  const url = buildUrl('/api/orders');
  const requestOptions = applyCommonOptions({}, testData);
  
  const res = http.get(url, requestOptions);
  
  const isValid = validateResponse(res, [200]);
  check(res, {
    'status is 200': () => isValid,
  });
}
