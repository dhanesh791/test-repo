# Performance Tests
Tool: k6 (detected via ingredients)

## Setup

1. Install k6: https://k6.io/docs/getting-started/installation/
2. Set environment variable:
   ```bash
   export API_BASE_URL=https://api.example.com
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

## Scenarios

- wishlist_save_from_cart_load (HIGH): Saving an item from the shopping cart to the wishlist under sustained load.
- wishlist_view_and_remove_load (MEDIUM): Viewing and removing wishlist items under concurrent usage.
- wishlist_move_to_cart_load (HIGH): Moving an item from the wishlist back to the cart under surges.
- wishlist_bulk_save_and_manage_load (HIGH): Saving multiple items to the wishlist and managing them in waves.
- wishlist_save_from_full_cart_load (MEDIUM): Saving items from a full cart to the wishlist during spikes.
- wishlist_purchase_direct_load (HIGH): Purchasing items directly from the wishlist.
- wishlist_remove_without_cart_load (MEDIUM): Removing an item from the wishlist under constant load.

## Artifacts

- HTML Dashboard (when running without K6_WEB_DASHBOARD=false)
- Threshold reports (included in k6 output)
