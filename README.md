# React + Vite Starter

> **A production-ready React boilerplate** with TypeScript, Tailwind CSS, Redux (with persist), and authentication out of the box. Clone, install, and start building—no backend required to try it.

---

## What is this?

A minimal but complete **starter template** for building React apps. It includes:

- **Modern stack** — React 19, Vite 7, TypeScript, Tailwind CSS  
- **State & persistence** — Redux Toolkit + Redux Persist (auth survives refresh)  
- **Auth flow** — Login, register, logout, and protected routes  
- **API-ready** — Axios client with auth interceptor; mock auth by default, plug in your API when ready  

Use it to skip project setup and jump straight into features.

---

## Tech stack

| Category   | Technology        |
| ---------- | ----------------- |
| Framework  | React 19 + TypeScript |
| Build      | Vite 7            |
| Styling    | Tailwind CSS      |
| State      | Redux Toolkit     |
| Persistence| Redux Persist     |
| Routing    | React Router      |
| HTTP       | Axios             |

---

## Quick start

**Prerequisites:** Node.js 18+ (LTS recommended)

```bash
# Clone the repo
git clone https://github.com/shahzaibkesrani1/A-production-ready-React-boilerplate.git
cd A-production-ready-React-boilerplate

# Install dependencies
npm install

# Start development server
npm run dev
```

Open **http://localhost:5173**. You can register or log in with any email/password (mock auth)—no backend needed.

---

## Available scripts

| Command           | Description              |
| ----------------- | ------------------------ |
| `npm run dev`     | Start dev server (HMR)   |
| `npm run build`   | Production build         |
| `npm run preview` | Preview production build |
| `npm run lint`    | Run ESLint               |

---

## Project structure

```
src/
├── components/       # Reusable UI & layout
│   ├── Layout.tsx         # App shell, nav, auth links
│   └── ProtectedRoute.tsx # Guard for authenticated routes
├── pages/
│   ├── Home.tsx
│   ├── Login.tsx
│   ├── Register.tsx
│   └── Dashboard.tsx      # Example protected page
├── store/
│   ├── index.ts           # Redux store + persist config
│   ├── hooks.ts           # useAppDispatch, useAppSelector
│   └── slices/
│       └── authSlice.ts   # Auth state & async thunks
├── services/
│   └── api.ts             # Axios instance + auth API (mock/real)
├── App.tsx                # Routes
├── main.tsx               # Provider, PersistGate, root
└── index.css              # Tailwind directives
```

---

## Authentication

- **Out of the box:** Login and register use a **mock API**—no backend. Any email/password works; state is stored in Redux and persisted to `localStorage`.
- **Protected routes:** Visiting `/dashboard` when not logged in redirects to `/login`.
- **Using your own backend:**  
  1. Copy `.env.example` to `.env` and set `VITE_API_URL` to your API base URL.  
  2. In `src/services/api.ts`, replace the mock implementations of `login`, `register`, and `getCurrentUser` with real API calls (e.g. `POST /auth/login`, `POST /auth/register`, `GET /auth/me`).

---

## Environment variables

| Variable        | Description                    | Required |
| --------------- | ------------------------------ | -------- |
| `VITE_API_URL`  | Base URL for your API          | No (mock auth used if unset) |

See `.env.example` in the repo.

---

## License

MIT. Use it for personal or commercial projects.
