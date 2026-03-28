# ServiceHub MK

Целосен пример за проект што ги покрива барањата од задачата:
- React SPA frontend
- Node.js + Express REST API
- MongoDB + Mongoose
- JWT authentication + roles (guest/user/admin)
- CRUD за услуги и резервации
- пребарување
- графикон
- modal/popup
- Swagger документација
- Docker Compose

## Структура

- `backend` - Express API
- `frontend` - React SPA (Vite)

## Главни функционалности

### Кориснички улоги
- Guest: разгледување услуги и providers
- User: регистрација, најава, креирање резервации, коментари, профил
- Admin: преглед/уредување/бришење на сите записи, dashboard

### Колекции
- users
- categories
- services
- bookings
- reviews
- notifications

## Локално стартување

### 1. Environment
Копирај:
- `backend/.env.example` -> `backend/.env`
- `frontend/.env.example` -> `frontend/.env`

### 2. Docker
```bash
docker compose up --build
```

Frontend:
- http://localhost:5173

Backend:
- http://localhost:5000

Swagger docs:
- http://localhost:5000/api/docs

### 3. Без Docker
Backend:
```bash
cd backend
npm install
npm run dev
```

Frontend:
```bash
cd frontend
npm install
npm run dev
```

## Seed admin
По стартување:
```bash
cd backend
npm run seed
```

Default admin:
- email: admin@servicehub.mk
- password: Admin123!

## Забелешка
Овој проект е целосен академски starter што можеш веднаш да го отвораш, доработуваш и браниш. За production ќе треба:
- real cloud deploy
- production env variables
- image upload storage
- email service integration
