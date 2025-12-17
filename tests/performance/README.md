# Performance Tests

## Tool Selection

**Selected Tool**: JMeter
**Rationale**: JMeter is a widely-used open-source performance testing tool that supports various protocols and provides extensive reporting capabilities. It is well-suited for creating complex load scenarios and analyzing system behavior under different load conditions.

## Setup Instructions

1. Download and install [Apache JMeter](https://jmeter.apache.org/download_jmeter.cgi)
2. Ensure Java 8 or higher is installed
3. Set the `API_BASE_URL` environment variable to your target API base URL
4. Verify JMeter installation by running: `jmeter --version`

## Run Commands

### Headless Execution
```bash
jmeter -n -t tests/performance/plan.jmx -l tests/performance/results.jtl
```

### Local Development
1. Open JMeter GUI: `jmeter`
2. Load the test plan (.jmx file)
3. Modify as needed
4. Run the test

## Scenarios

### 1. Ramp Load Test - Orders API (Priority: HIGH)
- **Description**: Simulates gradual increase in users to the Orders API to evaluate system behavior under growing load.
- **Target URL**: `/api/orders`
- **Load Shape**: Ramp from 10 to 100 users over 300 seconds
- **Metrics**: 50th, 95th, and 99th percentile latency, throughput, error rate
- **Assertions**: p95 latency < 2000ms, error rate <= 1%

### 2. Wave Load Test - Orders API (Priority: HIGH)
- **Description**: Simulates fluctuating user traffic on the Orders API to test stability during varying load conditions.
- **Target URL**: `/api/orders`
- **Load Shape**: Wave between 20 and 100 users over 600 seconds
- **Metrics**: 50th, 95th, and 99th percentile latency, throughput, error rate
- **Assertions**: p95 latency < 2000ms, error rate <= 1%

### 3. Endurance Test - Orders API (Priority: HIGH)
- **Description**: Runs sustained load for 30 minutes to identify memory leaks or performance degradation over time.
- **Target URL**: `/api/orders`
- **Load Shape**: Constant 50 users for 1800 seconds
- **Metrics**: 50th, 95th, and 99th percentile latency, throughput, error rate
- **Assertions**: p95 latency < 2000ms, error rate <= 1%

## Environment Variables

- `API_BASE_URL`: Base URL for the API under test. All test plans will use this environment variable to construct full URLs for requests.

## Artifacts

JMeter generates several artifacts during test execution:

1. **Results File** (JTL): Raw test results in CSV format
2. **HTML Dashboard**: Comprehensive performance report (generated with `jmeter -g results.jtl -o dashboard/`)
3. **Log Files**: JMeter execution logs

To generate an HTML dashboard after test execution:
```bash
jmeter -g tests/performance/results.jtl -o tests/performance/dashboard/
```

Note: The dashboard requires a results file generated during a previous test run.