# User Table

![React](https://img.shields.io/badge/React-18-61dafb?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5-646cff?logo=vite&logoColor=white)
![ESLint](https://img.shields.io/badge/ESLint-9-4B32C3?logo=eslint&logoColor=white)
![Prettier](https://img.shields.io/badge/Prettier-3-F7B93E?logo=prettier&logoColor=black)

Таблица пользователей с сортировкой, фильтрацией и пагинацией. Данные берутся из [dummyjson.com](https://dummyjson.com).

## Запуск

```bash
npm install
npm run dev
```

Откроется на `http://localhost:5173`.

## Сборка

```bash
npm run build
npm run preview
```

## Линтинг

```bash
npm run lint
npm run lint:fix
npm run format
```

## Деплой

Деплой на GitHub Pages настроен автоматически через GitHub Actions. Каждый push в ветку `main` запускает сборку и публикацию на `https://jfghmrr.github.io/Test-task-Infotecs/`.

Для первичной настройки включи GitHub Pages в настройках репо: `Settings → Pages → Source: Deploy from a branch → gh-pages`.

## Структура

```
src/
├── components/
│   ├── FilterRow.jsx
│   ├── LoadingSkeleton.jsx
│   ├── Modal.jsx
│   ├── Pagination.jsx
│   ├── ResizeHandle.jsx
│   ├── SortIcon.jsx
│   └── UserTable.jsx
├── hooks/
│   ├── useDebounce.js
│   └── useUsers.js
├── utils/
│   └── getValue.js
├── constants.js
├── App.jsx
└── main.jsx
```
