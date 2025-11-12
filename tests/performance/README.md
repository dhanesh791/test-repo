# Performance Tests
Tool: Locust (detected via requirements.txt)

## Setup

1. Install dependencies: `pip install -r requirements.txt`
2. Set the base URL: `export API_BASE_URL=https://api.example.com`

## Running Tests

### Local Development
Run the Locust UI for interactive testing:
```bash
locust -f tests/performance/locustfile.py
```

### Headless Run
Execute tests without UI:
```bash
locust -f tests/performance/locustfile.py -u 200 -r 5 -t 5m --headless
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

Locust generates HTML reports in the `reports/` directory when run in headless mode.

## Thresholds

Each scenario includes assertions for latency and error rate thresholds. These are defined in the scenario configuration and enforced during execution.