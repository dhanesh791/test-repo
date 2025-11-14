import http from 'k6/http';
import { check } from 'k6';
import { group, sleep } from 'k6';

export const options = {
  scenarios: {
    wishlist_bulk_save_and_manage_load: {
      executor: 'ramping-vus',
      stages: [
        { duration: '120s', target: 20 },
        { duration: '120s', target: 400 },
        { duration: '120s', target: 20 },
      ],
    },
  },
  thresholds: {
    http_req_duration: ['p(90)<600', 'p(99)<600'],
    http_req_failed: ['rate<0.025'],
  },
};

const BASE_URL = __ENV.API_BASE_URL;
const DEFAULT_TEST_DATA = {
  username: '<username>',
  item_names: ['<item_name_1>', '<item_name_2>', '<item_name_3>'],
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
    item_names: testData.item_names,
  };

  group('wishlist_bulk_save_and_manage_load', function () {
    const res = http.post(`${BASE_URL}${'/api/wishlist/bulk-save'}`, JSON.stringify(payload));
    check(res, {
      'status is 200': (r) => r.status === 200,
    });
    sleep(1);
  });
}