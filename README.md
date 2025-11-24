# Safea Cold-Pressed Juice Website

Modern React + Vite landing site for Safea Cold-Pressed Juice. The experience focuses on a clean, fresh visual language with a hero-led homepage, best seller showcase that pulls data from the backend, menu exploration, brand story, contact details, and an order form.

## Tech Stack

- React 18 + Vite
- TypeScript
- Tailwind CSS
- React Router v6
- Axios + API service helpers
- Framer Motion (light animations)

## Structure

```
safea-app/
├─ src/
│  ├─ assets/         # hero/team images (remote references)
│  ├─ components/     # Navbar, Footer, ProductCard, etc
│  ├─ data/           # mock products/testimonials fallback
│  ├─ pages/          # Home, Menu, About, Contact, Order
│  └─ services/       # Axios client + API helpers
```

## Getting Started

```bash
cd safea-app
npm install
npm run dev
```

The dev server runs on `http://localhost:5173`.

## Configuration

Create a `.env` file (optional) to point Axios to the real backend:

```
VITE_API_URL=https://api.safea.id
```

Endpoints the UI expects:

- `GET /products` → full menu (with optional `search`, `category`)
- `GET /products/best-seller` (optional; otherwise filtered locally)
- `POST /contact`
- `POST /order`

The UI gracefully falls back to mock data if the backend isn’t available, so it’s safe to preview in isolation.
