import http from 'k6/http';
import { check } from 'k6';
import { group } from 'k6';
import { Trend, Rate } from 'k6/metrics';

// Import shared helpers
import { setup, teardown, makeHttpRequest, validateResponse } from './helpers.js';

export const options = {
  scenarios: {
    wishlist_view_and_remove_load: {
      executor: 'step-vus',
      startVUs: 10,
      stages: [
        { duration: '60s', target: 10 },
        { duration: '120s', target: 50 },
        { duration: '180s', target: 100 },
      ],
      gracefulRampDown: '30s',
    },
  },
  thresholds: {
    'http_req_duration{scenario:wishlist_view_and_remove_load}': ['p(99)<400'],
    'http_req_failed{scenario:wishlist_view_and_remove_load}': ['rate<0.01'],
  },
};

const BASE_URL = __ENV.API_BASE_URL;
const testData = {
  username: '<username>',
  item_name: '<item_name>',
};

export function setup() {
  // Setup logic can be added here if needed
  // For example, creating a user or ensuring items exist
}

export function teardown() {
  // Teardown logic can be added here if needed
}

export default function (data) {
  group('wishlist_view_and_remove_load', function () {
    // View wishlist items
    const viewRes = makeHttpRequest('get', `${BASE_URL}/api/wishlist/view?username=${testData.username}`);
    validateResponse(viewRes, 200);
    
    // Remove an item from wishlist
    const payload = {
      username: testData.username,
      item_name: testData.item_name,
    };
    
    const removeRes = makeHttpRequest('post', `${BASE_URL}/api/wishlist/remove`, payload);
    validateResponse(removeRes, 200);
  });
}