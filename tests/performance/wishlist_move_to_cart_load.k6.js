import http from 'k6/http';
import { check } from 'k6';
import { group } from 'k6';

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
    },
  },
  thresholds: {
    http_req_duration: [
      'p(90)<400',
      'p(99)<400',
      'error_rate<0.015',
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

    check(res, {
      'status is 200': (r) => r.status === 200,
    });
  });
}