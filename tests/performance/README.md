# Performance Tests

## Tool Selection

**Selected Tool**: Locust
**Rationale**: Locust was selected as the performance testing tool due to its Python-based implementation, ease of use, and ability to define complex load patterns through code. It provides real-time web UI for monitoring tests and supports distributed testing for large-scale scenarios.

## Setup Instructions

1. Install Locust:
   ```bash
   pip install locust
   ```

2. Set the required environment variable:
   ```bash
   export API_BASE_URL=https://your-api-endpoint.com
   ```

3. Run tests using the commands below

## Environment Variables

- `API_BASE_URL`: Required. The base URL of the API under test. Example: `https://api.example.com`

## Run Commands

### Ramp Load Test - Orders API
Simulates gradual increase in users to the Orders API to evaluate system behavior under growing load.
```bash
locust -f tests/performance/locustfile.py --host=$API_BASE_URL -u 100 -r 3 -t 5m --headless --run-time 5m
```

### Wave Load Test - Orders API
Simulates fluctuating user traffic on the Orders API to test stability during varying load conditions.
```bash
locust -f tests/performance/locustfile.py --host=$API_BASE_URL -u 100 -r 2 -t 10m --headless --run-time 10m
```

### Endurance Test - Orders API
Runs sustained load for 30 minutes to identify memory leaks or performance degradation over time.
```bash
locust -f tests/performance/locustfile.py --host=$API_BASE_URL -u 50 -r 1 -t 30m --headless --run-time 30m
```

## Artifacts

Locust generates several artifacts during test execution:

1. **Real-time Web UI**: Accessible at `http://localhost:8089` during test execution
2. **HTML Reports**: Automatically generated at the end of each test run
3. **CSV Data**: Statistics saved in CSV format with `--csv` option
4. **Request Distribution Charts**: Available in the web UI and HTML reports

To capture HTML reports:
```bash
locust -f tests/performance/locustfile.py --host=$API_BASE_URL -u 50 -r 1 -t 5m --headless --html=report.html
```

To capture CSV data:
```bash
locust -f tests/performance/locustfile.py --host=$API_BASE_URL -u 50 -r 1 -t 5m --headless --csv=results
```

## Scenarios

### 1. Ramp Load Test - Orders API
- **Description**: Simulates gradual increase in users to the Orders API to evaluate system behavior under growing load.
- **Load Shape**: Ramp from 10 to 100 users over 300 seconds
- **Target URL**: `/api/orders`
- **Priority**: HIGH
- **Metrics**: 50th, 95th, and 99th percentile latencies, throughput, error rate
- **Assertions**: p95 latency < 2000ms, error rate <= 1%

### 2. Wave Load Test - Orders API
- **Description**: Simulates fluctuating user traffic on the Orders API to test stability during varying load conditions.
- **Load Shape**: Wave pattern between 20-100 users over 600 seconds
- **Target URL**: `/api/orders`
- **Priority**: HIGH
- **Metrics**: 50th, 95th, and 99th percentile latencies, throughput, error rate
- **Assertions**: p95 latency < 2000ms, error rate <= 1%

### 3. Endurance Test - Orders API
- **Description**: Runs sustained load for 30 minutes to identify memory leaks or performance degradation over time.
- **Load Shape**: Constant 50 users for 1800 seconds (30 minutes)
- **Target URL**: `/api/orders`
- **Priority**: HIGH
- **Metrics**: 50th, 95th, and 99th percentile latencies, throughput, error rate
- **Assertions**: p95 latency < 2000ms, error rate <= 1%