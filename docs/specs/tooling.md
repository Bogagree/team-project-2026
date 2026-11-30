# Tooling

Решения: [D-002](../decisions.md), [D-009](../decisions.md).

## Каркас — `feature/scaffold`

Делает `Bogagree`.

Появляется публично собираемое приложение Vite `vanilla-ts` и Jest. `node_modules` и `dist` в git не попадают. `package-lock.json` попадает.

Скрипт `test` на этом шаге: `node --experimental-vm-modules ./node_modules/jest/bin/jest.js --passWithNoTests`. С шага `test/cart-total` флага `--passWithNoTests` в `npm test` нет.

`jest.config.js`: `testEnvironment` = `node`, `extensionsToTreatAsEsm` = `[".ts"]`, `transform` = `{}`. `moduleNameMapper` снимает суффикс `.js` у относительного импорта, чтобы Jest открыл соседний `.ts`. Пакет `jest`. Типы глобальных `describe`, `it` и `expect` даёт `@types/jest`; в `tsconfig.json` в `types` рядом с `vite/client` указан `jest`. Своего `src/jest.d.ts` нет. Vitest, `ts-jest` и `babel-jest` не ставим.

В корневом `README.md` остаётся, что это простой онлайн-магазин к заданию, ссылка на README задания, ссылка на [docs](../README.md) и ссылка на [доску](https://github.com/users/Bogagree/projects/3).

В `#app` до шага `feature/about` остаётся заголовок `Hello World! This is team shop project 2026`. Пустой `#app` не коммитить: после `npm run dev` на странице виден этот заголовок. Шаг «О нас» заменяет содержимое `#app`.

Проверка: `npm ci`, `npm run build` и `npm test` завершаются без ошибки. `npm run dev` открывает страницу Vite с этим заголовком. В репозитории нет секретов.

Коммит: `feat: add vite typescript scaffold`

## CI — `ci/checks`

Делает `Bogagree`.

Файл `.github/workflows/ci.yml` запускается на `push` в `main` и на `pull_request`.

Шаги: checkout, Node.js 22, cache npm, `npm ci`, `npm run build`, `npm test`.

Проверка: проверка PR зелёная. Журнал показывает все три команды.

Коммит: `ci: check install build and test`

## Линт — `chore/lint`

Делает `Bogagree`. Баллов за этот шаг нет.

ESLint и Prettier для TypeScript. Скрипты `lint` и `format`. Конфиг не спорит сам с собой: Prettier не дублируется правилами ESLint. `eslint-config-prettier` стоит последним в конфиге ESLint.

Пустые строки между операторами задаёт ESLint, правило `padding-line-between-statements`: перед `return`, перед блоком `if` / `for` и после него. Два блока подряд пустую строку не требуют. Prettier эти строки не трогает. Подробности: [code.md](../conventions/code.md).

Пакет `typescript` — алиас `@typescript/typescript6`. Сборку `tsc` даёт `@typescript/native` с TypeScript 7.

Проверка: `npm run lint` и `npm run format` завершаются без ошибки на файлах репозитория. `npm test` и `npm run build` по-прежнему проходят.

Коммит: `chore: add eslint and prettier`

## Деплой — `ci/pages`

Делает `Bogagree` после мержа шагов каталога и корзины.

В `vite.config.ts` поле `base` равно `/team-project-2026/`. Workflow публикации отдельный от `ci.yml`, по [руководству Vite для GitHub Pages](https://vite.dev/guide/static-deploy.html#github-pages). В настройках Pages источник — GitHub Actions.

Проверка: после мержа в `main` workflow в Actions завершается успешно. `https://bogagree.github.io/team-project-2026/` открывается в инкогнито без входа. Видны «О нас», каталог, фильтры, добавление, количество, удаление, промокод и итог.

Коммит: `ci: deploy the app to github pages`
