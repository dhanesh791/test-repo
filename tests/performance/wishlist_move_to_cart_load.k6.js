import http from 'k6/http';
import { check, group } from 'k6';
import { Rate } from 'k6/metrics';

// Custom error rate metric
const errorRate = new Rate('error_rate');

export const options = {
  scenarios: {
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
  },
  thresholds: {
    http_req_duration: [
      { threshold: 'p(90) < 400', abortOnFail: true },
      { threshold: 'p(99) < 400', abortOnFail: true },
    ],
    error_rate: [
      { threshold: 'rate < 0.015', abortOnFail: true },
    ],
  },
};

const BASE_URL = __ENV.API_BASE_URL;

export default function () {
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
}