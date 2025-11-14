import http from 'k6/http';
import { check, group, sleep } from 'k6';
import { Rate, Trend } from 'k6/metrics';

// Scenario-specific metrics
const errorRate = new Rate('error_rate{scenario:cart_move_stress}');
const latency = new Trend('http_req_duration{scenario:cart_move_stress}');

export const options = {
  scenarios: {
    cart_move_stress: {
      executor: 'ramping-vus',
      stages: [
        { duration: '60s', target: 10 },
        { duration: '60s', target: 300 },
        { duration: '60s', target: 10 },
      ],
      gracefulRampDown: '30s',
    },
  },
  thresholds: {
    'http_req_duration{scenario:cart_move_stress}': ['p(95)<400'],
    'error_rate{scenario:cart_move_stress}': ['rate<0.015'],
  },
};

const BASE_URL = __ENV.API_BASE_URL;

export function setup() {
  // Setup: Create a test user and add items to their wishlist
  const user = { username: 'perf_user_123', item_name: 'test_item' };
  
  // Add item to wishlist
  const addRes = http.post(`${BASE_URL}/api/wishlist/save`, JSON.stringify(user), {
    headers: { 'Content-Type': 'application/json' },
  });
  
  if (addRes.status !== 200) {
    throw new Error(`Failed to setup: ${addRes.status} ${addRes.body}`);
  }
  
  return { user };
}

export function teardown(data) {
  // Teardown: Remove the test item from wishlist
  const removeRes = http.post(`${BASE_URL}/api/wishlist/remove`, JSON.stringify(data.user), {
    headers: { 'Content-Type': 'application/json' },
  });
  
  if (removeRes.status !== 200) {
    console.error(`Failed to teardown: ${removeRes.status} ${removeRes.body}`);
  }
}

export default function (data) {
  const user = data.user;
  
  group('Move Items Back to Cart', function () {
    // Move item from wishlist back to cart
    const moveRes = http.post(`${BASE_URL}/api/cart/move_from_wishlist`, JSON.stringify(user), {
      headers: { 'Content-Type': 'application/json' },
    });
    
    const moveCheck = check(moveRes, {
      'move to cart status is 200': (r) => r.status === 200,
    });
    
    if (!moveCheck) {
      errorRate.add(1);
    } else {
      errorRate.add(0);
    }
    
    latency.add(moveRes.timings.duration);
    
    // Small delay to simulate user thinking time
    sleep(1);
  });
}