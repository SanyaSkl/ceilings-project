# Натяжные потолки — Каталог и Калькулятор

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![Redux Toolkit | RTK Query](https://img.shields.io/badge/Redux%20Toolkit-RTK%20Query-764ABC?logo=redux&logoColor=white)
![MUI](https://img.shields.io/badge/MUI-5-007FFF?logo=mui&logoColor=white)
![pnpm](https://img.shields.io/badge/pnpm-package%20manager-F69220?logo=pnpm&logoColor=white)

Современное SPA-приложение для каталога и расчёта стоимости натяжных потолков. Проект переведён с классического JavaScript на современный стек с архитектурой Feature-Sliced Design (FSD).

<img src="screenshots/Catalog-ceilings.png" alt="Каталог" width="900">

## 🎯 Функциональность

- **Каталог потолков** — 6 видов: матовые, глянцевые, сатиновые, парящие, двухуровневые, световые линии
- **Страница типа потолка** — детальный просмотр вариантов с описанием характеристик и цен
- **Калькулятор стоимости** — динамический расчёт с учётом:
  - площади помещения;
  - типа полотна (матовый/глянцевый/цветной/BAUF и др.);
  - количества светильников, люстр и их типов;
  - дополнительных опций (мебель, плитка, керамогранит);
  - лишних пагинаций с итоговой суммой и сбросом
- **Поиск и пагинация** — фильтрация каталога с debounce и кнопкой «Показать ещё»
- **Избранное** — сохранение выбранных типов в `localStorage`
- **Форма заявки** — валидация полей через `React Hook Form` + `Zod`
- **Темы** — светлая и тёмная (`Redux` + `MUI` + CSS-переменные)
- **Адаптивная вёрстка** — мобильное меню (Drawer), адаптивные сетки, скелетоны загрузки
- **Обработка ошибок** — глобальный `ErrorSnackbar`, локальные `ErrorState` / `EmptyState`

## Демонстрация

### Калькулятор

<img src="screenshots/Calculate-ceilings.png" alt="Калькулятор" width="900">

### Темы (рядом)

<div align="center">
  <img src="screenshots/Light-theme-ceilings.png" alt="Светлая тема" width="700">
  <img src="screenshots/Dark-theme-ceilings.png" alt="Тёмная тема" width="700">
</div>

### Форма заявки

<img src="screenshots/Request-ceilings.png" alt="Форма заявки" width="900">


## 🚀 Технологии

- React 18 + TypeScript
- Vite — сборка и dev-сервер
- Redux Toolkit + RTK Query — состояние и работа с API
- React Router DOM v6 — маршрутизация
- Material UI (MUI) v5 — UI-компоненты и тема
- CSS Modules + CSS Variables — кастомные стили и поддержка тем
- Zod + React Hook Form — валидация форм
- ESLint (flat config + typescript-eslint) — линтинг
- json-server — локальный mock API на основе `db.json`

## 🏗 Архитектура (Feature-Sliced Design)

```text
src/
├── app/       # Инициализация приложения: App, роутинг, store
├── pages/     # Страницы: Home, Catalog, Calculate, CeilingType, Order, Photos, Services, 404
├── widgets/   # Композитные блоки: Header, Navbar, Footer
├── features/  # Сценарии: calculator, favorites, order, search
├── entities/  # Бизнес-сущности: ceiling (types, API, card)
└── shared/    # Переиспользуемое: api (baseApi), config, hooks, lib, styles, ui
```

## 🔧 Установка и локальный запуск

```bash
# Клонировать репозиторий
git clone https://github.com/SanyaSkl/ceilings-project.git
cd ceilings-project

# Установить зависимости
pnpm install

# Запустить mock API (json-server на порту 5000)
pnpm run server
```

```bash
# В отдельном терминале запустить фронтенд (Vite на порту 3000)
pnpm dev
```

Перед запуском скопируйте переменные окружения (по умолчанию — `http://localhost:5000`):

```bash
cp .env.example .env
```

Сборка и предпросмотр:

```bash
pnpm build
pnpm preview
```

## 🗺 Маршруты

| Путь                                                                  | Описание                      |
|-----------------------------------------------------------------------|-------------------------------|
| `/` и `/homepage`                                                     | Главная страница с контактами |
| `/catalog`                                                            | Каталог всех типов потолков   |
| `/matte`, `/glossy`, `/satin`, `/soaring`, `/twoLevel`, `/lightLines` | Страницы конкретных типов     |
| `/calculate`                                                          | Калькулятор стоимости         |
| `/order`                                                              | Форма заявки                  |
| `/photos`, `/services`                                                | Разделы в разработке          |
| `*`                                                                   | Страница 404                  |

## 🌐 Демо

**[Живой фронтенд](https://ceilings.relaxdev.ru/)** · **[API](https://ceilings-api.onrender.com)**

### API (`db.json`)

Локально данные раздаёт `json-server` (`pnpm run server`). Для продакшена используется бесплатный хостинг Render.com:

```text
Build Command:  pnpm install
Start Command:  npx json-server db.json --host 0.0.0.0 --port \$PORT
```

> Бесплатный инстанс Render «засыпает» после 15 минут простоя; в `baseApi` увеличен timeout до 60 секунд для холодного старта.

### Frontend

Фронтенд задеплоен на RelaxDev. В настройках проекта задана переменная окружения:

```env
VITE_BASE_URL=https://ceilings-api.onrender.com
```

> ⚠️ Переменные с префиксом `VITE_` вшиваются в сборку на этапе билда. После изменения переменных на RelaxDev обязательно нажмите «Пересобрать».

## 📦 Статус проекта

- ✅ Реализовано: каталог, калькулятор, фильтрация, избранное, форма заявки, темы, адаптив, деплой
- 🚧 В планах: наполнение разделов «Фото» и «Услуги», интеграция реального бэкенда для сохранения заявок, unit-тесты (`Vitest` + `Testing Library`)
