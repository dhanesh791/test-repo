# Performance Tests
Tool: Locust (detected via requirements.txt)

## Setup

1. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

2. Set the base URL:
   ```bash
   export API_BASE_URL=https://api.example.com
   ```

## Running Tests

### Local Development
Run the Locust UI for interactive test execution:
```bash
locust -f tests/performance/locustfile.py
```

### Headless Execution
Run tests in headless mode for CI/CD integration:
```bash
locust -f tests/performance/locustfile.py -u <users> -r <spawn_rate> -t <duration> --headless
```

## Scenarios

- wishlist_save_from_cart_load (HIGH): Saving an item from the shopping cart to the wishlist under sustained load.
- wishlist_view_and_remove_load (MEDIUM): Viewing and removing wishlist items under concurrent usage.
- wishlist_move_to_cart_load (HIGH): Moving an item from the wishlist back to the cart under surges.
- wishlist_bulk_save_and_manage_load (HIGH): Saving multiple items to the wishlist and managing them in waves.
- wishlist_save_from_full_cart_load (MEDIUM): Saving items from a full cart to the wishlist during spikes.
- wishlist_purchase_direct_load (HIGH): Purchasing items directly from the wishlist.
- wishlist_remove_without_cart_load (MEDIUM): Removing an item from the wishlist under constant load.

## Artifacts

Locust generates HTML reports and metrics during execution. For headless runs, you can capture:
- Threshold reports (via --show-process-stats)
- HTML dashboards (via --html)

Example headless run with reporting:
```bash
locust -f tests/performance/locustfile.py -u 200 -r 5 -t 5m --headless --html=report.html
```