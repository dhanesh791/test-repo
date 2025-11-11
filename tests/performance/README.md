# Performance Tests

This directory contains performance tests using [k6](https://k6.io/).

## Setup

1. Install k6:
   ```bash
   # macOS
   brew install k6
   
   # Ubuntu/Debian
   sudo apt-key adv --keyserver hkp://keyserver.ubuntu.com:80 --recv-keys 379CE192D401AB61
   echo "deb https://dl.bintray.com/loadimpact/deb stable main" | sudo tee /etc/apt/sources.list.d/loadimpact.list
   sudo apt-get update
   sudo apt-get install k6
   
   # Windows (using Chocolatey)
   choco install k6
   ```

2. Set the base URL:
   ```bash
   export API_BASE_URL=https://your-api-base-url.com
   ```

## Running Tests

### Headless Run
```bash
K6_WEB_DASHBOARD=false k6 run tests/performance/main.k6.js
```

### Local Development (with Dashboard)
```bash
k6 run tests/performance/main.k6.js
```

## Artifacts

- **Threshold Reports**: Generated automatically by k6 when using `--thresholds`.
- **HTML Dashboard**: Available when running without `K6_WEB_DASHBOARD=false`.

## Scenarios

1. **wishlist_save_from_cart_load** (HIGH priority)
   - Description: Saving an item from cart to wishlist under sustained load.
   - Target URL: `/api/wishlist/save`
   - Load Shape: Ramp from 5 to 200 VUs over 300 seconds
   - Assertions:
     - p95 latency < 500ms
     - Error rate < 2%

2. **wishlist_view_and_remove_load** (MEDIUM priority)
   - Description: Viewing/removing wishlist items while concurrent users spike.
   - Target URL: `/api/wishlist/view`
   - Load Shape: Step load with stages
     - 10 VUs for 60s
     - 50 VUs for 120s
     - 100 VUs for 180s
   - Assertions:
     - p99 latency < 400ms
     - Error rate < 1%

3. **wishlist_move_to_cart_load** (HIGH priority)
   - Description: Moving wishlist items back to cart during surges.
   - Target URL: `/api/wishlist/move-to-cart`
   - Load Shape: Ramp from 10 to 300 VUs over 600 seconds
   - Assertions:
     - p95 latency < 400ms
     - Error rate < 1.5%

## Test Data

Test data should be provided via environment variables or a data file. The following placeholders are used in the test scripts:

- `username`
- `item_name`

Example:
```bash
export TEST_USERNAME=testuser
export TEST_ITEM_NAME=testitem
```

## CI/CD Integration

Performance tests can be integrated into CI/CD pipelines by running:
```bash
K6_WEB_DASHBOARD=false k6 run tests/performance/main.k6.js
```

Ensure that the `API_BASE_URL` environment variable is set in your CI environment.