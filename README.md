# orders-service

A small order processing service, used as a disposable fixture for exercising
the Copilot cloud agent's branch merging and conflict resolution.

## Layout

- `src/index.ts` — entry point and public surface
- `src/orders.ts` — order lifecycle
- `src/pricing.ts` — pricing and discounts
- `src/inventory.ts` — stock levels
- `src/utils/` — shared helpers
