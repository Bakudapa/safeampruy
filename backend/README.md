# Safea Backend

Simple Node.js + Express backend using PostgreSQL (pg) — can be connected to Supabase — for Safea Cold-Pressed Juice.

Quick start

1. Copy `.env.example` to `.env` and set `DATABASE_URL` (or `SUPABASE_DB_URL`) and `PORT`.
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

Notes on Supabase & PostgreSQL
- Create a project in Supabase (https://app.supabase.com/) and copy the DB Connection string (Project → Settings → Database → Connection string). It will look like:
	`postgres://user:password@db.abcxyz.supabase.co:5432/postgres`
- Use the `postgres` connection string for server-side only. Set it in `.env` as `DATABASE_URL` (or `SUPABASE_DB_URL` if you prefer).
- The `seed/seed.js` file will create tables and seed sample products if they don't exist. To run the seed script:
```powershell
npm run db:seed
```
- If you're using Supabase, use a server-side credential (service role / postgres user) to allow DDL. Avoid using client-only keys in the server.
- If your Supabase project enforces SSL, the DB client in `config/db.js` includes `ssl: { rejectUnauthorized: false }` so a secure connection will succeed.

Important: For production, don't commit `.env` or service role keys — they are added to `.gitignore` in this repo.
