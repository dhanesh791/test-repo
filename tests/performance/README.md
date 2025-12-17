# Performance Tests

## Tool Selection

**Selected Tool**: k6

**Rationale**: k6 was selected as the performance testing tool due to its scriptability in JavaScript, strong support for modern HTTP protocols, and ability to run tests both locally and in CI/CD environments. It provides detailed metrics and threshold assertions that align well with our performance testing requirements.

**Run Command Template**: `K6_WEB_DASHBOARD=false k6 run tests/performance/main.k6.js`

## Test Scenarios

1. **Ramp Load Test - Orders API** (Priority: HIGH)
   - Simulates gradual increase in users to the Orders API to evaluate system behavior under growing load.

2. **Wave Load Test - Orders API** (Priority: HIGH)
   - Simulates fluctuating user traffic on the Orders API to test stability during varying load conditions.

3. **Endurance Test - Orders API** (Priority: HIGH)
   - Runs sustained load for 30 minutes to identify memory leaks or performance degradation over time.

## Environment Setup

Before running the tests, ensure the `API_BASE_URL` environment variable is set to the target API endpoint:

```bash
export API_BASE_URL=https://your-api-endpoint.com
```

## Running Tests

### Headless Mode

To run tests in headless mode (without the web dashboard):

```bash
K6_WEB_DASHBOARD=false k6 run tests/performance/main.k6.js
```

### Local Development

To run tests with the k6 web dashboard for local development:

```bash
k6 run tests/performance/main.k6.js
```

## Artifacts and Reporting

k6 generates detailed reports that can be captured for analysis:

- **Threshold Reports**: k6 automatically evaluates threshold assertions and includes results in the console output.
- **HTML Dashboards**: When running with `K6_WEB_DASHBOARD=true`, k6 provides an interactive web dashboard for real-time metrics visualization.

To save the results to a file, you can redirect the output:

```bash
k6 run tests/performance/main.k6.js --out json=results.json
```

## Load Shape Mappings

Each load shape type is mapped to k6 executors as follows:

- **Ramp Load Shape**: Uses the `ramping-vus` executor to gradually increase the number of virtual users from `start_users` to `end_users` over the specified duration.
- **Wave Load Shape**: Approximated using the `ramping-vus` executor with multiple stages to simulate fluctuating traffic between `min_users` and `max_users` over the wave duration.
- **Constant Load Shape**: Uses the `constant-vus` executor to maintain a steady number of virtual users for the specified duration.

## Threshold Rationale

Performance thresholds are defined to ensure the Orders API meets service level objectives (SLOs):

- **Latency**: 95th percentile latency must be less than 2000ms to ensure a good user experience.
- **Error Rate**: Error rate must be less than or equal to 1% to maintain service reliability.

These thresholds are applied per scenario using tagged metrics (e.g., `http_req_duration{scenario:name}`) to ensure accurate evaluation. Thresholds are set to `abortOnFail=false` to allow tests to complete and provide full metrics even if SLAs are breached.