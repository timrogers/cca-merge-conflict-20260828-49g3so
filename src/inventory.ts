const stock = new Map<string, number>();

export function checkStock(sku: string): number {
  return stock.get(sku) ?? 0;
}

export function restock(sku: string, quantity: number): void {
  stock.set(sku, checkStock(sku) + quantity);
}
