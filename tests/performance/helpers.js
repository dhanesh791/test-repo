export function getBaseUrl() {
  return __ENV.API_BASE_URL;
}

export function substituteTestData(template, testData) {
  let result = JSON.stringify(template);
  for (const [key, value] of Object.entries(testData)) {
    if (Array.isArray(value)) {
      // For arrays, we replace the entire array placeholder
      const placeholder = `<${key}>`;
      const arrayStr = JSON.stringify(value);
      result = result.replace(new RegExp(placeholder, 'g'), arrayStr);
    } else {
      // For scalar values, replace the placeholder
      const placeholder = `<${key}>`;
      result = result.replace(new RegExp(placeholder, 'g'), value);
    }
  }
  return JSON.parse(result);
}

export function setupWishlistScenario(testData) {
  // Setup logic for wishlist scenarios
  // This function can be extended to create prerequisite data
  return testData;
}

export function teardownWishlistScenario() {
  // Teardown logic for wishlist scenarios
  // This function can be extended to clean up test data
}

export default {
  getBaseUrl,
  substituteTestData,
  setupWishlistScenario,
  teardownWishlistScenario,
};