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

export function increaseQuantity(
  lines: readonly CartLine[],
  id: string,
): CartLine[] {
  return lines.map((line) =>
    line.id === id ? { ...line, quantity: line.quantity + 1 } : line,
  );
}

export function decreaseQuantity(
  lines: readonly CartLine[],
  id: string,
): CartLine[] {
  const current = lines.find((line) => line.id === id);

  if (current === undefined || current.quantity <= 1) {
    return lines.map((line) => line);
  }

  return lines.map((line) =>
    line.id === id ? { ...line, quantity: line.quantity - 1 } : line,
  );
}

export function removeFromCart(
  lines: readonly CartLine[],
  id: string,
): CartLine[] {
  return lines.filter((line) => line.id !== id);
}

export type PromoStatus = "none" | "applied" | "invalid";

export type CartTotals = {
  subtotal: number;
  discount: number;
  total: number;
  promo: PromoStatus;
};

export function calculateCart(
  lines: readonly CartLine[],
  promoCode: string,
): CartTotals {
  const subtotal = lines.reduce((sum, line) => {
    if (line.quantity <= 0) {
      return sum;
    }

    return sum + line.price * line.quantity;
  }, 0);

  const code = promoCode.trim();

  if (code === "SALE10") {
    const discount = Math.min(subtotal, Math.round((subtotal * 10) / 100));

    return {
      subtotal,
      discount,
      total: subtotal - discount,
      promo: "applied",
    };
  }

  if (code !== "") {
    return {
      subtotal,
      discount: 0,
      total: subtotal,
      promo: "invalid",
    };
  }

  return {
    subtotal,
    discount: 0,
    total: subtotal,
    promo: "none",
  };
}
