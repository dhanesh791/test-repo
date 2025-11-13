import { check } from 'k6';

/**
 * Retrieves the API base URL from the environment variable.
 * @returns {string} The base URL for the API.
 */
export function getBaseUrl() {
  const baseUrl = __ENV.API_BASE_URL;
  if (!baseUrl) {
    throw new Error('API_BASE_URL environment variable is not set');
  }
  return baseUrl;
}

/**
 * Substitutes placeholders in test data with actual values.
 * @param {Object} testData - The test data object with placeholders.
 * @param {Object} values - The actual values to substitute.
 * @returns {Object} The test data with placeholders replaced.
 */
export function substituteTestData(testData, values) {
  const substituted = {};
  for (const [key, value] of Object.entries(testData)) {
    if (typeof value === 'string' && value.startsWith('<') && value.endsWith('>')) {
      const placeholder = value.slice(1, -1);
      substituted[key] = values[placeholder] || value;
    } else if (Array.isArray(value)) {
      substituted[key] = value.map(item => {
        if (typeof item === 'string' && item.startsWith('<') && item.endsWith('>')) {
          const placeholder = item.slice(1, -1);
          return values[placeholder] || item;
        }
        return item;
      });
    } else {
      substituted[key] = value;
    }
  }
  return substituted;
}

/**
 * Creates a standardized payload for wishlist operations.
 * @param {string} username - The username for the operation.
 * @param {string} itemName - The item name for the operation.
 * @returns {Object} The standardized payload.
 */
export function createWishlistPayload(username, itemName) {
  return {
    username,
    item_name: itemName,
  };
}

/**
 * Creates a standardized payload for bulk wishlist operations.
 * @param {string} username - The username for the operation.
 * @param {Array<string>} itemNames - The list of item names for the operation.
 * @returns {Object} The standardized payload.
 */
export function createBulkWishlistPayload(username, itemNames) {
  return {
    username,
    item_names: itemNames,
  };
}

/**
 * Validates a response and handles failures.
 * @param {Object} res - The HTTP response object.
 * @param {string} scenarioName - The name of the scenario for logging.
 * @returns {boolean} True if the response is valid, false otherwise.
 */
export function validateResponse(res, scenarioName) {
  const checkRes = check(res, {
    'status is 200': (r) => r.status === 200,
  });

  if (!checkRes) {
    console.log(`Scenario ${scenarioName} failed with status ${res.status}`);
  }

  return checkRes;
}