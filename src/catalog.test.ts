import { filterProducts, type CatalogQuery } from "./catalog.js";
import type { Product } from "./products.js";

const SAMPLE_PRODUCTS: readonly Product[] = [
  {
    id: "1",
    name: "Чистый код",
    category: "Книги",
    price: 1450,
    description: "Описание 1",
  },
  {
    id: "2",
    name: "Блокнот в точку",
    category: "Канцелярия",
    price: 420,
    description: "Описание 2",
  },
  {
    id: "3",
    name: "Рефакторинг кода",
    category: "Книги",
    price: 1890,
    description: "Описание 3",
  },
  {
    id: "4",
    name: "Ручка гелевая",
    category: "Канцелярия",
    price: 420,
    description: "Описание 4",
  },
];

const DEFAULT_QUERY: CatalogQuery = {
  search: "",
  category: null,
  priceFrom: null,
  priceTo: null,
  sort: "original",
};

describe("filterProducts", () => {
  it("returns all products in original order when query is default", () => {
    const result = filterProducts(SAMPLE_PRODUCTS, DEFAULT_QUERY);

    expect(result).toEqual(SAMPLE_PRODUCTS);
    expect(result).not.toBe(SAMPLE_PRODUCTS);
  });

  it("filters by substring in name case-insensitively", () => {
    const result = filterProducts(SAMPLE_PRODUCTS, {
      ...DEFAULT_QUERY,
      search: "  КОД  ",
    });

    expect(result.map((p) => p.id)).toEqual(["1", "3"]);
  });

  it("filters by selected category", () => {
    const result = filterProducts(SAMPLE_PRODUCTS, {
      ...DEFAULT_QUERY,
      category: "Канцелярия",
    });

    expect(result.map((p) => p.id)).toEqual(["2", "4"]);
  });

  it("applies inclusive price boundaries", () => {
    const result = filterProducts(SAMPLE_PRODUCTS, {
      ...DEFAULT_QUERY,
      priceFrom: 420,
      priceTo: 1450,
    });

    expect(result.map((p) => p.id)).toEqual(["1", "2", "4"]);
  });

  it("returns empty array when priceFrom is greater than priceTo", () => {
    const result = filterProducts(SAMPLE_PRODUCTS, {
      ...DEFAULT_QUERY,
      priceFrom: 1500,
      priceTo: 500,
    });

    expect(result).toEqual([]);
  });

  it("sorts by price ascending and preserves original order for equal prices", () => {
    const result = filterProducts(SAMPLE_PRODUCTS, {
      ...DEFAULT_QUERY,
      sort: "price-asc",
    });

    expect(result.map((p) => p.id)).toEqual(["2", "4", "1", "3"]);
  });

  it("sorts by price descending and combines with filters", () => {
    const result = filterProducts(SAMPLE_PRODUCTS, {
      ...DEFAULT_QUERY,
      category: "Книги",
      sort: "price-desc",
    });

    expect(result.map((p) => p.id)).toEqual(["3", "1"]);
  });
});
