import http from 'k6/http';
import { check, group } from 'k6';
import { Rate } from 'k6/metrics';

// Custom error rate metric
const errorRate = new Rate('error_rate');

export const options = {
  scenarios: {
    wishlist_save_from_full_cart_load: {
      executor: 'ramping-vus',
      startVUs: 10,
      stages: [
        { duration: '30s', target: 500 },
        { duration: '120s', target: 10 },
      ],
      gracefulRampDown: '30s',
    },
  },
  thresholds: {
    http_req_duration: [
      { threshold: 'p(90) < 700', abortOnFail: true },
      { threshold: 'p(99) < 700', abortOnFail: true },
    ],
    error_rate: [
      { threshold: 'rate < 0.03', abortOnFail: true },
    ],
  },
};

const BASE_URL = __ENV.API_BASE_URL;

export default function () {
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
}