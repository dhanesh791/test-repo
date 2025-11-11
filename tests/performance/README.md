# Performance Tests
Tool: Locust (detected via requirements.txt)
Run: locust -f tests/performance/locustfile.py -u 200 -r 5 -t 5m --headless
Env: export API_BASE_URL=https://api.example.com
Scenarios: wishlist_save_from_cart_load, wishlist_view_and_remove_load, wishlist_move_to_cart_load, wishlist_bulk_save_and_manage_load, wishlist_save_from_full_cart_load, wishlist_purchase_direct_load, wishlist_remove_without_cart_load

## Tool
Locust is the selected tool for performance testing.

## Run Commands
- **Headless mode**: `locust -f tests/performance/locustfile.py -u <users> -r <spawn_rate> -t <duration> --headless`
- **Local development**: `locust -f tests/performance/locustfile.py`

## Environment Setup
Set the `API_BASE_URL` environment variable to point to your target API:
```bash
export API_BASE_URL=https://api.example.com
```

## Scenarios
1. **wishlist_save_from_cart_load** (HIGH): Saving an item from the shopping cart to the wishlist under sustained load.
2. **wishlist_view_and_remove_load** (MEDIUM): Viewing and removing wishlist items under concurrent usage.
3. **wishlist_move_to_cart_load** (HIGH): Moving an item from the wishlist back to the cart under surges.
4. **wishlist_bulk_save_and_manage_load** (HIGH): Saving multiple items to the wishlist and managing them in waves.
5. **wishlist_save_from_full_cart_load** (MEDIUM): Saving items from a full cart to the wishlist during spikes.
6. **wishlist_purchase_direct_load** (HIGH): Purchasing items directly from the wishlist.
7. **wishlist_remove_without_cart_load** (MEDIUM): Removing an item from the wishlist under constant load.

## Artifacts
- **HTML Dashboard**: Accessible at `http://localhost:8089` in local mode.
- **Threshold Reports**: Generated automatically in headless mode.
