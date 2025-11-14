# Performance Tests
Tool: k6 (detected via ingredients)

## Setup

1. Install k6: https://k6.io/docs/get-started/installation/
2. Set the base URL environment variable:
   ```bash
   export API_BASE_URL=https://your-api-base-url.com
   ```

## Running Tests

### Headless Run (CI/CD)
```bash
K6_WEB_DASHBOARD=false k6 run tests/performance/main.k6.js
```

### Local Development with Dashboard
```bash
k6 run tests/performance/main.k6.js
```

## Scenarios

1. **wishlist_save_from_cart_load** - Steady ramp from 5 to 200 users within 5 minutes
   - Target: Save items from cart to wishlist
   - Latency: p95 < 500ms
   - Error Rate: < 2%

2. **wishlist_view_and_remove_load** - Staged bursts (10 -> 50 -> 100 users)
   - Target: View and remove wishlist items
   - Latency: p99 < 400ms
   - Error Rate: < 1%

3. **cart_move_stress_load** - Spike from 10 to 300 users
   - Target: Move items back to cart
   - Latency: p95 < 400ms
   - Error Rate: < 1.5%

## Artifacts

- Threshold reports are generated automatically by k6
- HTML dashboard is available when running without `K6_WEB_DASHBOARD=false`
