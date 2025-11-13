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
  },
  thresholds: {
    http_req_duration: [
      { threshold: 'p(50) < 500', abortOnFail: true },
      { threshold: 'p(90) < 500', abortOnFail: true },
      { threshold: 'p(99) < 500', abortOnFail: true },
    ],
    error_rate: [
      { threshold: 'rate < 0.02', abortOnFail: true },
    ],
  },
};

const BASE_URL = __ENV.API_BASE_URL;

export default function () {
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
}