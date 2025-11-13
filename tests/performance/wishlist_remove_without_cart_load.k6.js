import http from 'k6/http';
import { check } from 'k6';
import { group } from 'k6';

export const options = {
  scenarios: {
    wishlist_remove_without_cart_load: {
      executor: 'constant-vus',
      vus: 100,
      duration: '300s',
    },
  },
  thresholds: {
    http_req_duration: [
      'p(99)<400',
      'error_rate<0.01',
    ],
  },
};

const BASE_URL = __ENV.API_BASE_URL;

export default function () {
  group('wishlist_remove_without_cart_load', function () {
    const payload = {
      username: '<username>',
      item_name: '<item_name>',
    };

    const res = http.post(`${BASE_URL}/api/wishlist/remove`, JSON.stringify(payload), {
      headers: { 'Content-Type': 'application/json' },
    });

    check(res, {
      'status is 200': (r) => r.status === 200,
    });
  });
}