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
  },
  thresholds: {
    http_req_duration: [
      'p(50)<500',
      'p(90)<500',
      'p(99)<500',
      'error_rate<0.02',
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

    check(res, {
      'status is 200': (r) => r.status === 200,
    });
  });
}