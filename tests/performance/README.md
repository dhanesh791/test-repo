# Performance Testing with Locust

This directory contains performance tests implemented using the [Locust](https://locust.io/) framework.

## Setup Instructions

1. Install Locust:
   ```bash
   pip install locust
   ```

2. Set the base API URL:
   ```bash
   export API_BASE_URL=https://your-api-base-url.com
   ```

3. Run the tests:
   ```bash
   locust -f tests/performance/locustfile.py
   ```

## Running Tests

### Local Development

To run Locust in the browser UI:
```bash
locust -f tests/performance/locustfile.py
```

### Headless Mode

To run tests in headless mode with specific user count and spawn rate:
```bash
locust -f tests/performance/locustfile.py -u 100 -r 10 -t 60s
```

## Capturing Artifacts

Locust generates an HTML dashboard during test execution. To capture threshold reports:

1. Run with the `--headless` flag and specify a time limit:
   ```bash
   locust -f tests/performance/locustfile.py --headless -u 100 -r 10 -t 60s
   ```

2. The results will be saved in the `reports/` directory.

3. For detailed metrics, use the Locust web UI to view real-time statistics and export data as needed.