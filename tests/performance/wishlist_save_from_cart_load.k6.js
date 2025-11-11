import { check } from 'k6';
import { Trend, Rate } from 'k6/metrics';
import { sleep } from 'k6';
import http from 'k6/http';

import { getApiUrl, getTestData } from './helpers.js';

// Custom metrics
const latency = new Trend('latency');
const errorRate = new Rate('error_rate');

// Scenario options
export const options = {
  scenarios: {
    wishlist_save_from_cart_load: {
      executor: 'ramping-vus',
      startVUs: 5,
      stages: [
        { duration: '300s', target: 200 },
      ],
      gracefulStop: '30s',
    },
  },
  thresholds: {
    'latency': [
      { threshold: 'p95 < 500', abortOnFail: true },
    ],
    'error_rate': [
      { threshold: 'rate < 0.02', abortOnFail: true },
    ],
  },
};

// Setup function
export function setup() {
  const testData = getTestData();
  return testData;
}

// Default function
export default function (data) {
  const baseUrl = getApiUrl();
  const { username, item_name } = data;

  const url = `${baseUrl}/api/wishlist/save`;
  const payload = JSON.stringify({
    username: username,
    item_name: item_name,
  });

  const params = {
    headers: {
      'Content-Type': 'application/json',
    },
  };

  const res = http.post(url, payload, params);

  // Record metrics
  latency.add(res.timings.duration);
  errorRate.add(res.status !== 200);

  // Assertions
  check(res, {
    'status is 200': (r) => r.status === 200,
  });

  sleep(1);
}