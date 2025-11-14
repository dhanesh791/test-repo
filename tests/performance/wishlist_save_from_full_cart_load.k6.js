import http from 'k6/http';
import { check } from 'k6';
import { group } from 'k6';
import { Trend, Rate } from 'k6/metrics';

// Import shared helpers
import { setup, teardown, makeHttpRequest, validateResponse } from './helpers.js';

export const options = {
  scenarios: {
    wishlist_save_from_full_cart_load: {
      executor: 'ramping-vus',
      startVUs: 10,
      stages: [
        { duration: '30s', target: 500 },
        { duration: '120s', target: 500 },
        { duration: '120s', target: 10 },
      ],
      gracefulRampDown: '30s',
    },
  },
  thresholds: {
    'http_req_duration{scenario:wishlist_save_from_full_cart_load}': ['p(99)<700'],
    'http_req_failed{scenario:wishlist_save_from_full_cart_load}': ['rate<0.03'],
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
  group('wishlist_save_from_full_cart_load', function () {
    const payload = {
      username: testData.username,
      item_name: testData.item_name,
    };

    const res = makeHttpRequest('post', `${BASE_URL}/api/wishlist/save`, payload);
    validateResponse(res, 200);
  });
}