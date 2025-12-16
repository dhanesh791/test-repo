# Performance Tests

## Tool Selection

**Selected Tool**: k6

**Rationale**: k6 was chosen as the performance testing tool due to its developer-friendly JavaScript syntax, excellent CI/CD integration capabilities, and strong support for modern load testing practices. It provides detailed metrics and threshold assertions that align well with our performance validation requirements.

## Environment Setup

Before running the performance tests, ensure the `API_BASE_URL` environment variable is set to the target API endpoint:

```bash
export API_BASE_URL=https://your-api-endpoint.com
```

## Run Commands

### Headless Execution

To run all performance tests in headless mode:

```bash
K6_WEB_DASHBOARD=false k6 run tests/performance/main.k6.js
```

### Local Development

For local development with the k6 web dashboard:

```bash
k6 run tests/performance/main.k6.js
```

## Scenarios

### 1. Ramp Load Test - Orders API (HIGH Priority)

**Description**: Simulates gradual increase in users to the Orders API to evaluate system behavior under growing load.

**Target URL**: `/api/orders`

**Load Shape**: Ramp from 10 to 100 users over 300 seconds

**Metrics**:
- Latency Percentiles: 50th, 95th, 99th
- Throughput
- Error Rate

**Thresholds**:
- 95th Percentile Latency < 2000ms
- Error Rate <= 1%

### 2. Wave Load Test - Orders API (HIGH Priority)

**Description**: Simulates fluctuating user traffic on the Orders API to test stability during varying load conditions.

**Target URL**: `/api/orders`

**Load Shape**: Wave pattern between 20-100 users over 600 seconds

**Metrics**:
- Latency Percentiles: 50th, 95th, 99th
- Throughput
- Error Rate

**Thresholds**:
- 95th Percentile Latency < 2000ms
- Error Rate <= 1%

### 3. Endurance Test - Orders API (HIGH Priority)

**Description**: Runs sustained load for 30 minutes to identify memory leaks or performance degradation over time.

**Target URL**: `/api/orders`

**Load Shape**: Constant 50 users for 1800 seconds (30 minutes)

**Metrics**:
- Latency Percentiles: 50th, 95th, 99th
- Throughput
- Error Rate

**Thresholds**:
- 95th Percentile Latency < 2000ms
- Error Rate <= 1%

## Artifacts

### Threshold Reports

k6 automatically evaluates threshold assertions during test execution. Failed thresholds will be reported in the console output. For detailed metrics analysis, you can export results to various outputs (JSON, CSV) by adding appropriate k6 options.

### HTML Dashboards

To generate an HTML dashboard with detailed metrics visualization:

```bash
k6 run --out web-dashboard tests/performance/main.k6.js
```

This will start a local web server with real-time metrics visualization during the test execution.