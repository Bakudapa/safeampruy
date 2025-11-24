# Safea Backend

Simple Node.js + Express backend using MongoDB (Mongoose) for Safea Cold-Pressed Juice.

Quick start

1. Copy `.env.example` to `.env` and set `MONGO_URI` and `PORT`.
2. Install dependencies:

```powershell
cd backend
npm install
```

3. Seed sample products (optional):

```powershell
npm run seed
```

4. Run development server:

```powershell
npm run dev
```

API endpoints (base `/api`):

- `GET /api/products` - list all products
- `GET /api/products/:id` - product detail
- `POST /api/products` - create product
- `PUT /api/products/:id` - update product
- `DELETE /api/products/:id` - delete product
- `POST /api/order` - create order
- `GET /api/order` - list orders
- `POST /api/contact` - create contact message

Note: You requested PostgreSQL in the brief but also asked for Mongoose validation. This implementation uses MongoDB + Mongoose. If you prefer PostgreSQL (Postgres), I can convert to an Express + Postgres (knex/sequelize/typeorm) implementation instead.
