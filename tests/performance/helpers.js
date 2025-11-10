export function buildUrl(base, path, params = {}) {
  const url = new URL(path, base);
  Object.keys(params).forEach((key) => {
    url.searchParams.append(key, params[key]);
  });
  return url.toString();
}

export function validateResponse(res, expectedStatus, validations = {}) {
  const checks = {
    'has correct status': (r) => r.status === expectedStatus,
    ...validations,
  };
  
  return check(res, checks);
}

export function sleepRandom(min, max) {
  const delay = Math.floor(Math.random() * (max - min + 1)) + min;
  sleep(delay);
}