// Entry point for the orders service.
export { formatCurrency } from "./utils/format.js";
import { createOrder, cancelOrder } from "./orders.js";
import { priceOrder } from "./pricing.js";
import { checkStock } from "./inventory.js";

export const VERSION = "1.4.0";

export { createOrder, cancelOrder, priceOrder, checkStock };

export function describe(): string {
  return `orders-service ${VERSION}`;
}

export { slugify } from "./utils/slug.js";
