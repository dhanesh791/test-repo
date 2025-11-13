import http from 'k6/http';
import { check, group } from 'k6';
import { Rate } from 'k6/metrics';

// Custom error rate metric
const errorRate = new Rate('error_rate');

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
        { duration: '120s', target: 400 },
        { duration: '120s', target: 20 },
        { duration: '120s', target: 400 },
        { duration: '120s', target: 20 },
        { duration: '120s', target: 400 },
      ],
      gracefulRampDown: '30s',
    },
    wishlist_save_from_full_cart_load: {
      executor: 'ramping-vus',
      startVUs: 10,
      stages: [
        { duration: '30s', target: 500 },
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
    },
  },
  thresholds: {
    'http_req_duration{scenario:wishlist_save_from_cart_load}': [
      { threshold: 'p(50) < 500', abortOnFail: true },
      { threshold: 'p(90) < 500', abortOnFail: true },
      { threshold: 'p(99) < 500', abortOnFail: true },
    ],
    'http_req_duration{scenario:wishlist_view_and_remove_load}': [
      { threshold: 'p(90) < 400', abortOnFail: true },
      { threshold: 'p(99) < 400', abortOnFail: true },
    ],
    'http_req_duration{scenario:wishlist_move_to_cart_load}': [
      { threshold: 'p(90) < 400', abortOnFail: true },
      { threshold: 'p(99) < 400', abortOnFail: true },
    ],
    'http_req_duration{scenario:wishlist_bulk_save_and_manage_load}': [
      { threshold: 'p(90) < 600', abortOnFail: true },
      { threshold: 'p(99) < 600', abortOnFail: true },
    ],
    'http_req_duration{scenario:wishlist_save_from_full_cart_load}': [
      { threshold: 'p(90) < 700', abortOnFail: true },
      { threshold: 'p(99) < 700', abortOnFail: true },
    ],
    'http_req_duration{scenario:wishlist_purchase_direct_load}': [
      { threshold: 'p(90) < 800', abortOnFail: true },
      { threshold: 'p(99) < 800', abortOnFail: true },
    ],
    'http_req_duration{scenario:wishlist_remove_without_cart_load}': [
      { threshold: 'p(90) < 400', abortOnFail: true },
      { threshold: 'p(99) < 400', abortOnFail: true },
    ],
    'error_rate{scenario:wishlist_save_from_cart_load}': [
      { threshold: 'rate < 0.02', abortOnFail: true },
    ],
    'error_rate{scenario:wishlist_view_and_remove_load}': [
      { threshold: 'rate < 0.01', abortOnFail: true },
    ],
    'error_rate{scenario:wishlist_move_to_cart_load}': [
      { threshold: 'rate < 0.015', abortOnFail: true },
    ],
    'error_rate{scenario:wishlist_bulk_save_and_manage_load}': [
      { threshold: 'rate < 0.025', abortOnFail: true },
    ],
    'error_rate{scenario:wishlist_save_from_full_cart_load}': [
      { threshold: 'rate < 0.03', abortOnFail: true },
    ],
    'error_rate{scenario:wishlist_purchase_direct_load}': [
      { threshold: 'rate < 0.02', abortOnFail: true },
    ],
    'error_rate{scenario:wishlist_remove_without_cart_load}': [
      { threshold: 'rate < 0.01', abortOnFail: true },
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

    // Check for successful response
    const checkRes = check(res, {
      'status is 200': (r) => r.status === 200,
    });

    // Record error rate
    errorRate.add(!checkRes);
  });

  // wishlist_view_and_remove_load
  group('wishlist_view_and_remove_load', function () {
    const payload = {
      username: '<username>',
      item_name: '<item_name>',
    };

    const res = http.get(`${BASE_URL}/api/wishlist/view?username=${payload.username}&item_name=${payload.item_name}`);

    // Check for successful response
    const checkRes = check(res, {
      'status is 200': (r) => r.status === 200,
    });

    // Record error rate
    errorRate.add(!checkRes);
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

    // Check for successful response
    const checkRes = check(res, {
      'status is 200': (r) => r.status === 200,
    });

    // Record error rate
    errorRate.add(!checkRes);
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

    // Check for successful response
    const checkRes = check(res, {
      'status is 200': (r) => r.status === 200,
    });

    // Record error rate
    errorRate.add(!checkRes);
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

    // Check for successful response
    const checkRes = check(res, {
      'status is 200': (r) => r.status === 200,
    });

    // Record error rate
    errorRate.add(!checkRes);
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

    // Check for successful response
    const checkRes = check(res, {
      'status is 200': (r) => r.status === 200,
    });

    // Record error rate
    errorRate.add(!checkRes);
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

    // Check for successful response
    const checkRes = check(res, {
      'status is 200': (r) => r.status === 200,
    });

    // Record error rate
    errorRate.add(!checkRes);
  });
}