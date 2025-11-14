import http from 'k6/http';
import { check, group, sleep } from 'k6';
import { Rate, Trend } from 'k6/metrics';

// Scenario-specific metrics
const errorRate = new Rate('error_rate{scenario:wishlist_save_from_cart}');
const latency = new Trend('http_req_duration{scenario:wishlist_save_from_cart}');

export const options = {
  scenarios: {
    wishlist_save_from_cart: {
      executor: 'ramping-vus',
      stages: [
        { duration: '300s', target: 200 },
      ],
      gracefulRampDown: '30s',
    },
  },
  thresholds: {
    'http_req_duration{scenario:wishlist_save_from_cart}': ['p(95)<500'],
    'error_rate{scenario:wishlist_save_from_cart}': ['rate<0.02'],
  },
};

const BASE_URL = __ENV.API_BASE_URL;

export function setup() {
  // Setup: Create a test user and add items to their cart
  const user = { username: 'perf_user_123', item_name: 'test_item' };
  
  // Add item to cart
  const addRes = http.post(`${BASE_URL}/api/cart/add`, JSON.stringify(user), {
    headers: { 'Content-Type': 'application/json' },
  });
  
  if (addRes.status !== 200) {
    throw new Error(`Failed to setup: ${addRes.status} ${addRes.body}`);
  }
  
  return { user };
}

export function teardown(data) {
  // Teardown: Remove the test item from cart
  const removeRes = http.post(`${BASE_URL}/api/cart/remove`, JSON.stringify(data.user), {
    headers: { 'Content-Type': 'application/json' },
  });
  
  if (removeRes.status !== 200) {
    console.error(`Failed to teardown: ${removeRes.status} ${removeRes.body}`);
  }
}

export default function (data) {
  const user = data.user;
  
  group('Save Items from Cart to Wishlist', function () {
    // Save item from cart to wishlist
    const saveRes = http.post(`${BASE_URL}/api/wishlist/save_from_cart`, JSON.stringify(user), {
      headers: { 'Content-Type': 'application/json' },
    });
    
    const saveCheck = check(saveRes, {
      'save to wishlist status is 200': (r) => r.status === 200,
    });
    
    if (!saveCheck) {
      errorRate.add(1);
    } else {
      errorRate.add(0);
    }
    
    latency.add(saveRes.timings.duration);
    
    // Small delay to simulate user thinking time
    sleep(1);
  });
}