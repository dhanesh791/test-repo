import http from 'k6/http';
import { check, group } from 'k6';
import { Rate } from 'k6/metrics';

// Custom error rate metric
const errorRate = new Rate('error_rate');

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
    http_req_duration: [
      { threshold: 'p(90) < 800', abortOnFail: true },
      { threshold: 'p(99) < 800', abortOnFail: true },
    ],
    error_rate: [
      { threshold: 'rate < 0.02', abortOnFail: true },
    ],
  },
};

const BASE_URL = __ENV.API_BASE_URL;

export default function () {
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
}