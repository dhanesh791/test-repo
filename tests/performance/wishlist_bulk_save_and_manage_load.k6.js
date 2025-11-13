import http from 'k6/http';
import { check } from 'k6';
import { group } from 'k6';

export const options = {
  scenarios: {
    wishlist_bulk_save_and_manage_load: {
      executor: 'ramping-vus',
      startVUs: 20,
      stages: [
        { duration: '120s', target: 200 },
        { duration: '120s', target: 400 },
        { duration: '120s', target: 200 },
        { duration: '120s', target: 0 },
      ],
    },
  },
  thresholds: {
    http_req_duration: [
      'p(90)<600',
      'p(99)<600',
      'error_rate<0.025',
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

    check(res, {
      'status is 200': (r) => r.status === 200,
    });
  });
}