# Performance Tests
Tool: JMeter (detected via ingredients)

## Setup

1. Install JMeter (version 5.6.3 or later)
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

## Artifacts

### Threshold Reports
JMeter generates threshold reports in `tests/performance/results.jtl`.

### HTML Dashboard
To generate an HTML dashboard:
```bash
jmeter -g tests/performance/results.jtl -o tests/performance/dashboard
```

Scenarios:
- wishlist_save_from_cart_load (HIGH)
- wishlist_view_and_remove_load (MEDIUM)
- wishlist_move_to_cart_load (HIGH)
- wishlist_bulk_save_and_manage_load (HIGH)
- wishlist_save_from_full_cart_load (MEDIUM)
- wishlist_purchase_direct_load (HIGH)
- wishlist_remove_without_cart_load (MEDIUM)
