import http from 'k6/http';
import { check } from 'k6';
import { group, sleep } from 'k6';

export const options = {
  scenarios: {
    wishlist_save_from_cart_load: {
      executor: 'ramping-vus',
      stages: [
        { duration: '60s', target: 5 },
        { duration: '60s', target: 40 },
        { duration: '60s', target: 80 },
        { duration: '60s', target: 120 },
        { duration: '60s', target: 200 },
      ],
    },
    wishlist_view_and_remove_load: {
      executor: 'ramping-vus',
      stages: [
        { duration: '60s', target: 10 },
        { duration: '120s', target: 50 },
        { duration: '180s', target: 100 },
      ],
    },
    wishlist_move_to_cart_load: {
      executor: 'ramping-vus',
      stages: [
        { duration: '120s', target: 10 },
        { duration: '120s', target: 150 },
        { duration: '120s', target: 300 },
      ],
    },
    wishlist_bulk_save_and_manage_load: {
      executor: 'ramping-vus',
      stages: [
        { duration: '120s', target: 20 },
        { duration: '120s', target: 400 },
        { duration: '120s', target: 20 },
      ],
    },
    wishlist_save_from_full_cart_load: {
      executor: 'ramping-vus',
      stages: [
        { duration: '10s', target: 10 },
        { duration: '20s', target: 500 },
        { duration: '10s', target: 10 },
        { duration: '120s', target: 10 },
      ],
    },
    wishlist_purchase_direct_load: {
      executor: 'ramping-vus',
      stages: [
        { duration: '120s', target: 5 },
        { duration: '120s', target: 125 },
        { duration: '120s', target: 250 },
      ],
    },
    wishlist_remove_without_cart_load: {
      executor: 'constant-vus',
      vus: 100,
      duration: '300s',
    },
  },
  thresholds: {
    'http_req_duration{scenario:wishlist_save_from_cart_load}': ['p(50)<500', 'p(90)<500', 'p(99)<500'],
    'http_req_duration{scenario:wishlist_view_and_remove_load}': ['p(90)<400', 'p(99)<400'],
    'http_req_duration{scenario:wishlist_move_to_cart_load}': ['p(90)<400', 'p(99)<400'],
    'http_req_duration{scenario:wishlist_bulk_save_and_manage_load}': ['p(90)<600', 'p(99)<600'],
    'http_req_duration{scenario:wishlist_save_from_full_cart_load}': ['p(90)<700', 'p(99)<700'],
    'http_req_duration{scenario:wishlist_purchase_direct_load}': ['p(90)<800', 'p(99)<800'],
    'http_req_duration{scenario:wishlist_remove_without_cart_load}': ['p(90)<400', 'p(99)<400'],
    'http_req_failed{scenario:wishlist_save_from_cart_load}': ['rate<0.02'],
    'http_req_failed{scenario:wishlist_view_and_remove_load}': ['rate<0.01'],
    'http_req_failed{scenario:wishlist_move_to_cart_load}': ['rate<0.015'],
    'http_req_failed{scenario:wishlist_bulk_save_and_manage_load}': ['rate<0.025'],
    'http_req_failed{scenario:wishlist_save_from_full_cart_load}': ['rate<0.03'],
    'http_req_failed{scenario:wishlist_purchase_direct_load}': ['rate<0.02'],
    'http_req_failed{scenario:wishlist_remove_without_cart_load}': ['rate<0.01'],
  },
};

const BASE_URL = __ENV.API_BASE_URL;
const DEFAULT_TEST_DATA = {
  username: '<username>',
  item_name: '<item_name>',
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
  const scenario = __VU % 7;
  const testData = DEFAULT_TEST_DATA;

  switch (scenario) {
    case 0:
      // wishlist_save_from_cart_load
      group('wishlist_save_from_cart_load', function () {
        const payload = {
          username: testData.username,
          item_name: testData.item_name,
        };
        const res = http.post(`${BASE_URL}${'/api/wishlist/save'}`, JSON.stringify(payload));
        check(res, {
          'status is 200': (r) => r.status === 200,
        });
        sleep(1);
      });
      break;
    case 1:
      // wishlist_view_and_remove_load
      group('wishlist_view_and_remove_load', function () {
        const payload = {
          username: testData.username,
          item_name: testData.item_name,
        };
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
      break;
    case 2:
      // wishlist_move_to_cart_load
      group('wishlist_move_to_cart_load', function () {
        const payload = {
          username: testData.username,
          item_name: testData.item_name,
        };
        const res = http.post(`${BASE_URL}${'/api/wishlist/move-to-cart'}`, JSON.stringify(payload));
        check(res, {
          'status is 200': (r) => r.status === 200,
        });
        sleep(1);
      });
      break;
    case 3:
      // wishlist_bulk_save_and_manage_load
      group('wishlist_bulk_save_and_manage_load', function () {
        const payload = {
          username: testData.username,
          item_names: testData.item_names,
        };
        const res = http.post(`${BASE_URL}${'/api/wishlist/bulk-save'}`, JSON.stringify(payload));
        check(res, {
          'status is 200': (r) => r.status === 200,
        });
        sleep(1);
      });
      break;
    case 4:
      // wishlist_save_from_full_cart_load
      group('wishlist_save_from_full_cart_load', function () {
        const payload = {
          username: testData.username,
          item_name: testData.item_name,
        };
        const res = http.post(`${BASE_URL}${'/api/wishlist/save'}`, JSON.stringify(payload));
        check(res, {
          'status is 200': (r) => r.status === 200,
        });
        sleep(1);
      });
      break;
    case 5:
      // wishlist_purchase_direct_load
      group('wishlist_purchase_direct_load', function () {
        const payload = {
          username: testData.username,
          item_name: testData.item_name,
        };
        const res = http.post(`${BASE_URL}${'/api/wishlist/purchase'}`, JSON.stringify(payload));
        check(res, {
          'status is 200': (r) => r.status === 200,
        });
        sleep(1);
      });
      break;
    case 6:
      // wishlist_remove_without_cart_load
      group('wishlist_remove_without_cart_load', function () {
        const payload = {
          username: testData.username,
          item_name: testData.item_name,
        };
        const res = http.del(`${BASE_URL}${'/api/wishlist/remove'}`, JSON.stringify(payload));
        check(res, {
          'status is 200': (r) => r.status === 200,
        });
        sleep(1);
      });
      break;
  }
}