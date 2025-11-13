import http from 'k6/http';
import { check, group } from 'k6';
import { Rate } from 'k6/metrics';

// Custom error rate metric
const errorRate = new Rate('error_rate');

export const options = {
  scenarios: {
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
  },
  thresholds: {
    http_req_duration: [
      { threshold: 'p(90) < 600', abortOnFail: true },
      { threshold: 'p(99) < 600', abortOnFail: true },
    ],
    error_rate: [
      { threshold: 'rate < 0.025', abortOnFail: true },
    ],
  },
};

const BASE_URL = __ENV.API_BASE_URL;

export default function () {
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
}