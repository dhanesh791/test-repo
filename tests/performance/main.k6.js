import http from 'k6/http';
import { check } from 'k6';
import { group } from 'k6';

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
    },
    wishlist_view_and_remove_load: {
      executor: 'step-vus',
      startVUs: 10,
      stages: [
        { duration: '60s', target: 10 },
        { duration: '120s', target: 50 },
        { duration: '180s', target: 100 },
      ],
      gracefulStop: '30s',
    },
    wishlist_move_to_cart_load: {
      executor: 'ramping-vus',
      startVUs: 10,
      stages: [
        { duration: '120s', target: 100 },
        { duration: '120s', target: 200 },
        { duration: '120s', target: 300 },
        { duration: '120s', target: 200 },
        { duration: '120s', target: 100 },
      ],
    },
    wishlist_bulk_save_and_manage_load: {
      executor: 'ramping-vus',
      startVUs: 20,
      stages: [
        { duration: '120s', target: 200 },
        { duration: '120s', target: 400 },
        { duration: '120s', target: 200 },
        { duration: '120s', target: 0 },
      ],
    },
    wishlist_save_from_full_cart_load: {
      executor: 'ramping-vus',
      startVUs: 10,
      stages: [
        { duration: '30s', target: 500 },
        { duration: '120s', target: 10 },
      ],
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
    },
    wishlist_remove_without_cart_load: {
      executor: 'constant-vus',
      vus: 100,
      duration: '300s',
    },
  },
  thresholds: {
    http_req_duration: [
      'p(50)<500',
      'p(90)<500',
      'p(99)<500',
      'p(90)<400',
      'p(99)<400',
      'p(95)<400',
      'p(90)<600',
      'p(99)<600',
      'p(99)<700',
      'p(95)<800',
      'p(99)<400',
      'error_rate<0.02',
      'error_rate<0.01',
      'error_rate<0.015',
      'error_rate<0.025',
      'error_rate<0.03',
    ],
  },
};

const BASE_URL = __ENV.API_BASE_URL;

export default function () {
  // wishlist_save_from_cart_load
  group('wishlist_save_from_cart_load', function () {
    const payload = {
      username: '<username>',
      item_name: '<item_name>',
    };

    const res = http.post(`${BASE_URL}/api/wishlist/save`, JSON.stringify(payload), {
      headers: { 'Content-Type': 'application/json' },
    });

    check(res, {
      'status is 200': (r) => r.status === 200,
    });
  });

  // wishlist_view_and_remove_load
  group('wishlist_view_and_remove_load', function () {
    const payload = {
      username: '<username>',
      item_name: '<item_name>',
    };

    // View wishlist
    const viewRes = http.get(`${BASE_URL}/api/wishlist/view?username=${payload.username}&item_name=${payload.item_name}`);
    check(viewRes, {
      'view status is 200': (r) => r.status === 200,
    });

    // Remove from wishlist
    const removeRes = http.post(`${BASE_URL}/api/wishlist/remove`, JSON.stringify(payload), {
      headers: { 'Content-Type': 'application/json' },
    });
    check(removeRes, {
      'remove status is 200': (r) => r.status === 200,
    });
  });

  // wishlist_move_to_cart_load
  group('wishlist_move_to_cart_load', function () {
    const payload = {
      username: '<username>',
      item_name: '<item_name>',
    };

    const res = http.post(`${BASE_URL}/api/wishlist/move-to-cart`, JSON.stringify(payload), {
      headers: { 'Content-Type': 'application/json' },
    });

    check(res, {
      'status is 200': (r) => r.status === 200,
    });
  });

  // wishlist_bulk_save_and_manage_load
  group('wishlist_bulk_save_and_manage_load', function () {
    const payload = {
      username: '<username>',
      item_names: ['<item_name_1>', '<item_name_2>', '<item_name_3>'],
    };

    const res = http.post(`${BASE_URL}/api/wishlist/bulk-save`, JSON.stringify(payload), {
      headers: { 'Content-Type': 'application/json' },
    });

    check(res, {
      'status is 200': (r) => r.status === 200,
    });
  });

  // wishlist_save_from_full_cart_load
  group('wishlist_save_from_full_cart_load', function () {
    const payload = {
      username: '<username>',
      item_name: '<item_name>',
    };

    const res = http.post(`${BASE_URL}/api/wishlist/save`, JSON.stringify(payload), {
      headers: { 'Content-Type': 'application/json' },
    });

    check(res, {
      'status is 200': (r) => r.status === 200,
    });
  });

  // wishlist_purchase_direct_load
  group('wishlist_purchase_direct_load', function () {
    const payload = {
      username: '<username>',
      item_name: '<item_name>',
    };

    const res = http.post(`${BASE_URL}/api/wishlist/purchase`, JSON.stringify(payload), {
      headers: { 'Content-Type': 'application/json' },
    });

    check(res, {
      'status is 200': (r) => r.status === 200,
    });
  });

  // wishlist_remove_without_cart_load
  group('wishlist_remove_without_cart_load', function () {
    const payload = {
      username: '<username>',
      item_name: '<item_name>',
    };

    const res = http.post(`${BASE_URL}/api/wishlist/remove`, JSON.stringify(payload), {
      headers: { 'Content-Type': 'application/json' },
    });

    check(res, {
      'status is 200': (r) => r.status === 200,
    });
  });
}