# Performance Tests

Tool: JMeter (detected via ingredients)

## Running Tests

### Headless Mode
```bash
jmeter -n -t tests/performance/plan.jmx -l tests/performance/results.jtl
```

### Local Development
1. Open JMeter GUI
2. Load `tests/performance/plan.jmx`
3. Run the test plan

## Environment Variables

- `API_BASE_URL`: The base URL of the API under test (e.g., `https://api.example.com`)

## Scenarios

1. **wishlist_save_from_cart_load** (HIGH)
   - Saving an item from the shopping cart to the wishlist under sustained load.
   - File: `wishlist_save_from_cart_load.jmx`

2. **wishlist_view_and_remove_load** (MEDIUM)
   - Viewing and removing wishlist items under concurrent usage.
   - File: `wishlist_view_and_remove_load.jmx`

3. **wishlist_move_to_cart_load** (HIGH)
   - Moving an item from the wishlist back to the cart under surges.
   - File: `wishlist_move_to_cart_load.jmx`

4. **wishlist_bulk_save_and_manage_load** (HIGH)
   - Saving multiple items to the wishlist and managing them in waves.
   - File: `wishlist_bulk_save_and_manage_load.jmx`

5. **wishlist_save_from_full_cart_load** (MEDIUM)
   - Saving items from a full cart to the wishlist during spikes.
   - File: `wishlist_save_from_full_cart_load.jmx`

6. **wishlist_purchase_direct_load** (HIGH)
   - Purchasing items directly from the wishlist.
   - File: `wishlist_purchase_direct_load.jmx`

7. **wishlist_remove_without_cart_load** (MEDIUM)
   - Removing an item from the wishlist under constant load.
   - File: `wishlist_remove_without_cart_load.jmx`

## Artifacts and Reporting

- **Threshold Reports**: Generated automatically during test execution
- **HTML Dashboards**: Available via JMeter's built-in dashboard generator

To generate a dashboard:
```bash
jmeter -g tests/performance/results.jtl -o tests/performance/dashboard
```
