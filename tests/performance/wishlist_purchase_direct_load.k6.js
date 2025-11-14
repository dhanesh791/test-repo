import http from 'k6/http';
import { check } from 'k6';
import { group } from 'k6';
import { Trend, Rate } from 'k6/metrics';

// Import shared helpers
import { setup, teardown, makeHttpRequest, validateResponse } from './helpers.js';

export const options = {
  scenarios: {
    wishlist_purchase_direct_load: {
      executor: 'ramping-vus',
      startVUs: 5,
      stages: [
        { duration: '120s', target: 50 },
        { duration: '120s', target: 100 },
        { duration: '120s', target: 150 },
        { duration: '120s', target: 200 },
        { duration: '120s', target: 250 },
      ],
      gracefulRampDown: '30s',
    },
  },
  thresholds: {
    'http_req_duration{scenario:wishlist_purchase_direct_load}': ['p(95)<800'],
    'http_req_failed{scenario:wishlist_purchase_direct_load}': ['rate<0.02'],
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
  group('wishlist_purchase_direct_load', function () {
    const payload = {
      username: testData.username,
      item_name: testData.item_name,
    };

    const res = makeHttpRequest('post', `${BASE_URL}/api/wishlist/purchase`, payload);
    validateResponse(res, 200);
  });
}