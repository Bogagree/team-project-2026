import type { CartLine } from "./cart";

const CART_STORAGE_KEY = "team-project-2026.cart";

export function readStoredCart(): CartLine[] {
  const raw = localStorage.getItem(CART_STORAGE_KEY) ?? "[]";

  return JSON.parse(raw) as CartLine[];
}

export function writeStoredCart(lines: CartLine[]): void {
  localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(lines));
}
