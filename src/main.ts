import "./style.css";

import { PRODUCTS, type Product } from "./products";
import type { Section, SectionId, TeamMember } from "./types";

const TEAM: TeamMember[] = [
  {
    name: "Дмитрий",
    github: "Bogagree",
    contribution: "страница «О нас», корзина, сумма, промокод и тесты",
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

function createElement(
  tag: string,
  className?: string,
  text?: string,
): HTMLElement {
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

function createMemberItem(member: TeamMember): HTMLElement {
  const item = createElement("li", "team__item");
  const link = createElement("a", "team__link", member.github);
  link.setAttribute("href", `https://github.com{member.github}`);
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

function createProductCard(product: Product): HTMLElement {
  const card = createElement("article", "product-card");
  const button = createElement("button", "product-card__button", "В корзину");
  button.setAttribute("type", "button");

  card.append(
    createElement("h2", "product-card__title", product.name),
    createElement("p", "product-card__category", product.category),
    createElement("p", "product-card__description", product.description),
    createElement("p", "product-card__price", formatPrice(product.price)),
    button,
  );

  return card;
}

function createCatalogSection(): HTMLElement {
  const section = createElement("section", "section");
  section.id = "catalog";
  const list = createElement("div", "catalog__list");

  for (const product of PRODUCTS) {
    list.append(createProductCard(product));
  }

  section.append(createElement("h1", "section__title", "Каталог"), list);

  return section;
}

function createSection(id: SectionId, title: string): HTMLElement {
  if (id === "about") {
    return createAboutSection();
  }

  if (id === "catalog") {
    return createCatalogSection();
  }

  const section = createElement("section", "section");
  section.id = id;
  section.append(createElement("h1", "section__title", title));

  return section;
}

function mountApp(): void {
  const app = document.querySelector("#app");

  if (!app) {
    return;
  }

  const nav = createElement("nav", "menu");
  const buttons = new Map<SectionId, HTMLElement>();
  const sections = new Map<SectionId, HTMLElement>();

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
    button.setAttribute("type", "button");
    button.addEventListener("click", () => {
      show(id);
    });
    buttons.set(id, button);
    nav.append(button);

    sections.set(id, createSection(id, title));
  }

  app.replaceChildren(nav, ...sections.values());
  show("about");
}

mountApp();
