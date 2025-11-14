import http from 'k6/http';
import { check } from 'k6';
import { group, sleep } from 'k6';

export const options = {
  scenarios: {
    wishlist_purchase_direct_load: {
      executor: 'ramping-vus',
      stages: [
        { duration: '120s', target: 5 },
        { duration: '120s', target: 125 },
        { duration: '120s', target: 250 },
      ],
    },
  },
  thresholds: {
    http_req_duration: ['p(90)<800', 'p(99)<800'],
    http_req_failed: ['rate<0.02'],
  },
};

const BASE_URL = __ENV.API_BASE_URL;
const DEFAULT_TEST_DATA = {
  username: '<username>',
  item_name: '<item_name>',
};

export function setup() {
  // Setup logic can be added here if needed
  // For now, we assume the test data is sufficient
}

export function teardown() {
  // Teardown logic can be added here if needed
}

export default function () {
  const testData = DEFAULT_TEST_DATA;
  const payload = {
    username: testData.username,
    item_name: testData.item_name,
  };

  group('wishlist_purchase_direct_load', function () {
    const res = http.post(`${BASE_URL}${'/api/wishlist/purchase'}`, JSON.stringify(payload));
    check(res, {
      'status is 200': (r) => r.status === 200,
    });
    sleep(1);
  });
}