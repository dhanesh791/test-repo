import http from 'k6/http';
import { check } from 'k6';
import { group } from 'k6';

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
      gracefulStop: '30s',
    },
  },
  thresholds: {
    http_req_duration: [
      'p(90)<400',
      'p(99)<400',
      'error_rate<0.01',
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
}