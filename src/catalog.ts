import type { Product } from "./products";

export type SortOrder = "original" | "price-asc" | "price-desc";

export type CatalogQuery = {
  search: string;
  category: string | null;
  priceFrom: number | null;
  priceTo: number | null;
  sort: SortOrder;
};

export function filterProducts(
  products: readonly Product[],
  query: CatalogQuery,
): Product[] {
  const normalizedSearch = query.search.trim().toLowerCase();

  const filtered = products.filter((product) => {
    if (
      normalizedSearch &&
      !product.name.toLowerCase().includes(normalizedSearch)
    ) {
      return false;
    }

    if (query.category !== null && product.category !== query.category) {
      return false;
    }

    if (query.priceFrom !== null && product.price < query.priceFrom) {
      return false;
    }

    if (query.priceTo !== null && product.price > query.priceTo) {
      return false;
    }

    return true;
  });

  if (query.sort === "price-asc") {
    return [...filtered].sort((a, b) => a.price - b.price);
  }

  if (query.sort === "price-desc") {
    return [...filtered].sort((a, b) => b.price - a.price);
  }

  return filtered;
}
