import "./style.css";

import {
  addToCart,
  calculateCart,
  countCartItems,
  decreaseQuantity,
  increaseQuantity,
  removeFromCart,
  type CartLine,
} from "./cart";
import { readStoredCart, writeStoredCart } from "./cart-storage";
import { filterProducts, type CatalogQuery, type SortOrder } from "./catalog";
import { PRODUCTS, type Product } from "./products";
import type { Section, SectionId, TeamMember } from "./types";

const TEAM: TeamMember[] = [
  {
    name: "Дмитрий",
    github: "Bogagree",
    contribution:
      "«О нас», удаление и количество в корзине, сумма, промокод, тесты",
  },
  {
    name: "Rostislav",
    github: "RostN",
    contribution: "список товаров, поиск и фильтры, добавление в корзину",
  },
];

const SECTIONS: Section[] = [
  { id: "about", title: "О нас" },
  { id: "catalog", title: "Каталог" },
  { id: "cart", title: "Корзина" },
];

const SORT_OPTIONS: readonly { value: SortOrder; label: string }[] = [
  { value: "original", label: "Исходный порядок" },
  { value: "price-asc", label: "Цена по возрастанию" },
  { value: "price-desc", label: "Цена по убыванию" },
];

function createElement<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  className?: string,
  text?: string,
): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);

  if (className) {
    node.className = className;
  }

  if (text !== undefined) {
    node.textContent = text;
  }

  return node;
}

function formatPrice(price: number): string {
  return `${price.toLocaleString("ru-RU")} ₽`;
}

function parsePriceBoundary(raw: string): number | null {
  const trimmed = raw.trim();

  if (trimmed === "") {
    return null;
  }

  const parsed = Number(trimmed);

  return Number.isFinite(parsed) ? parsed : null;
}

function createMemberItem(member: TeamMember): HTMLElement {
  const item = createElement("li", "team__item");
  const link = createElement("a", "team__link", member.github);
  link.href = `https://github.com/${member.github}`;
  item.append(`${member.name}, GitHub `, link, ` — ${member.contribution}`);

  return item;
}

function createAboutSection(): HTMLElement {
  const section = createElement("section", "section");
  section.id = "about";
  const list = createElement("ul", "team");

  for (const member of TEAM) {
    list.append(createMemberItem(member));
  }

  section.append(
    createElement("h1", "section__title", "О нас"),
    createElement(
      "p",
      "section__text",
      "Небольшой онлайн-магазин: каталог, корзина и сумма заказа.",
    ),
    list,
  );

  return section;
}

function createProductCard(
  product: Product,
  onAddToCart: (product: Product) => void,
): HTMLElement {
  const card = createElement("article", "product-card");
  const button = createElement("button", "product-card__button", "В корзину");
  button.type = "button";

  let feedbackTimer: number | undefined;

  button.addEventListener("click", () => {
    onAddToCart(product);
    button.textContent = "Добавлено ✓";
    button.classList.add("product-card__button--added");

    if (feedbackTimer !== undefined) {
      window.clearTimeout(feedbackTimer);
    }

    feedbackTimer = window.setTimeout(() => {
      button.textContent = "В корзину";
      button.classList.remove("product-card__button--added");
    }, 900);
  });

  card.append(
    createElement("h2", "product-card__title", product.name),
    createElement("p", "product-card__category", product.category),
    createElement("p", "product-card__description", product.description),
    createElement("p", "product-card__price", formatPrice(product.price)),
    button,
  );

  return card;
}

function createField(
  labelText: string,
  control: HTMLElement,
): HTMLLabelElement {
  const label = createElement("label", "catalog-filters__field");
  label.append(
    createElement("span", "catalog-filters__label", labelText),
    control,
  );

  return label;
}

