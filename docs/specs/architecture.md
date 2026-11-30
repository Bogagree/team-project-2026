# Architecture

Связано с [decisions.md](../decisions.md). Меняешь границы модулей — обнови эту спеку и decision.

## Стек

- Vite, шаблон `vanilla-ts`, TypeScript `strict` ([D-002](../decisions.md))
- Jest, команда `npm test`. Конфиг — `jest.config.js` в корне
- Деплой: GitHub Pages, `base` `/team-project-2026/` ([D-009](../decisions.md))

## Слои

```text
index.html
jest.config.js
src/
  types.ts             → типы экрана: SectionId, TeamMember, Section
  main.ts              → сборка разделов и события
  style.css
  products.ts          → массив товаров, без DOM
  catalog.ts           → filterProducts
  catalog.test.ts      → по желанию шага feature/filters
  cart.ts              → calculateCart и операции строк
  cart-storage.ts      → чтение и запись строк в localStorage
  cart.test.ts         → обязательный набор шага test/cart-total
```

`index.html` содержит каркас документа и `script` модуля. Текст разделов создаёт `main.ts`. Типы клиента Vite (`import.meta.env`, импорт CSS) подключает `tsconfig.json`, поле `types`: `["vite/client"]`. Отдельный `src/vite-env.d.ts` не нужен: текущий шаблон `vanilla-ts` его не создаёт. Точный набор файлов шаблона Vite можно дополнить тем, что создаст `npm create vite@latest`. Пример `counter` из шаблона в репозиторий не входит.

## Правила модулей

- `types.ts`, `products.ts`, `catalog.ts` и `cart.ts` не импортируют `main.ts` и не читают `document`, `window`, `localStorage`.
- `filterProducts` не меняет исходный массив. `calculateCart` не меняет строки корзины.
- `cart-storage.ts` — единственный модуль, который читает и пишет `localStorage`. DOM он не трогает.
- `main.ts` рисует экран и вызывает эти функции. Сумму на экране не дублировать вторым сложением.
- Элементы — через `document.createElement`. Текст — через `textContent`. HTML-строку в разметку не подставлять.

## Поток

```text
загрузка → раздел «О нас», строки корзины из localStorage
«Каталог» → filterProducts(products, query) → карточки
«В корзину» → одна строка на id, quantity + 1
«Корзина» → строки, «+» / «−» / «Удалить»
промокод → calculateCart(lines, code) → сумма, скидка, итог
«Сбросить» → исходный query каталога
перезагрузка → снова «О нас», строки корзины те же, промокод не применён
```
