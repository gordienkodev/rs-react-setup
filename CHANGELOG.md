# Decision log — Mini-shop (Task 3)

## 2026-12-28 — Выбор библиотеки состояния

- **Did:** Зафиксирован выбор библиотеки. Zustand уже указан в package.json.
- **Options considered:** Zustand и Redux Toolkit. Критерии из docs/state-management.md (Theory, Questions to weigh) — объём кода, структура, выборочные подписки, иммутабельность, инструменты сохранения и тестирование.
- **Decision & justification:** «берем зустанд потому что меньше кода и она решит все наши задачи, ртк тут излишнее»
- **Concepts explained:** В Task 4 Zustand сочетается с TanStack Query, Redux Toolkit — с RTK Query.
- **TODO:** Определить структуру корзины и селекторы. Остальные вопросы пока не обсуждались (Unresolved — not the student's call) — Context и store, сохранение корзины, маршрутизация, стратегия юнит-тестов, сценарии и структура E2E.

## 2026-12-28 — Состав позиции корзины

- **Did:** Зафиксирован состав одной позиции корзины.
- **Options considered:** `id + quantity` и `product + quantity`. Обсуждались изменение цены, объём данных в localStorage и обновления компонентов. Материал — docs/state-management.md, Zustand Path.
- **Decision & justification:** «самый простой вариант `id + quantity` , не будет дублирования»
- **Concepts explained:** Позиция содержит идентификатор товара и количество. Для расчёта стоимости понадобится цена из каталога.
- **TODO:** Решить, как получать общую стоимость и количество товаров, какие селекторы нужны компонентам.

## 2026-12-28 — Итоги корзины

- **Did:** Зафиксирован способ получения общего количества товаров и стоимости корзины.
- **Options considered:** Хранить оба итога в store или вычислять через селекторы. Критерии — актуальность при изменениях корзины и цен, стоимость вычислений. Материал — docs/state-management.md, Selective subscriptions.
- **Decision & justification:** Вычислять `totalQuantity` и `totalPrice` через селекторы — «расходы на вычисления минимальные, можно не хранить».
- **Concepts explained:** Для подсчёта количества достаточно позиций корзины, для расчёта стоимости нужны ещё и цены товаров.
- **TODO:** Определить, где хранить каталог и как получить цены для расчёта после перезагрузки.

## 2026-12-28 — Структура Zustand store

- **Did:** Зафиксировано разделение общего хранилища на `productsSlice` и `cartSlice`.
- **Options considered:** Один store без разделения, один со слайсами или два независимых store. Критерии — доступ к ценам из селектора, разделение ответственности и тестирование. Материал — docs/state-management.md, Zustand Path.
- **Decision & justification:** Один общий store с двумя слайсами — «одна точка входа, удобно».
- **Concepts explained:** Слайсы разделяют логику каталога и корзины внутри общего хранилища.
- **TODO:** Определить, что показывать вместо итоговой стоимости, пока цены после перезагрузки ещё недоступны.

## 2026-12-28 — Сохранение корзины в localStorage

- **Did:** Зафиксирован выбор механизма сохранения корзины.
- **Options considered:** Middleware `persist` от Zustand, подписка через `subscribe` или собственный React-хук. Критерии — объём кода, восстановление после перезагрузки и выбор сохраняемых данных. Материал — docs/state-management.md, Zustand Path.
- **Decision & justification:** Встроенный middleware `persist` от Zustand — «потому что есть готовый инструмент».
- **Concepts explained:** При общем store для каталога и корзины отдельно определяется, какие данные попадут в localStorage.
- **TODO:** Уточнить состав сохраняемых данных и проверить восстановление корзины после перезагрузки.

## 2026-12-28 — Тема в Context, корзина в Zustand

- **Did:** Записано обоснование разделения темы и корзины.
- **Options considered:** React Context и Zustand. Критерии — частота изменений и круг компонентов, которые перерисуются при обновлении. Материал — docs/context-api.md, Understanding Context API.
- **Decision & justification:** Тема меняется реже и остаётся в Context. Корзина меняется чаще, поэтому для неё выбран Zustand. Если бы корзина хранилась в одном Context, при изменении его значения перерисовывались бы все компоненты, «которые завязаны на контекст».
- **Concepts explained:** Компонент, читающий Context, реагирует на изменение всего значения провайдера. Селектор Zustand позволяет подписаться на отдельное значение.
- **TODO:** Описать типы Product и CartItem. Маршрутизация, стратегия юнит-тестов и структура E2E пока не обсуждались (Unresolved — not the student's call).

## 2026-12-28 — Проверка Feature 2

- **Did:** Проверена интеграция Zustand по docs/TASK.md. App читает products из общего store. TypeScript, Oxlint и тест заголовка прошли.
- **Options considered:** Redux Toolkit и Zustand сравнивались ранее по критериям из docs/state-management.md.
- **Decision & justification:** Ранее выбран Zustand — «меньше кода и она решит все наши задачи». Новых решений не принималось.
- **Concepts explained:** Чтение состояния через селектор и граница между подключением store и функциональностью корзины.
- **TODO:** В Feature 3 проверить отображение каталога и действия корзины. Маршрутизация, стратегия юнит-тестов и E2E остаются открытыми (Unresolved — not the student's call).
- **Skills used:** /review

## 2026-12-28 — Проверка Feature 3

- **Did:** В jsdom проверены вывод пяти товаров, повторное добавление, изменение количества, удаление кнопкой и при нуле. Каталог и неизменённые строки корзины повторно не рендерились.
- **Options considered:** Ранее сравнивались общий store со слайсами и отдельные store по docs/state-management.md, Zustand Path.
- **Decision & justification:** Сохраняется прежний выбор общего store с двумя слайсами — «одна точка входа, удобно». Новых решений не принималось.
- **Concepts explained:** Выборочные подписки и сохранение ссылок на неизменённые позиции корзины.
- **TODO:** Два предупреждения no-shadow в productsSlice.ts и CartItem.tsx. Маршрутизация, стратегия юнит-тестов и E2E остаются открытыми (Unresolved — not the student's call).
- **Skills used:** /state-review

## 2026-12-28 — Проверка Feature 4

- **Did:** В jsdom проверены количество и сумма при добавлении, изменении количества и удалении товаров. В App нет переходов между экранами.
- **Options considered:** React Router, TanStack Router или переключение экранов без роутера. Критерии — поведение при переходах и объём настройки. Материал — docs/router.md.
- **Decision & justification:** Unresolved (not student's call) — выбор навигации пока открыт.
- **Concepts explained:** Сохранение сводки при навигации и восстановление корзины после перезагрузки проверяются отдельно.
- **TODO:** Проверить сводку при переходе между экранами и обратно. Стратегия юнит-тестов и E2E остаётся открытой (Unresolved — not the student's call).
- **Skills used:** /review

## 2026-12-28 — Повторная проверка Feature 4

- **Did:** В jsdom проверены переходы Products → Cart → Products → Cart. Сводка сохранила количество и сумму после изменения количества и вернулась к нулю после удаления всех товаров.
- **Options considered:** React Router, TanStack Router, переключение экранов без роутера. Критерии — поведение при переходах и объём настройки (docs/router.md).
- **Decision & justification:** В App реализовано переключение через useState без роутера. Обоснование пока не получено.
- **Concepts explained:** При смене экрана CartSummary остаётся смонтированным.
- **TODO:** Уточнить обоснование выбора навигации. Oxfmt выявил проблему форматирования в src/App.tsx.
- **Skills used:** /review

## 2026-12-28 — Проверка Feature 5

- **Did:** В jsdom проверены смена темы в Products, переход в Cart, обратное переключение и возврат в Products. Vitest выявил ошибку ThemeProvider is missing в src/App.test.tsx.
- **Options considered:** Новые варианты не обсуждались. Проверены критерии docs/TASK.md, Feature 5.
- **Decision & justification:** Разделение Context и Zustand обосновано ранее. Новых решений нет.
- **Concepts explained:** При отдельном рендере App в тесте провайдер из main.tsx отсутствует.
- **TODO:** Восстановить тест App. Стратегия тестирования темы и E2E остаётся открытой (Unresolved — not student's call).
- **Skills used:** /review

## 2026-12-28 — Повторная проверка Feature 5

- **Did:** В App.test.tsx подключён ThemeProvider через wrapper. Vitest прошёл (1/1), TypeScript и форматирование src без ошибок.
- **Options considered:** Проверено текущее исправление без сравнения альтернатив.
- **Decision & justification:** Существующее решение о размещении темы в Context сохранено.
- **Concepts explained:** wrapper передаёт контекст при рендере App в тесте.
- **TODO:** В Feature 8 проверить само переключение темы. Стратегия тестирования остаётся открытой (Unresolved — not student's call).
- **Skills used:** /review

## 2026-12-28 — Проверка Feature 7

- **Did:** В jsdom проверено восстановление корзины при повторном создании store, включая изменение количества, итоговую сумму, удаление и очистку. Vitest прошёл (1/1).
- **Options considered:** Проверено ранее выбранное решение по критерию docs/TASK.md, Feature 7.
- **Decision & justification:** Без изменений. Для сохранения выбран persist от Zustand — «потому что есть готовый инструмент».
- **Concepts explained:** partialize оставляет в сохраняемом состоянии только cart.
- **TODO:** Перезагрузку страницы в реальном браузере не проверяли.
- **Skills used:** /review

## 2026-12-28 — Проверка Feature 8

- **Did:** Vitest с покрытием V8 прошёл 5 из 5 тестов. Statements 72% и lines 72,13% ниже порогов 80%. Branches 59,09% и functions 70,21% выше порогов 50%. TypeScript без ошибок.
- **Options considered:** Проверка поведения корзины через App или отдельные компоненты. Критерии — видимый результат и изоляция состояния. См. docs/README.md, Unit testing strategy.
- **Decision & justification:** Unresolved (not student's call) — в ходе проверки стратегия тестирования не выбрана.
- **Concepts explained:** Успешные тесты и выполнение порогов покрытия проверяются отдельно.
- **TODO:** Проверить поведение корзины в UI и повторно измерить покрытие. Два новых файла тестов пока не отслеживаются Git.
- **Skills used:** /review

## 2026-12-28 — Проверка Feature 9

- **Did:** На production-сборке в headless Chromium прошёл 1 из 2 тестов. При добавлении счётчик показал 1, но тест ожидал отсутствующий в каталоге Laptop в неоткрытой корзине.
- **Options considered:** Сверили существующие сценарии с Feature 9 в docs/TASK.md. Материалы по Playwright в docs/README.md.
- **Decision & justification:** Unresolved (not student's call) — структуру E2E в ходе проверки не выбирали.
- **Concepts explained:** Сводка и экран корзины отображаются при разных условиях.
- **TODO:** Исправить проверку добавления, покрыть изменение количества, переходы и переключение темы. Отдельно проверить перезагрузку для Feature 7.
- **Skills used:** /e2e-review

## 2026-12-28 — Повторная проверка Feature 9

- **Did:** На свежей production-сборке в headless Chromium прошли 5 из 5 тестов без повторов, включая все четыре сценария Feature 9. Oxfmt для e2e прошёл.
- **Options considered:** Проверены текущие тесты по docs/TASK.md, Feature 9.
- **Decision & justification:** Unresolved (not student's call) — обоснование структуры E2E при проверке не обсуждали.
- **Concepts explained:** При тайм-ауте подключения к ::1 для запуска временно задан приоритет IPv4 через NODE_OPTIONS.
- **TODO:** Включить в коммит изменения shop.spec.ts и новый theme.spec.ts. Проверка перезагрузки относится к Feature 7.
- **Skills used:** /e2e-review
