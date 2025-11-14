import http from 'k6/http';
import { check } from 'k6';
import { group } from 'k6';
import { Trend, Rate } from 'k6/metrics';

// Import shared helpers
import { setup, teardown, makeHttpRequest, validateResponse } from './helpers.js';

export const options = {
  scenarios: {
    wishlist_bulk_save_and_manage_load: {
      executor: 'ramping-vus',
      startVUs: 20,
      stages: [
        { duration: '120s', target: 100 },
        { duration: '120s', target: 200 },
        { duration: '120s', target: 300 },
        { duration: '120s', target: 400 },
        { duration: '120s', target: 400 },
      ],
      gracefulRampDown: '30s',
    },
  },
  thresholds: {
    'http_req_duration{scenario:wishlist_bulk_save_and_manage_load}': ['p(99)<600'],
    'http_req_failed{scenario:wishlist_bulk_save_and_manage_load}': ['rate<0.025'],
  },
};

const BASE_URL = __ENV.API_BASE_URL;
const testData = {
  username: '<username>',
  item_names: ['<item_name_1>', '<item_name_2>', '<item_name_3>'],
};

export function setup() {
  // Setup logic can be added here if needed
  // For example, creating a user or ensuring items exist
}

export function teardown() {
  // Teardown logic can be added here if needed
}

export default function (data) {
  group('wishlist_bulk_save_and_manage_load', function () {
    // Bulk save items to wishlist
    const payload = {
      username: testData.username,
      item_names: testData.item_names,
    };

    const res = makeHttpRequest('post', `${BASE_URL}/api/wishlist/bulk-save`, payload);
    validateResponse(res, 200);
    
    // Remove items from wishlist
    for (const itemName of testData.item_names) {
      const removePayload = {
        username: testData.username,
        item_name: itemName,
      };
      
      const removeRes = makeHttpRequest('post', `${BASE_URL}/api/wishlist/remove`, removePayload);
      validateResponse(removeRes, 200);
    }
  });
}