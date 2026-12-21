# Decision log — Character Catalog (Task 2)

## 2026-12-21 — Выбор BrowserRouter

- **Did:** Записан выбор компонента маршрутизации. Код приложения не менялся.
- **Options considered:** BrowserRouter и createBrowserRouter по читаемости описания маршрутов, BrowserRouter и HashRouter по виду URL. См. docs/router.md → Theory → Browser Router.
- **Decision & justification:** Выбрал BrowserRouter в декларативном режиме, потому что описание маршрутов через JSX выглядит чище.
- **Concepts explained:** BrowserRouter относится к декларативному режиму React Router.
- **TODO:** Причина выбора библиотеки уточнена в следующей записи.

## 2026-12-21 — Выбор библиотеки маршрутизации

- **Did:** Записана причина выбора React Router. Код приложения не менялся.
- **Options considered:** React Router и TanStack Router. Критерии — сложность изучения, работа с параметрами URL, загрузка данных и совместимость с будущими библиотеками управления состоянием. См. docs/router.md → Getting Started и API Reference.
- **Decision & justification:** Выбрал React Router, потому что для меня это классический подход.
- **Concepts explained:** Выбор библиотеки и выбор режима React Router обсуждались отдельно.
- **TODO:** Выбрать схему URL. Стратегия unit-тестов, охват и структура E2E — Unresolved (not student's call), пока не обсуждались в этой сессии.

## 2026-12-21 — Проверка Feature 3

- **Did:** Проверены список и пагинация. Код не менялся. TypeScript, Oxlint, Oxfmt и тест заголовка прошли.
- **Options considered:** Параметры запроса и сегменты пути для страницы и карточки. Критерии — открытие ссылки, история переходов и сохранение поиска. См. docs/router.md → Basic Routing и Hooks.
- **Decision & justification:** Unresolved (not student's call) — в коде используется ?page, обоснование схемы URL пока не обсуждали.
- **Concepts explained:** Замена параметров запроса при смене страницы и отображение пагинации до загрузки данных.
- **TODO:** Проверить сброс страницы при поиске и отображение до ответа API. Стратегия unit-тестов и структура E2E остаются открытыми.
- **Skills used:** /review

## 2026-12-22 — Проверка Feature 4

- **Did:** Проверены вложенный маршрут, ссылки и загрузка деталей по исходникам. Код приложения не менялся.
- **Options considered:** Сегменты пути и параметры запроса для страницы и выбора персонажа. Критерии — сохранение состояния по ссылке и при навигации. См. docs/router.md → Basic Routing и Hooks.
- **Decision & justification:** Unresolved (not student's call) — в коде используется /characters/:id?page=…, обоснование пока не обсуждали.
- **Concepts explained:** Outlet определяет место вывода деталей. Расположение рядом со списком зависит от вёрстки.
- **TODO:** При повторной проверке по коду подтверждено расположение деталей справа через Flexbox. Проверить возможное появление Character not found до запуска эффекта и предупреждение Oxlint в HomePage. Стратегия unit-тестов, охват и структура E2E остаются открытыми.
- **Skills used:** /review

## 2026-12-22 — Проверка Feature 5

- **Did:** По исходникам проверены поиск, передача фильтра в API и сохранение параметров при навигации. TypeScript, Oxlint и проверка формата трёх изменённых файлов прошли.
- **Options considered:** Параметры запроса и сегменты пути. Критерии — восстановление поиска по ссылке и сохранение при пагинации. См. docs/router.md → Basic Routing и Hooks.
- **Decision & justification:** Unresolved (not student's call) — в коде используется ?page=1&search=rick, обоснование схемы пока не обсуждали.
- **Concepts explained:** Параметр search в URL приложения передаётся в API как name.
- **TODO:** Проверить поиск в браузере. Стратегия unit-тестов, охват и структура E2E остаются открытыми.
- **Skills used:** /review

## 2026-12-22 — Проверка Feature 6

- **Did:** По коду проверены маршрут /about, сведения об авторе и ссылка на курс. В навигации нет ссылки на About.
- **Options considered:** Link и NavLink, критерий — нужно ли выделять текущую страницу. См. docs/router.md → Navigation and Outlet.
- **Decision & justification:** Unresolved (not student's call) — выбор ссылки пока не обсуждали.
- **Concepts explained:** Регистрация маршрута и переход по ссылке в интерфейсе — отдельные части навигации.
- **TODO:** Проверить переход из каталога на About после добавления ссылки. Обоснование схемы URL, стратегия unit-тестов, охват и структура E2E остаются открытыми.
- **Skills used:** /review

## 2026-12-22 — Проверка Feature 7

- **Did:** Локальный Vite вернул HTML приложения для /missing и /missing/nested. Отдельный рендер через StaticRouter показал 404 и Home для обоих путей.
- **Options considered:** Ссылка Home в общем меню или дополнительная ссылка в сообщении. Критерий — доступность возврата в каталог по требованию Feature 7 в docs/TASK.md.
- **Decision & justification:** Unresolved (not student's call) — новую формулировку сообщения пока не обсуждали.
- **Concepts explained:** Общая навигация остаётся видимой при отображении 404 через Outlet.
- **TODO:** Уточнить сообщение об ошибке и проверить возврат в браузере. Обоснование схемы URL, стратегия unit-тестов, охват и структура E2E остаются открытыми.
- **Skills used:** /review

## 2026-12-22 — Повторная проверка Feature 7

- **Did:** Рендер /missing/nested через StaticRouter подтвердил понятное сообщение и ссылку на каталог. Обнаружены два вложенных main.
- **Options considered:** Возврат через общее меню или отдельную ссылку рядом с сообщением (docs/TASK.md, Feature 7).
- **Decision & justification:** В компонент добавлена отдельная ссылка. Unresolved (not student's call) — причину выбора не спрашивали.
- **Concepts explained:** Outlet выводит дочернюю страницу внутри main общего макета.
- **TODO:** Устранить вложенность main и проверить переход в браузере.
- **Skills used:** /review

## 2026-12-22 — Проверка Feature 8

- **Did:** Локальный Vitest с coverage подтвердил 33 успешных теста и прохождение всех порогов. В App.test.tsx запрос списка остаётся без мока.
- **Options considered:** Проверки отдельных компонентов и маршрутов через App, изоляция сети на уровне fetch или API (docs/README.md, Unit testing strategy).
- **Decision & justification:** Unresolved (not student's call) — проверяли текущие тесты, новую стратегию не выбирали.
- **Concepts explained:** Покрытие строк не подтверждает изоляцию сети и корректность переходов по URL.
- **TODO:** Проверить изоляцию App.test.tsx, маршруты приложения и синхронизацию пагинации с URL. Обоснование схемы URL, охват и структура E2E остаются открытыми.
- **Skills used:** /review
