# SwiftShip — Web Client

A polished React + TypeScript dashboard for the [SwiftShip logistics API](../swiftship-api).
Book shipments, dispatch a fleet, push tracking updates from the road, and let
anyone follow a parcel with a public tracking link.

Built with **React 19**, **Vite**, **React Router 7**, and **Tailwind CSS v4**.

## Features

- **Marketing landing page** with an inline public-tracking box
- **Auth** — login / register, JWT persisted to `localStorage`, plus one-click
  demo logins for each role
- **Role-aware app shell** — the sidebar and available actions adapt to whether
  you're an admin, dispatcher, driver or customer
- **Shipments** — filterable list scoped to your role; a rich detail view with a
  vertical tracking timeline and a horizontal lifecycle progress rail
- **Operations** — dispatchers assign a driver + vehicle; drivers and staff push
  status updates; the UI only offers legal next-states
- **Fleet management** — add vehicles, cycle their status
- **Public tracking** page — no login required, sensitive fields hidden
- **Design system** — Tailwind v4 `@theme` tokens (a teal-on-navy identity),
  reusable component classes, toasts, and a dependency-free inline icon set

## Getting started

The client expects the API running on `http://127.0.0.1:8000` (Vite proxies
`/api` there — see [`vite.config.ts`](./vite.config.ts)).

```bash
# 1) start the backend (in ../swiftship-api)
cd ../swiftship-api
source .venv/bin/activate
python -m scripts.seed      # demo users + a sample shipment
uvicorn app.main:app        # serves on :8000

# 2) start this client
npm install
npm run dev                 # http://localhost:5173
```

Then open the app and hit a **demo role** button on the login screen
(dispatcher / driver / customer) to jump straight in.

## Scripts

| Command | What it does |
| ------- | ------------ |
| `npm run dev` | Vite dev server with API proxy |
| `npm run build` | Type-check (`tsc -b`) + production build |
| `npm run preview` | Preview the production build |
| `npm run lint` | ESLint |

## Structure

```
src/
├── lib/            # api client, auth context, domain types, formatters
├── components/
│   ├── ui/         # Icon, Field, StatusBadge, Spinner, Toast
│   └── layout/     # AppShell (sidebar), ProtectedRoute
├── pages/          # Landing, Auth, Shipments, ShipmentDetail, NewShipment,
│                   #   Vehicles, Track, NotFound
├── App.tsx         # routes
├── main.tsx        # providers (Router, Toast, Auth)
└── index.css       # Tailwind v4 theme + component layer
```
