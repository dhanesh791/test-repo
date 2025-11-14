import http from 'k6/http';
import { check } from 'k6';
import { group } from 'k6';
import { Trend, Rate } from 'k6/metrics';

// Base URL from environment variable
const BASE_URL = __ENV.API_BASE_URL;

// Shared metrics for all scenarios
export const metrics = {
  latency: new Trend('http_req_duration', true),
  errorRate: new Rate('http_req_failed'),
};

/**
 * Setup function to prepare prerequisite data for all performance tests
 * Creates test users and initial wishlist items
 */
export function setup() {
  console.log('Setting up test data...');
  
  // Create a test user
  const user = createTestUser();
  
  // Create initial wishlist items for the user
  const items = [
    { name: 'item1', category: 'electronics' },
    { name: 'item2', category: 'books' },
    { name: 'item3', category: 'clothing' }
  ];
  
  const wishlistItems = [];
  for (const item of items) {
    const createdItem = createWishlistItem(user.username, item.name);
    if (createdItem) {
      wishlistItems.push(createdItem);
    }
  }
  
  return {
    user: user,
    wishlistItems: wishlistItems
  };
}

/**
 * Teardown function to clean up test data and reset mutable state
 */
export function teardown() {
  console.log('Cleaning up test data...');
  // Cleanup logic can be added here if needed
}

/**
 * Create a test user with a unique username for performance testing
 */
export function createTestUser() {
  const username = `perf_user_${Date.now()}`;
  const payload = { username: username };
  
  const res = http.post(`${BASE_URL}/api/users/create`, JSON.stringify(payload), {
    headers: { 'Content-Type': 'application/json' },
  });
  
  if (res.status === 200) {
    console.log(`Created test user: ${username}`);
    return { username: username };
  } else {
    console.error(`Failed to create test user: ${res.status} - ${res.body}`);
    return null;
  }
}

/**
 * Create a wishlist item for a given user
 */
export function createWishlistItem(username, itemName) {
  const payload = { username: username, item_name: itemName };
  
  const res = http.post(`${BASE_URL}/api/wishlist/save`, JSON.stringify(payload), {
    headers: { 'Content-Type': 'application/json' },
  });
  
  if (res.status === 200) {
    console.log(`Created wishlist item: ${itemName} for user: ${username}`);
    return { name: itemName, username: username };
  } else {
    console.error(`Failed to create wishlist item: ${res.status} - ${res.body}`);
    return null;
  }
}

/**
 * Remove a wishlist item for a given user
 */
export function removeWishlistItem(username, itemName) {
  const payload = { username: username, item_name: itemName };
  
  const res = http.post(`${BASE_URL}/api/wishlist/remove`, JSON.stringify(payload), {
    headers: { 'Content-Type': 'application/json' },
  });
  
  if (res.status === 200) {
    console.log(`Removed wishlist item: ${itemName} for user: ${username}`);
    return true;
  } else {
    console.error(`Failed to remove wishlist item: ${res.status} - ${res.body}`);
    return false;
  }
}

/**
 * Generic HTTP request helper with error handling and assertions
 */
export function makeHttpRequest(method, url, payload = null, headers = {}) {
  let res;
  
  switch (method.toLowerCase()) {
    case 'post':
      res = http.post(url, JSON.stringify(payload), { headers: headers });
      break;
    case 'get':
      res = http.get(url, { headers: headers });
      break;
    case 'put':
      res = http.put(url, JSON.stringify(payload), { headers: headers });
      break;
    case 'delete':
      res = http.del(url, { headers: headers });
      break;
    default:
      throw new Error(`Unsupported HTTP method: ${method}`);
  }
  
  return res;
}

/**
 * Validate HTTP response status and structure for performance tests
 */
export function validateResponse(res, expectedStatus = 200) {
  const checks = {
    'status is correct': (r) => r.status === expectedStatus,
  };
  
  const result = check(res, checks);
  
  if (!result) {
    console.error(`Response validation failed: ${res.status} - ${res.body}`);
  }
  
  return result;
}

/**
 * Extract scenario name from test context for tagging metrics
 */
export function getScenarioName() {
  // This function can be extended to extract scenario name from context
  // For now, it returns a placeholder
  return 'unknown_scenario';
}