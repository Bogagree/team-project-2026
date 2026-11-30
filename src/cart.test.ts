import { calculateCart, type CartLine } from "./cart.js";

function line(id: string, price: number, quantity: number): CartLine {
  return {
    id,
    name: id,
    price,
    quantity,
  };
}

describe("calculateCart", () => {
  it("returns zeros when the cart has no lines", () => {
    expect(calculateCart([], "")).toEqual({
      subtotal: 0,
      discount: 0,
      total: 0,
      promo: "none",
    });
  });

  it("sums one line without a promo code", () => {
    expect(calculateCart([line("a", 100, 1)], "")).toEqual({
      subtotal: 100,
      discount: 0,
      total: 100,
      promo: "none",
    });
  });

  it("sums several lines", () => {
    expect(calculateCart([line("a", 100, 2), line("b", 50, 1)], "")).toEqual({
      subtotal: 250,
      discount: 0,
      total: 250,
      promo: "none",
    });
  });

  it("keeps the same total when line order changes", () => {
    const forward = calculateCart([line("a", 100, 2), line("b", 50, 1)], "");
    const reversed = calculateCart([line("b", 50, 1), line("a", 100, 2)], "");

    expect(reversed).toEqual(forward);
    expect(reversed).toEqual({
      subtotal: 250,
      discount: 0,
      total: 250,
      promo: "none",
    });
  });

  it("applies SALE10 as a 10 percent discount", () => {
    expect(calculateCart([line("a", 100, 1)], "SALE10")).toEqual({
      subtotal: 100,
      discount: 10,
      total: 90,
      promo: "applied",
    });
  });

  it("rounds a half discount up", () => {
    expect(calculateCart([line("a", 105, 1)], "SALE10")).toEqual({
      subtotal: 105,
      discount: 11,
      total: 94,
      promo: "applied",
    });
  });

  it("returns the same discount on a second call", () => {
    const lines = [line("a", 100, 1)];
    const first = calculateCart(lines, "SALE10");
    const second = calculateCart(lines, "SALE10");

    expect(second).toEqual(first);
    expect(second).toEqual({
      subtotal: 100,
      discount: 10,
      total: 90,
      promo: "applied",
    });
  });

  it("trims spaces around SALE10", () => {
    expect(calculateCart([line("a", 100, 1)], "  SALE10  ")).toEqual({
      subtotal: 100,
      discount: 10,
      total: 90,
      promo: "applied",
    });
  });

  it("rejects a lowercase promo code", () => {
    expect(calculateCart([line("a", 100, 1)], "sale10")).toEqual({
      subtotal: 100,
      discount: 0,
      total: 100,
      promo: "invalid",
    });
  });

  it("rejects an unknown promo code", () => {
    expect(calculateCart([line("a", 100, 1)], "OTHER")).toEqual({
      subtotal: 100,
      discount: 0,
      total: 100,
      promo: "invalid",
    });
  });
});
