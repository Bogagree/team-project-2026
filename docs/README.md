# Docs — Spec-Driven Development

Командный магазин ведётся по **SDD**, как [Country Search](https://github.com/Bogagree/Country-Search/tree/country-search/docs), [Bulls and Cows](https://github.com/Bogagree/bulls-and-cows/tree/bulls-and-cows/docs) и [MiniGames](https://github.com/Bogagree/minigames/tree/main/docs): требования и решения живут в репозитории и обновляются вместе с кодом.

## Карта

| Файл / папка                                       | Назначение                          |
| -------------------------------------------------- | ----------------------------------- |
| [decisions.md](./decisions.md)                     | Закрытые решения (`Accepted`)       |
| [specs/](./specs/)                                 | Спеки продукта и шагов              |
| [conventions/](./conventions/)                     | Код, git, PR                        |
| [implementation-plan.md](./implementation-plan.md) | Общий порядок работ                 |
| [plan.md](./plan.md)                               | Чеклист шагов                       |
| [qa/](./qa/)                                       | Отчёты проверки шагов с интерфейсом |
| [submit-checklist.md](./submit-checklist.md)       | Сдача cross-check Дмитрия           |

## Как работать

1. **Задача** — короткая сессия, одна ветка `feature/…` от актуального `main`, один PR.
2. **Перед кодом** — спека этого шага и `decisions.md`.
3. **Решение принято** — `Accepted` в `decisions.md` (дата и короткое «почему»).
4. **Поведение изменилось** — обновить спеку в том же PR, что и код.
5. **Задача закрыта** — итог в спеке, decision или PR. Длинный чат дальше не тащить.
6. Напарник смотрит PR до мержа. Ветку сдачи не мержить.

## Источники

Канон баллов и сдачи — у RS School. Локальные спеки фиксируют договорённости пары. Пример из гайда сверх минимума README — выбранный объём продукта, не дополнительные баллы. См. [D-004](./decisions.md).

- [Командный проект и интервью](https://github.com/rolling-scopes-school/tasks/blob/master/fullstack-engineering/tasks/team-project-interview/README.md)
- [Гайд магазина](https://github.com/rolling-scopes-school/tasks/blob/master/fullstack-engineering/tasks/team-project-interview/store-guide.md)
- [Как идёт cross-check](https://rs.school/docs/cross-check-flow)
- [Git convention](https://rs.school/docs/git-convention)
- [PR requirements](https://rs.school/docs/mentoring/pull-request-review-process#pull-request-requirements-pr)
