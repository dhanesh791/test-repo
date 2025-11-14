# Performance Tests

Tool: JMeter (detected via ingredients)

## Setup

1. Install JMeter (version 5.6.2 or later)
2. Set the base URL environment variable:
   ```bash
   export API_BASE_URL=https://api.example.com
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

- Test results: `tests/performance/results.jtl`
- HTML report: Run `jmeter -g tests/performance/results.jtl -o tests/performance/report` after test completion

## Thresholds

Each scenario includes assertions for latency and error rate thresholds. These are configured in the JMX files and can be adjusted as needed.

## Test Data

Test data is defined in `tests/performance/test_data.csv` and referenced by the JMX files using CSV Data Set Config elements.
