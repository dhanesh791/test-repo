import http from 'k6/http';
import { check, group } from 'k6';
import { Rate } from 'k6/metrics';

// Custom error rate metric
const errorRate = new Rate('error_rate');

export const options = {
  scenarios: {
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
  },
  thresholds: {
    http_req_duration: [
      { threshold: 'p(90) < 400', abortOnFail: true },
      { threshold: 'p(99) < 400', abortOnFail: true },
    ],
    error_rate: [
      { threshold: 'rate < 0.01', abortOnFail: true },
    ],
  },
};

const BASE_URL = __ENV.API_BASE_URL;

export default function () {
  group('wishlist_view_and_remove_load', function () {
    const payload = {
      username: '<username>',
      item_name: '<item_name>',
    };

    // First, view the wishlist item
    const viewRes = http.get(`${BASE_URL}/api/wishlist/view?username=${payload.username}&item_name=${payload.item_name}`);

    // Check for successful view response
    const viewCheckRes = check(viewRes, {
      'view status is 200': (r) => r.status === 200,
    });

    // Record error rate for view
    errorRate.add(!viewCheckRes);

    // Then, remove the wishlist item
    const removeRes = http.post(`${BASE_URL}/api/wishlist/remove`, JSON.stringify(payload), {
      headers: { 'Content-Type': 'application/json' },
    });

    // Check for successful remove response
    const removeCheckRes = check(removeRes, {
      'remove status is 200': (r) => r.status === 200,
    });

    // Record error rate for remove
    errorRate.add(!removeCheckRes);
  });
}