function createCatalogSection(
  onAddToCart: (product: Product) => void,
): HTMLElement {
  const section = createElement("section", "section");
  section.id = "catalog";

  const form = createElement("form", "catalog-filters");
  form.addEventListener("submit", (event) => {
    event.preventDefault();
  });

  const searchInput = createElement("input", "catalog-filters__input");
  searchInput.type = "search";

  const categorySelect = createElement("select", "catalog-filters__select");
  const allOption = createElement("option", undefined, "Все категории");
  allOption.value = "";
  categorySelect.append(allOption);

  const categories = [...new Set(PRODUCTS.map((product) => product.category))];

  for (const category of categories) {
    const option = createElement("option", undefined, category);
    option.value = category;
    categorySelect.append(option);
  }

  const priceFromInput = createElement("input", "catalog-filters__input");
  priceFromInput.type = "text";
  priceFromInput.inputMode = "numeric";
  priceFromInput.placeholder = "0";

  const priceToInput = createElement("input", "catalog-filters__input");
  priceToInput.type = "text";
  priceToInput.inputMode = "numeric";
  priceToInput.placeholder = "2000";

  const priceGroup = createElement("fieldset", "catalog-filters__price-group");
  const priceLegend = createElement(
    "legend",
    "catalog-filters__label",
    "Цена, ₽",
  );
  const priceRow = createElement("div", "catalog-filters__price-row");
  priceRow.append(
    createField("От", priceFromInput),
    createField("До", priceToInput),
  );
  priceGroup.append(priceLegend, priceRow);

  const sortSelect = createElement("select", "catalog-filters__select");

  for (const optionData of SORT_OPTIONS) {
    const option = createElement("option", undefined, optionData.label);
    option.value = optionData.value;
    sortSelect.append(option);
  }

  const resetButton = createElement(
    "button",
    "catalog-filters__reset",
    "Сбросить",
  );
  resetButton.type = "button";

  form.append(
    createField("Поиск", searchInput),
    createField("Категория", categorySelect),
    createField("Сортировка", sortSelect),
    priceGroup,
    resetButton,
  );

  const list = createElement("div", "catalog__list");

  function renderProducts(): void {
    const query: CatalogQuery = {
      search: searchInput.value,
      category: categorySelect.value === "" ? null : categorySelect.value,
      priceFrom: parsePriceBoundary(priceFromInput.value),
      priceTo: parsePriceBoundary(priceToInput.value),
      sort: sortSelect.value as SortOrder,
    };

    const items = filterProducts(PRODUCTS, query);

    if (items.length === 0) {
      list.replaceChildren(
        createElement("p", "catalog__empty", "Ничего не найдено"),
      );

      return;
    }

    list.replaceChildren(
      ...items.map((product) => createProductCard(product, onAddToCart)),
    );
  }

  searchInput.addEventListener("input", renderProducts);
  categorySelect.addEventListener("change", renderProducts);
  priceFromInput.addEventListener("input", renderProducts);
  priceToInput.addEventListener("input", renderProducts);
  sortSelect.addEventListener("change", renderProducts);

  resetButton.addEventListener("click", () => {
    searchInput.value = "";
    categorySelect.value = "";
    priceFromInput.value = "";
    priceToInput.value = "";
    sortSelect.value = "original";
    renderProducts();
  });

  renderProducts();

  section.append(createElement("h1", "section__title", "Каталог"), form, list);

  return section;
}

function createIcon(kind: "minus" | "plus" | "remove"): SVGSVGElement {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("aria-hidden", "true");
  svg.classList.add("cart-item__icon");

  const shape = document.createElementNS("http://www.w3.org/2000/svg", "path");
  const paths = {
    minus: "M6 12h12",
    plus: "M12 6v12M6 12h12",
    remove: "M4 7h16M9 7V5h6v2M7 7l1 13h8l1-13",
  };
  shape.setAttribute("d", paths[kind]);
  shape.setAttribute("fill", "none");
  shape.setAttribute("stroke", "currentColor");
  shape.setAttribute("stroke-width", "2");
  shape.setAttribute("stroke-linecap", "round");
  shape.setAttribute("stroke-linejoin", "round");
  svg.append(shape);

  return svg;
}

function createCartLineItem(
  line: CartLine,
  onIncrease: (id: string) => void,
  onDecrease: (id: string) => void,
  onRemove: (id: string) => void,
): HTMLElement {
  const item = createElement("li", "cart-item");
  const decreaseButton = createElement(
    "button",
    "cart-item__button cart-item__button--qty",
  );
  decreaseButton.type = "button";
  decreaseButton.setAttribute("aria-label", "Уменьшить количество");
  decreaseButton.append(createIcon("minus"));
  decreaseButton.addEventListener("click", () => {
    onDecrease(line.id);
  });

  const increaseButton = createElement(
    "button",
    "cart-item__button cart-item__button--qty",
  );
  increaseButton.type = "button";
  increaseButton.setAttribute("aria-label", "Увеличить количество");
  increaseButton.append(createIcon("plus"));
  increaseButton.addEventListener("click", () => {
    onIncrease(line.id);
  });

  const removeButton = createElement(
    "button",
    "cart-item__button cart-item__button--remove",
  );
  removeButton.type = "button";
  removeButton.setAttribute("aria-label", "Удалить");
  removeButton.append(createIcon("remove"));
  removeButton.addEventListener("click", () => {
    onRemove(line.id);
  });

  const controls = createElement("div", "cart-item__controls");
  controls.append(
    decreaseButton,
    createElement("span", "cart-item__quantity", String(line.quantity)),
    increaseButton,
    removeButton,
  );

  const info = createElement("div", "cart-item__info");
  info.append(
    createElement("h2", "cart-item__title", line.name),
    createElement("p", "cart-item__price", formatPrice(line.price)),
  );

  const side = createElement("div", "cart-item__side");
  side.append(
    controls,
    createElement(
      "p",
      "cart-item__total",
      formatPrice(line.price * line.quantity),
    ),
  );

  item.append(info, side);

  return item;
}

