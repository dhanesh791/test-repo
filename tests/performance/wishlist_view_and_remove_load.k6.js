import http from 'k6/http';
import { check } from 'k6';
import { group, sleep } from 'k6';

export const options = {
  scenarios: {
    wishlist_view_and_remove_load: {
      executor: 'ramping-vus',
      stages: [
        { duration: '60s', target: 10 },
        { duration: '120s', target: 50 },
        { duration: '180s', target: 100 },
      ],
    },
  },
  thresholds: {
    http_req_duration: ['p(90)<400', 'p(99)<400'],
    http_req_failed: ['rate<0.01'],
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

  group('wishlist_view_and_remove_load', function () {
    // First, view the wishlist
    const viewRes = http.get(`${BASE_URL}${'/api/wishlist/view'}?username=${testData.username}`);
    check(viewRes, {
      'view status is 200': (r) => r.status === 200,
    });
    
    // Then, remove the item from wishlist
    const removeRes = http.del(`${BASE_URL}${'/api/wishlist/remove'}`, JSON.stringify(payload));
    check(removeRes, {
      'remove status is 200': (r) => r.status === 200,
    });
    
    sleep(1);
  });
}