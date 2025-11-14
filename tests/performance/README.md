# Performance Tests
Tool: JMeter (detected via ingredients)

## Setup

1. Install JMeter (5.6.2 or later)
2. Set the base URL environment variable:
   ```bash
   export API_BASE_URL=https://your-api-base-url.com
   ```

## Running Tests

### Headless Run
```bash
jmeter -n -t tests/performance/plan.jmx -l tests/performance/results.jtl
```

### Local Development
1. Open JMeter GUI
2. Load `tests/performance/plan.jmx`
3. Run the test plan

## Scenarios

- wishlist_save_from_cart_load (HIGH priority)
- wishlist_view_and_remove_load (MEDIUM priority)
- wishlist_move_to_cart_load (HIGH priority)
- wishlist_bulk_save_and_manage_load (HIGH priority)
- wishlist_save_from_full_cart_load (MEDIUM priority)
- wishlist_purchase_direct_load (HIGH priority)
- wishlist_remove_without_cart_load (MEDIUM priority)

## Artifacts

- Results are saved to `tests/performance/results.jtl`
- HTML reports can be generated using JMeter's built-in reporting feature:
  ```bash
  jmeter -g tests/performance/results.jtl -o tests/performance/report
  ```
