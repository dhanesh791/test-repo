# Performance Tests

## Tool Selection

This project uses [k6](https://k6.io/) for performance testing. k6 was selected because it is a modern, developer-centric load testing tool that supports JavaScript/TypeScript for test scripts, integrates well with CI/CD pipelines, and provides detailed metrics and thresholds for performance validation.

## Installation

k6 is installed as a dependency in the project. To install it locally:

```bash
npm install -g k6
```

## Running Tests

To run the performance tests in headless mode:

```bash
k6 run tests/performance/health_check.js
```

### Parameters Mapping

- `users`: Number of virtual users to simulate (e.g., 10)
- `spawn_rate`: Number of users to spawn per second (e.g., 2)
- `duration`: Total test duration (e.g., 1m)

Example with custom parameters:

```bash
k6 run --vus 10 --rate 2 --duration 1m tests/performance/health_check.js
```
