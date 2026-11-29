# Командный магазин — план шагов

Общие правила: [implementation-plan.md](./implementation-plan.md).
Спека продукта: [specs/overview.md](./specs/overview.md).
Канон: [README задания](https://github.com/rolling-scopes-school/tasks/blob/master/fullstack-engineering/tasks/team-project-interview/README.md) (**300** баллов, все по видео).
Пример объёма: [гайд магазина](https://github.com/rolling-scopes-school/tasks/blob/master/fullstack-engineering/tasks/team-project-interview/store-guide.md).

База кода — `main`. Каждый шаг приложения мержится в `main` после ревью. PR сдачи не мержится. См. [D-008](./decisions.md) и [D-010](./decisions.md).

---

## Next (для нового чата)

```text
feature/about
```

Стартовый раздел «О нас» при загрузке и переходы между разделами. Спека: [ui.md](./specs/ui.md). Карточка: [#8](https://github.com/Bogagree/team-project-2026/issues/8). Коммит: `feat: add the about page`.

---

## Шаги

Маркер `[done]` ставится в PR этого шага и попадает в `main` вместе с мержем.
Маркер `[ ]` — PR с этой отметкой ещё не смержен.

```text
main
├── [done] docs/planning           # Bogagree: эти docs
├── [done] docs/board-tasks        # Bogagree: карточки на доске
├── [done] feature/scaffold        # Bogagree: Vite vanilla-ts и Jest
├── [done] ci/checks               # Bogagree: GitHub Actions, build и test
├── [done] chore/lint              # Bogagree: ESLint и Prettier
├── [ ] feature/about              # Bogagree: стартовый раздел «О нас»
├── [ ] feature/catalog            # RostN: файл товаров и список
├── [ ] feature/filters            # RostN: поиск, категория, цена, сортировка
├── [ ] feature/add-to-cart        # RostN: «В корзину» и рост количества
├── [ ] feature/cart               # Bogagree: количество, удаление, промокод, сумма
├── [ ] test/cart-total            # Bogagree: коммит тестов calculateCart
├── [ ] feature/about-contributions # Bogagree: вклад по уже смерженным задачам
└── [ ] ci/pages                   # Bogagree: GitHub Pages

submission/bogagree                # Bogagree: PR сдачи, не мержить
submission/rostn                   # RostN: свой PR, агент его не открывает
```

| Шаг                           | Кто      | Спека                                        | Что закрывает                                          |
| ----------------------------- | -------- | -------------------------------------------- | ------------------------------------------------------ |
| `docs/planning`               | Bogagree | [docs/README.md](./README.md)                | знания в файлах, не в чате                             |
| `docs/board-tasks`            | Bogagree | [D-001](./decisions.md)                      | на задачах есть ответственный до старта кода           |
| `feature/scaffold`            | Bogagree | [tooling.md](./specs/tooling.md)             | запускаемое приложение и `npm test`                    |
| `ci/checks`                   | Bogagree | [tooling.md](./specs/tooling.md)             | проверки PR до ревью                                   |
| `chore/lint`                  | Bogagree | [tooling.md](./specs/tooling.md)             | один стиль, не баллы                                   |
| `feature/about`               | Bogagree | [ui.md](./specs/ui.md)                       | «О нас» при загрузке и переходы                        |
| `feature/catalog`             | RostN    | [catalog.md](./specs/catalog.md)             | список из файла проекта                                |
| `feature/filters`             | RostN    | [catalog.md](./specs/catalog.md)             | поиск, фильтры, сортировка, сброс                      |
| `feature/add-to-cart`         | RostN    | [cart.md](./specs/cart.md)                   | товар попадает в корзину, повтор растит количество     |
| `feature/cart`                | Bogagree | [cart.md](./specs/cart.md)                   | «−» / «+», удаление, промокод, итог из `calculateCart` |
| `test/cart-total`             | Bogagree | [cart.md](./specs/cart.md)                   | сценарии суммы до записи интервью                      |
| `feature/about-contributions` | Bogagree | [ui.md](./specs/ui.md)                       | текст вклада совпадает с доской                        |
| `ci/pages`                    | Bogagree | [tooling.md](./specs/tooling.md)             | публичная ссылка                                       |
| `submission/bogagree`         | Bogagree | [submit-checklist.md](./submit-checklist.md) | файл и PR сдачи Дмитрия                                |
| `submission/rostn`            | RostN    | [submit-checklist.md](./submit-checklist.md) | сдача напарника, вне шагов агента                      |

Сообщение коммита шага — в спеке этого шага. Общий вид: [conventions/git.md](./conventions/git.md).

---

## Пока не делать

- Вариант 2 README (своё приложение вместо магазина)
- Оплата, регистрация, сервер, база, внешний API
- Картинки товаров и `localStorage`
- Библиотека маршрутов и UI-kit
- Husky и commitlint
- Мерж `submission/bogagree` и `submission/rostn`
- Submit в RS App
- Коммит шага `RostN` агентом Дмитрия
