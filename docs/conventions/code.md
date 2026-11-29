# Code conventions

Стек и слои: [architecture.md](../specs/architecture.md). Решения: [decisions.md](../decisions.md).

## TypeScript

- `strict: true`, как в шаблоне Vite `vanilla-ts`.
- В `products.ts`, `catalog.ts` и `cart.ts` нет `any`.
- Импорты пишутся так, как их резолвит Vite. Суффикс `.js` не обязателен: страница не открывается как набор файлов после голого `tsc`.

## Пустые строки

Правило ESLint `padding-line-between-statements`. Prettier эти строки не вставляет и не удаляет.

- Перед `return` — пустая строка.
- Перед `if`, `for` и другим блоком и после него — пустая строка.
- Два блока подряд могут стоять без пустой строки.

## Тесты

- Jest, среда `node`. DOM-тестов нет. Конфиг: [D-002](../decisions.md).
- Тест не читает `Date.now`, сеть и `localStorage`.
- `calculateCart` и `filterProducts` детерминированы: одни аргументы — один результат.
- Один модуль — один файл тестов рядом с ним.
- Обязательный набор — `cart.test.ts`. Для каталога тесты полезны и не заменяют проверку экрана.

## Чистые модули

- Функция каталога и корзины не читает и не пишет DOM, `localStorage`, сеть.
- Входной массив не мутируется. Результат — новый массив или новый объект итога.

## HTML и CSS

- Текст разделов задаётся из TypeScript через `textContent`.
- У поля поиска, цены и промокода есть видимая подпись.
- У кнопок «+» и «−» есть доступное имя из [ui.md](../specs/ui.md).
- Стили — в `src/style.css`. Отдельный UI-kit не подключаем.

## Запрещено

- `innerHTML`, `outerHTML`, `insertAdjacentHTML`, `document.write`.
- `alert`, `confirm`, `prompt`.
- Секреты в коде, workflow и README.
- Запрос к внешнему API за товарами или курсом валют.
