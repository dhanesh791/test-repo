import http from 'k6/http';

/**
 * Builds a full URL by combining the base URL from environment variables with a given path.
 * @param {string} path - The API endpoint path to append to the base URL.
 * @returns {string} The complete URL.
 */
export function buildUrl(path) {
  const baseUrl = __ENV.API_BASE_URL;
  if (!baseUrl) {
    throw new Error('API_BASE_URL environment variable is not set');
  }
  // Ensure there's exactly one slash between base URL and path
  const separator = baseUrl.endsWith('/') || path.startsWith('/') ? '' : '/';
  return `${baseUrl}${separator}${path}`;
}

/**
 * Applies common request options such as headers to an options object.
 * @param {object} options - The initial options object.
 * @param {object} testData - The test data containing headers and other configurations.
 * @returns {object} The updated options object with common settings applied.
 */
export function applyCommonOptions(options = {}, testData = {}) {
  const updatedOptions = Object.assign({}, options);
  
  if (testData.headers) {
    updatedOptions.headers = Object.assign({}, updatedOptions.headers, testData.headers);
  }
  
  return updatedOptions;
}

/**
 * Validates the response status code against expected values.
 * @param {object} response - The k6 HTTP response object.
 * @param {Array<number>} expectedStatuses - An array of acceptable HTTP status codes.
 * @returns {boolean} True if the response status code matches one of the expected values, false otherwise.
 */
export function validateResponse(response, expectedStatuses = [200]) {
  return expectedStatuses.includes(response.status);
}
