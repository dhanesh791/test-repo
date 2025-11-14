import http from 'k6/http';
import { check } from 'k6';
import { group, sleep } from 'k6';
import { Trend, Rate } from 'k6/metrics';

// Import shared helpers
import { setup, teardown, createTestUser, createWishlistItem, removeWishlistItem, makeHttpRequest, validateResponse } from './helpers.js';

export const options = {
  scenarios: {
    wishlist_save_from_cart_load: {
      executor: 'ramping-vus',
      startVUs: 5,
      stages: [
        { duration: '60s', target: 40 },
        { duration: '60s', target: 80 },
        { duration: '60s', target: 120 },
        { duration: '60s', target: 160 },
        { duration: '60s', target: 200 },
      ],
      gracefulRampDown: '30s',
    },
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
    wishlist_move_to_cart_load: {
      executor: 'ramping-vus',
      startVUs: 10,
      stages: [
        { duration: '120s', target: 60 },
        { duration: '120s', target: 120 },
        { duration: '120s', target: 180 },
        { duration: '120s', target: 240 },
        { duration: '120s', target: 300 },
      ],
      gracefulRampDown: '30s',
    },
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
    wishlist_remove_without_cart_load: {
      executor: 'constant-vus',
      vus: 100,
      duration: '300s',
      gracefulRampDown: '30s',
    },
  },
  thresholds: {
    'http_req_duration{scenario:wishlist_save_from_cart_load}': ['p(95)<500'],
    'http_req_failed{scenario:wishlist_save_from_cart_load}': ['rate<0.02'],
    'http_req_duration{scenario:wishlist_view_and_remove_load}': ['p(99)<400'],
    'http_req_failed{scenario:wishlist_view_and_remove_load}': ['rate<0.01'],
    'http_req_duration{scenario:wishlist_move_to_cart_load}': ['p(95)<400'],
    'http_req_failed{scenario:wishlist_move_to_cart_load}': ['rate<0.015'],
    'http_req_duration{scenario:wishlist_bulk_save_and_manage_load}': ['p(99)<600'],
    'http_req_failed{scenario:wishlist_bulk_save_and_manage_load}': ['rate<0.025'],
    'http_req_duration{scenario:wishlist_save_from_full_cart_load}': ['p(99)<700'],
    'http_req_failed{scenario:wishlist_save_from_full_cart_load}': ['rate<0.03'],
    'http_req_duration{scenario:wishlist_purchase_direct_load}': ['p(95)<800'],
    'http_req_failed{scenario:wishlist_purchase_direct_load}': ['rate<0.02'],
    'http_req_duration{scenario:wishlist_remove_without_cart_load}': ['p(99)<400'],
    'http_req_failed{scenario:wishlist_remove_without_cart_load}': ['rate<0.01'],
  },
};

const BASE_URL = __ENV.API_BASE_URL;

export function setup() {
  // Setup test data
  const user = createTestUser();
  
  // Create initial wishlist items
  const items = [
    { name: 'item1', category: 'electronics' },
    { name: 'item2', category: 'books' },
    { name: 'item3', category: 'clothing' }
  ];
  
  const wishlistItems = [];
  for (const item of items) {
    const createdItem = createWishlistItem(user.username, item.name);
    if (createdItem) {
      wishlistItems.push(createdItem);
    }
  }
  
  return {
    user: user,
    wishlistItems: wishlistItems
  };
}

export function teardown() {
  // Teardown logic
  console.log('Cleaning up test data...');
}

export default function (data) {
  const user = data.user;
  const wishlistItems = data.wishlistItems;
  
  // Scenario-specific logic
  const scenario = __VU % 7;
  
  switch (scenario) {
    case 0:
      // wishlist_save_from_cart_load
      group('wishlist_save_from_cart_load', function () {
        const payload = {
          username: user.username,
          item_name: 'item1',
        };
        
        const res = makeHttpRequest('post', `${BASE_URL}/api/wishlist/save`, payload);
        validateResponse(res, 200);
      });
      break;
    
    case 1:
      // wishlist_view_and_remove_load
      group('wishlist_view_and_remove_load', function () {
        const res = makeHttpRequest('get', `${BASE_URL}/api/wishlist/view?username=${user.username}`);
        validateResponse(res, 200);
        
        // Remove an item
        const payload = {
          username: user.username,
          item_name: 'item1',
        };
        
        const removeRes = makeHttpRequest('post', `${BASE_URL}/api/wishlist/remove`, payload);
        validateResponse(removeRes, 200);
      });
      break;
    
    case 2:
      // wishlist_move_to_cart_load
      group('wishlist_move_to_cart_load', function () {
        const payload = {
          username: user.username,
          item_name: 'item1',
        };
        
        const res = makeHttpRequest('post', `${BASE_URL}/api/wishlist/move-to-cart`, payload);
        validateResponse(res, 200);
      });
      break;
    
    case 3:
      // wishlist_bulk_save_and_manage_load
      group('wishlist_bulk_save_and_manage_load', function () {
        const payload = {
          username: user.username,
          item_names: ['item1', 'item2', 'item3'],
        };
        
        const res = makeHttpRequest('post', `${BASE_URL}/api/wishlist/bulk-save`, payload);
        validateResponse(res, 200);
        
        // Remove items
        for (const item of payload.item_names) {
          const removePayload = {
            username: user.username,
            item_name: item,
          };
          
          const removeRes = makeHttpRequest('post', `${BASE_URL}/api/wishlist/remove`, removePayload);
          validateResponse(removeRes, 200);
        }
      });
      break;
    
    case 4:
      // wishlist_save_from_full_cart_load
      group('wishlist_save_from_full_cart_load', function () {
        const payload = {
          username: user.username,
          item_name: 'item1',
        };
        
        const res = makeHttpRequest('post', `${BASE_URL}/api/wishlist/save`, payload);
        validateResponse(res, 200);
      });
      break;
    
    case 5:
      // wishlist_purchase_direct_load
      group('wishlist_purchase_direct_load', function () {
        const payload = {
          username: user.username,
          item_name: 'item1',
        };
        
        const res = makeHttpRequest('post', `${BASE_URL}/api/wishlist/purchase`, payload);
        validateResponse(res, 200);
      });
      break;
    
    case 6:
      // wishlist_remove_without_cart_load
      group('wishlist_remove_without_cart_load', function () {
        const payload = {
          username: user.username,
          item_name: 'item1',
        };
        
        const res = makeHttpRequest('post', `${BASE_URL}/api/wishlist/remove`, payload);
        validateResponse(res, 200);
      });
      break;
  }
  
  // Add a small delay to prevent overwhelming the system
  sleep(0.1);
}