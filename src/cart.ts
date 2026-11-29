import type { Product } from "./products";

export type CartLine = {
  id: string;
  name: string;
  price: number;
  quantity: number;
};

export function addToCart(
  lines: readonly CartLine[],
  product: Product,
): CartLine[] {
  const existing = lines.find((line) => line.id === product.id);

  if (!existing) {
    return [
      ...lines,
      {
        id: product.id,
        name: product.name,
        price: product.price,
        quantity: 1,
      },
    ];
  }

  return lines.map((line) =>
    line.id === product.id ? { ...line, quantity: line.quantity + 1 } : line,
  );
}

export function countCartItems(lines: readonly CartLine[]): number {
  return lines.reduce((sum, line) => sum + line.quantity, 0);
}
