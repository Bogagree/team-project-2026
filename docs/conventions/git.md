# Git & PR

Источники: [RS Git convention](https://rs.school/docs/git-convention), [PR requirements](https://rs.school/docs/mentoring/pull-request-review-process#pull-request-requirements-pr). Решения: [D-008](../decisions.md), [D-010](../decisions.md).

## Ветки

```text
main
├── feature/<задача>     ← PR в main, после ревью мержить
├── chore/<задача>
├── ci/<задача>
├── test/<задача>
└── submission/<логин>   ← PR в main, не мержить до конца проверки
```

- Ветку задачи создавать от свежего `main`.
- Один шаг плана — один PR.
- При открытии PR автор в том же действии переносит карточку этой задачи в **In review**. После мержа — в **Done**.
- PR Дмитрия открывается с ревьювером `RostN`. Запрос ревью ставится в том же действии, что и открытие PR.
- `submission/bogagree` и `submission/rostn` не мержить.
- Коммит и push шага Дмитрия — после явного согласия Дмитрия в текущем чате. Шаги `RostN` агент не коммитит.

## Коммиты

Сообщения на английском, в нижнем регистре, повелительное наклонение, настоящее время:

```text
<type>: <description>
```

Типы: `feat`, `fix`, `docs`, `test`, `chore`, `refactor`, `build`, `ci`.

На Windows сообщение передавать here-string PowerShell, не bash heredoc:

```powershell
git commit -m @"
feat: add the about page

"@
```

Готовое сообщение каждого шага лежит в его спеке. Новое сообщение не выдумывать, если спека его уже задаёт.

## PR задачи

В описании:

1. что сделано;
2. как проверить;
3. ссылка на карточку доски;
4. ссылка на спеку шага;
5. карточка этой задачи уже стоит в **In review**. Без этого PR не считается открытым.
6. в `docs/plan.md` этот шаг помечен `[done]`, а `## Next` указывает на следующий шаг.
7. в тексте нет `Made with Cursor`, `Made with [Cursor](...)` и других подписей Cursor. Их не пишут ни в одном PR: ни в задаче, ни в сдаче. Если строка появилась сама, её удаляют до ревью.

Чеклист сдачи в такой PR не вставлять. Он нужен только PR `submission/bogagree`, текст — из [submit-checklist.md](../submit-checklist.md).

## Конфликт

Чужие строки не удалять, чтобы конфликт исчез. Вместе смотрим обе версии, оставляем согласованный вариант и снова запускаем `npm test` и `npm run build`.
