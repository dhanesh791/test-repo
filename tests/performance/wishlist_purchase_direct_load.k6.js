import http from 'k6/http';
import { check } from 'k6';
import { group } from 'k6';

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
    },
  },
  thresholds: {
    http_req_duration: [
      'p(90)<800',
      'p(99)<800',
      'error_rate<0.02',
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

    check(res, {
      'status is 200': (r) => r.status === 200,
    });
  });
}