function createCartSection(actions: {
  onIncrease: (id: string) => void;
  onDecrease: (id: string) => void;
  onRemove: (id: string) => void;
}): {
  element: HTMLElement;
  render: (lines: CartLine[]) => void;
} {
  const section = createElement("section", "section");
  section.id = "cart";
  const content = createElement("div", "cart__content");
  const promoForm = createElement("form", "cart-promo");
  const promoLabel = createElement("label", "cart-promo__field");
  const promoInput = createElement("input", "cart-promo__input");
  promoInput.type = "text";
  promoLabel.append(
    createElement("span", "cart-promo__label", "Промокод"),
    promoInput,
  );

  const applyButton = createElement(
    "button",
    "cart-promo__button",
    "Применить",
  );
  applyButton.type = "submit";
  promoForm.append(promoLabel, applyButton);

  const promoStatus = createElement("p", "cart-promo__status");
  promoStatus.hidden = true;

  const subtotalValue = createElement(
    "span",
    "cart-totals__value",
    formatPrice(0),
  );
  const discountValue = createElement(
    "span",
    "cart-totals__value",
    formatPrice(0),
  );
  const totalValue = createElement(
    "span",
    "cart-totals__value",
    formatPrice(0),
  );

  const subtotalRow = createElement("p", "cart-totals__row");
  subtotalRow.append(createElement("span", undefined, "Сумма"), subtotalValue);

  const discountRow = createElement("p", "cart-totals__row");
  discountRow.append(createElement("span", undefined, "Скидка"), discountValue);

  const totalRow = createElement(
    "p",
    "cart-totals__row cart-totals__row--total",
  );
  totalRow.append(createElement("span", undefined, "Итого"), totalValue);

  const totals = createElement("div", "cart-totals");
  totals.append(subtotalRow, discountRow, totalRow);

  let appliedCode = "";
  let currentLines: CartLine[] = [];

  function render(lines: CartLine[]): void {
    currentLines = lines;
    const cartTotals = calculateCart(lines, appliedCode);

    if (lines.length === 0) {
      content.replaceChildren(
        createElement("p", "cart__empty", "Корзина пуста"),
      );
    } else {
      const list = createElement("ul", "cart__list");

      for (const line of lines) {
        list.append(
          createCartLineItem(
            line,
            actions.onIncrease,
            actions.onDecrease,
            actions.onRemove,
          ),
        );
      }

      content.replaceChildren(list);
    }

    subtotalValue.textContent = formatPrice(cartTotals.subtotal);
    discountValue.textContent = formatPrice(cartTotals.discount);
    totalValue.textContent = formatPrice(cartTotals.total);

    if (cartTotals.promo === "applied") {
      promoStatus.hidden = false;
      promoStatus.textContent = "Скидка 10%";
    } else if (cartTotals.promo === "invalid") {
      promoStatus.hidden = false;
      promoStatus.textContent = "Промокод не найден";
    } else {
      promoStatus.hidden = true;
      promoStatus.textContent = "";
    }
  }

  promoForm.addEventListener("submit", (event) => {
    event.preventDefault();
    appliedCode = promoInput.value;
    render(currentLines);
  });

  render([]);
  section.append(
    createElement("h1", "section__title", "Корзина"),
    content,
    promoForm,
    promoStatus,
    totals,
  );

  return { element: section, render };
}

function mountApp(): void {
  const app = document.querySelector("#app");

  if (!app) {
    return;
  }

  let cartLines: CartLine[] = readStoredCart();

  function updateCart(nextLines: CartLine[]): void {
    cartLines = nextLines;
    writeStoredCart(cartLines);
    cartSection.render(cartLines);
    updateCartNavLabel();
  }

  const cartSection = createCartSection({
    onIncrease(id) {
      updateCart(increaseQuantity(cartLines, id));
    },
    onDecrease(id) {
      updateCart(decreaseQuantity(cartLines, id));
    },
    onRemove(id) {
      updateCart(removeFromCart(cartLines, id));
    },
  });
  const nav = createElement("nav", "menu");
  const buttons = new Map<SectionId, HTMLElement>();
  const sections = new Map<SectionId, HTMLElement>();

  function updateCartNavLabel(): void {
    const cartButton = buttons.get("cart");

    if (!cartButton) {
      return;
    }

    const totalItems = countCartItems(cartLines);
    cartButton.textContent =
      totalItems > 0 ? `Корзина (${totalItems})` : "Корзина";
  }

  function handleAddToCart(product: Product): void {
    updateCart(addToCart(cartLines, product));
  }

  function show(id: SectionId): void {
    for (const [sectionId, section] of sections) {
      section.hidden = sectionId !== id;
    }
    for (const [sectionId, button] of buttons) {
      const active = sectionId === id;
      button.classList.toggle("menu__button--active", active);

      if (active) {
        button.setAttribute("aria-current", "page");
      } else {
        button.removeAttribute("aria-current");
      }
    }
  }

  for (const { id, title } of SECTIONS) {
    const button = createElement("button", "menu__button", title);
    button.type = "button";
    button.addEventListener("click", () => {
      show(id);
    });
    buttons.set(id, button);
    nav.append(button);

    if (id === "about") {
      sections.set(id, createAboutSection());
    } else if (id === "catalog") {
      sections.set(id, createCatalogSection(handleAddToCart));
    } else {
      sections.set(id, cartSection.element);
    }
  }

  app.replaceChildren(nav, ...sections.values());
  cartSection.render(cartLines);
  updateCartNavLabel();
  show("about");
}

mountApp();
