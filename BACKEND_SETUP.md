# Backend Setup Guide

## 🚀 Быстрый старт (SQLite — локально)

### 1. Backend Setup

```bash
cd server

# Установить зависимости
npm install

# Генерируй хэш пароля админа
node -e "console.log(require('bcryptjs').hashSync('твой-пароль', 12))"

# Создай .env
cp .env.example .env

# Вставь хэш и остальные значения в .env
# DATABASE_PATH=./profile_site.db (уже по умолчанию)
```

### 2. Frontend Setup

```bash
cd ..

# Установить зависимости (если ещё не установлены)
npm install

# Создать .env.local для фронтенда
echo "REACT_APP_API_URL=http://localhost:3001" > .env.local
```

### 3. Запусти оба

**Терминал 1 — Backend:**
```bash
cd server
npm run dev
# Server running on port 3001
```

**Терминал 2 — Frontend:**
```bash
npm start
# App running on port 3000
```

---

## 📍 URLs для тестирования

- Сайт: http://localhost:3000
- Админ: http://localhost:3000/admin
- API: http://localhost:3001/api

---

## 🔐 Первый вход в админ-панель

1. Открой http://localhost:3000/admin
2. Введи пароль из `.env` (тот, что ты хэшировал)
3. Получишь JWT токен (8 часов)
4. Видишь список отзывов
5. Публикуешь / отклоняешь / удаляешь

---

## 📦 База данных

**SQLite файл:** `server/profile_site.db` (создаётся автоматически при первом запуске)

Файл находится в папке `server/`, очень удобно для локальной разработки и тестирования.

---

## 📊 API Endpoints

### Public

- `GET /api/reviews` — получить опубликованные отзывы
- `POST /api/reviews` — отправить отзыв (rate limited: 5 в час)

### Admin (требует JWT токен в `Authorization: Bearer <token>`)

- `POST /api/admin/login` — вход (пароль в body)
- `GET /api/admin/reviews` — все отзывы
- `PATCH /api/admin/reviews/:id/publish` — опубликовать
- `PATCH /api/admin/reviews/:id/reject` — отклонить
- `DELETE /api/admin/reviews/:id` — удалить

---

## 🛡️ Безопасность

- ✅ **JWT токен** (8 часов, sessionStorage — исчезает при закрытии вкладки)
- ✅ **Rate limiting** на POST /api/reviews (5 отзывов в час с одного IP)
- ✅ **Параметризованные запросы** (защита от SQL injection)
- ✅ **Пароль хэшируется** bcryptjs (12 раундов)
- ✅ **CORS** ограничена только на фронтенд URL

---

## Production Deployment (PostgreSQL)

Если хочешь деплоить на production, переключишься на PostgreSQL:

1. Установи `pg` вместо `better-sqlite3`
2. Обнови `server/db.js`
3. Переключи `server/routes/reviews.js` и `server/routes/admin.js` на async
4. Используй DATABASE_URL вместо DATABASE_PATH

Но для локального тестирования SQLite идеален 👍

---

## Troubleshooting

**Ошибка: "Failed to fetch reviews"**
- Проверь, запущен ли backend (`npm run dev` в `server/`)
- Проверь, что REACT_APP_API_URL совпадает в .env.local

**401/403 на `/api/admin/reviews`**
- Пароль неправильный
- JWT токен истёк (выйди и войди заново)

**Rate limit error на отправку отзыва**
- Максимум 5 отзывов в час с одного IP
- Подожди час или измени IP

**SQLite файл не создаётся**
- Проверь, что у тебя есть права на запись в `server/`
- Убедись, что npm install прошёл успешно
