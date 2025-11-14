import http from 'k6/http';
import { check, group, sleep } from 'k6';
import { Rate, Trend } from 'k6/metrics';

// Scenario-specific metrics
const errorRate = new Rate('error_rate{scenario:wishlist_view_remove}');
const latency = new Trend('http_req_duration{scenario:wishlist_view_remove}');

export const options = {
  scenarios: {
    wishlist_view_remove: {
      executor: 'ramping-vus',
      stages: [
        { duration: '60s', target: 10 },
        { duration: '60s', target: 50 },
        { duration: '60s', target: 100 },
      ],
      gracefulRampDown: '30s',
    },
  },
  thresholds: {
    'http_req_duration{scenario:wishlist_view_remove}': ['p(99)<400'],
    'error_rate{scenario:wishlist_view_remove}': ['rate<0.01'],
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
  
  group('View and Remove Wishlist Items', function () {
    // View wishlist
    const viewRes = http.get(`${BASE_URL}/api/wishlist/view?username=${user.username}`);
    const viewCheck = check(viewRes, {
      'view wishlist status is 200': (r) => r.status === 200,
    });
    
    if (!viewCheck) {
      errorRate.add(1);
    } else {
      errorRate.add(0);
    }
    
    latency.add(viewRes.timings.duration);
    
    // Remove item from wishlist
    const removeRes = http.post(`${BASE_URL}/api/wishlist/remove`, JSON.stringify(user), {
      headers: { 'Content-Type': 'application/json' },
    });
    
    const removeCheck = check(removeRes, {
      'remove wishlist item status is 200': (r) => r.status === 200,
    });
    
    if (!removeCheck) {
      errorRate.add(1);
    } else {
      errorRate.add(0);
    }
    
    latency.add(removeRes.timings.duration);
    
    // Small delay to simulate user thinking time
    sleep(1);
  });
}