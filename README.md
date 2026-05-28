# ⚡ SuperHero Finder

A modern, fast, and fully responsive superhero discovery platform built with JAMstack principles. Search, explore, and save your favorite heroes from Marvel, DC, and beyond.

## 🚀 Live Demo

Deploy to Railway with one click — see [Deployment](#deployment) below.

---

## ✨ Features

- **Real-time search** with debounce optimization and search history
- **Netflix-style grid** with smooth hover animations
- **Hero Detail pages** — biography, appearance, aliases, power stats with animated bars
- **Publisher filters** — Marvel Comics, DC Comics, Others
- **Favorites system** — add/remove heroes, persisted in localStorage
- **Authentication** — register, login, logout with persistent sessions
- **Protected routes** — favorites page requires login
- **Dark/Light mode** toggle, persisted across sessions
- **Pagination** — 20 heroes per page with smart page controls
- **Lazy-loaded routes** — code splitting via React.lazy + Suspense
- **Skeleton loaders** and error states throughout
- **Fully responsive** — mobile-first design

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | React 19 + Vite 8 |
| Styling | TailwindCSS v4 |
| Routing | React Router DOM v6 |
| HTTP | Axios |
| State | Context API |
| Storage | localStorage |
| API | [Superhero API](https://akabab.github.io/superhero-api/api/all.json) |

---

## 📁 Project Structure

```
src/
├── assets/          # Static assets
├── components/      # Reusable UI components
│   ├── Navbar.jsx
│   ├── HeroCard.jsx
│   ├── SearchBar.jsx
│   ├── SearchHistory.jsx
│   ├── PublisherFilter.jsx
│   ├── Pagination.jsx
│   ├── FavoritesButton.jsx
│   ├── ThemeToggle.jsx
│   ├── ProtectedRoute.jsx
│   ├── LoginForm.jsx
│   ├── RegisterForm.jsx
│   ├── Loader.jsx
│   ├── ErrorMessage.jsx
│   └── EmptyState.jsx
├── context/         # Global state (Context API)
│   ├── AuthContext.jsx
│   ├── FavoritesContext.jsx
│   ├── SearchContext.jsx
│   └── ThemeContext.jsx
├── hooks/           # Custom React hooks
│   ├── useHeroes.js
│   ├── useDebounce.js
│   ├── useFilteredHeroes.js
│   └── usePagination.js
├── pages/           # Route-level page components
│   ├── Home.jsx
│   ├── HeroDetail.jsx
│   ├── SearchResults.jsx
│   ├── Favorites.jsx
│   ├── Login.jsx
│   ├── Register.jsx
│   └── NotFound.jsx
├── router/
│   └── AppRouter.jsx  # Lazy-loaded routes
├── services/
│   └── api.js         # Axios instance + API functions
└── utils/
    ├── helpers.js     # Pure utility functions
    └── localStorage.js # Storage abstraction layer
```

---

## 🏃 Getting Started

### Prerequisites

- Node.js 18+
- npm 9+

### Install & Run

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

---

## 🔐 Authentication

Authentication is simulated client-side using localStorage (demo purposes). Users are stored in `superhero_users` and sessions in `superhero_auth`.

> **Note:** This is a frontend-only demo. For production, replace with a real backend auth service (JWT, OAuth, etc.).

---

## 🌐 API

All hero data comes from the public [Superhero API](https://akabab.github.io/superhero-api/):

- `GET /all.json` — fetch all heroes (cached in memory after first load)
- `GET /id/{id}.json` — fetch single hero by ID

---

## 🚢 Deployment

### Railway

1. Push to GitHub
2. Create a new Railway project → **Deploy from GitHub repo**
3. Railway auto-detects Vite — set build command: `npm run build`, output: `dist`
4. Done ✅

### Environment Variables

No environment variables required for the default public API. Add a `.env` file for custom configurations:

```env
VITE_API_BASE_URL=https://akabab.github.io/superhero-api/api
```

---

## 📄 License

MIT
