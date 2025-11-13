import http from 'k6/http';
import { check } from 'k6';
import { group } from 'k6';

export const options = {
  scenarios: {
    wishlist_save_from_full_cart_load: {
      executor: 'ramping-vus',
      startVUs: 10,
      stages: [
        { duration: '30s', target: 500 },
        { duration: '120s', target: 10 },
      ],
    },
  },
  thresholds: {
    http_req_duration: [
      'p(90)<700',
      'p(99)<700',
      'error_rate<0.03',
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

    check(res, {
      'status is 200': (r) => r.status === 200,
    });
  });
}