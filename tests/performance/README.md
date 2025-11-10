# Performance Tests

## Tool Selection

This project uses [k6](https://k6.io/) for performance testing.

k6 was selected as the performance testing tool because it is a modern, developer-centric load testing tool that offers:
- A JavaScript/TypeScript-based scripting API
- Built-in metrics and thresholds
- Easy integration with CI/CD pipelines
- Strong community support and documentation

## Installation

k6 is installed as a system-level tool. To install it, follow the official installation guide:

- [Install k6 on macOS](https://k6.io/docs/get-started/installation/#macos)
- [Install k6 on Linux](https://k6.io/docs/get-started/installation/#linux)
- [Install k6 on Windows](https://k6.io/docs/get-started/installation/#windows)

## Running Tests

Set the base URL for the API under test:

```bash
export API_BASE_URL=https://your-api-base-url.com
```

### Health Check Scenario

Run the health check scenario with 10 virtual users for 1 minute:

```bash
k6 run --vus 10 --duration 1m tests/performance/health.k6.js
```

### Orders Flow Scenario

Run the orders flow scenario with 20 virtual users for 2 minutes:

```bash
k6 run --vus 20 --duration 2m tests/performance/orders.k6.js
```

### All Scenarios

Run all performance tests:

```bash
k6 run --vus 20 --duration 2m tests/performance/health.k6.js tests/performance/orders.k6.js
```

## Test Structure

- `tests/performance/health.k6.js`: Tests the `/health` endpoint.
- `tests/performance/orders.k6.js`: Tests the `/orders` endpoint flow (POST then GET).

## Thresholds

- **Health Check**: P95 latency should be under 300ms with an error rate below 1%.
- **Orders Flow**: P95 latency should be under 500ms.

These thresholds can be adjusted in the `options.thresholds` section of each test file.
