# Farm Rent

SPA-приложение для аренды поля и инвестиций в фермерство: выбираешь локацию, смотришь товары на карте, кладёшь в корзину и оформляешь инвестицию. Учебный проект на React + Redux Toolkit + RTK Query, собранный вручную через Webpack (без create-react-app).

**Деплой:** 

## Функциональность

- **Home** — главная с подборкой товаров 
- **Locations** — список товаров с городами и картой с локациями товаров:
  - поиск по названию, городу и стране;
  - сортировка по названию (по возрастанию / убыванию);
  - фильтр по новизне (all / new / old);
  - кнопка «Shop» добавляет товар в корзину, внутри карточки можно менять количество.
- **Shop** — корзина: карточки выбранных товаров, сортировка, фильтр и кнопка карты с локациями товаров из корзины
- Адаптивная вёрстка
- Состояния загрузки и ошибок 

## Стек

- **React** + **TypeScript**
- **React Router**: маршрутизация между страницами
- **Redux Toolkit**: состояние корзины (`cartSlice`)
- **RTK Query**: загрузка и кэширование данных из [DummyJSON API](https://dummyjson.com/)
- **Webpack 5**: сборка 
- **Tailwind CSS**: стилизация и адаптив
- **Yandex Static API**: карта с метками локаций

## Зависимости

Основные:

| Пакет | Для чего |
| --- | --- |
| `react`, `react-dom` | UI |
| `react-router-dom` | роутинг |
| `@reduxjs/toolkit`, `react-redux` | состояние и RTK Query |

Для разработки:

| Пакет | Для чего |
| --- | --- |
| `typescript`, `@types/*` | типизация |
| `webpack`, `webpack-cli`, `webpack-dev-server` | сборка и dev-сервер |
| `babel-loader` и пресеты Babel | транспиляция TS/JSX |
| `html-webpack-plugin` | генерация `index.html` |
| `dotenv-webpack` | переменные окружения из `.env` |
| `style-loader`, `css-loader`, `postcss-loader`, `tailwindcss` | стили |


## Запуск

1. Клонировать репозиторий и установить зависимости:

   ```bash
   git clone https://github.com/plovaks/farm-spa
   npm install
   ```

2. Получить ключ **Static API** в [кабинете разработчика Яндекса](https://developer.tech.yandex.ru) и создать в корне проекта файл `.env`:

   ```
   YANDEX_API_KEY=ключ
   ```

3. Запустить dev-сервер:

   ```bash
   npm start
   ```


## Структура проекта

```
├── public/
│   └── index.html
├── src/
│   ├── assets/          # картинки 
│   ├── hooks/           # кастомные хуки 
│   ├── store/           # store, cartSlice, productsApi 
│   └── index.tsx       
├── pages/               # страницы приложения
├── types/               # типы TypeScript               
├── tsconfig.json
└── webpack.config.js
```

## Источник данных

Все запросы идут к DummyJSON:

- `products/category/groceries` — товары;
- `https://dummyjson.com/users` — пользователи, откуда берутся адреса и координаты
