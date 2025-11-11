import { check } from 'k6';
import { Trend, Rate } from 'k6/metrics';
import { sleep } from 'k6';
import http from 'k6/http';

// Helper function to get API base URL from environment
export function getApiUrl() {
  return __ENV.API_BASE_URL || 'http://localhost:8080';
}

// Helper function to get test data with placeholder substitution
export function getTestData() {
  // In a real implementation, this would read from environment variables or a data file
  // For now, we'll use default values or environment variables
  const testData = {
    username: __ENV.TEST_USERNAME || '<username>',
    item_name: __ENV.TEST_ITEM_NAME || '<item_name>',
  };

  return testData;
}

// Helper function to perform API calls with common configurations
export function apiCall(url, method, payload, params = {}) {
  // Set default headers
  const defaultParams = {
    headers: {
      'Content-Type': 'application/json',
    },
    ...params,
  };

  // Perform the HTTP request
  let res;
  switch (method.toUpperCase()) {
    case 'GET':
      res = http.get(url, defaultParams);
      break;
    case 'POST':
      res = http.post(url, payload, defaultParams);
      break;
    case 'PUT':
      res = http.put(url, payload, defaultParams);
      break;
    case 'DELETE':
      res = http.del(url, payload, defaultParams);
      break;
    default:
      throw new Error(`Unsupported HTTP method: ${method}`);
  }

  return res;
}

// Helper function to setup common scenario state
export function setupScenario() {
  // This function can be extended to perform any pre-test setup
  // For example, initializing database connections, setting up test data, etc.
  
  // For now, we just return an empty object
  return {};
}

// Helper function to record metrics
export function recordMetrics(res, latencyMetric, errorRateMetric) {
  // Record latency
  latencyMetric.add(res.timings.duration);

  // Record error rate
  errorRateMetric.add(res.status !== 200);
}

// Helper function to perform assertions
export function performAssertions(res, assertions) {
  const checks = {};
  
  for (const assertion of assertions) {
    const metric = assertion.metric;
    const operator = assertion.operator;
    const value = assertion.value;
    
    switch (metric) {
      case 'p95_latency':
        checks['p95 latency'] = (r) => r.timings.duration <= value;
        break;
      case 'error_rate':
        checks['error rate'] = (r) => r.status === 200;
        break;
      default:
        // Handle other metrics if needed
        break;
    }
  }
  
  check(res, checks);
}