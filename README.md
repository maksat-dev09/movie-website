# CineVault — Premium Movie Discovery App

A portfolio-grade movie website built with **React 19**, **Vite**, and the **TMDB API**. Features glassmorphism UI, dark/light themes, favorites, shopping basket, live search, and smooth Framer Motion animations.

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite)
![TMDB](https://img.shields.io/badge/API-TMDB-01B4E4)

## Features

- **Home** — Hero banner, Trending, Popular, Top Rated, Upcoming sections
- **Search** — Debounced live search with infinite scroll
- **Movie Details** — Backdrop, cast, trailer, similar movies, stats
- **Basket** — Add/remove, quantity controls, localStorage persistence
- **Favorites** — Heart toggle with localStorage persistence
- **Theme Switcher** — Light/dark mode with smooth transitions
- **Responsive** — Mobile-first design for all screen sizes
- **Animations** — Framer Motion page transitions, hover effects, skeleton loading

## Tech Stack

| Category | Technology |
|----------|-----------|
| Framework | React 19 |
| Build Tool | Vite 8 |
| Routing | React Router DOM 7 |
| HTTP Client | Axios |
| Animations | Framer Motion |
| Styling | SCSS Modules |
| State | Context API |
| Storage | LocalStorage |

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 18 or higher
- A free [TMDB API key](https://www.themoviedb.org/settings/api)

### Installation

```bash
# Clone or navigate to the project
cd movie-website

# Install dependencies
npm install
```

No `.env` file or API key is required — the app runs with built-in demo movies out of the box.

### Optional: Live TMDB Data

To use real-time data from TMDB instead of demo catalog:

```bash
cp .env.example .env
```

Add your free key from [themoviedb.org/settings/api](https://www.themoviedb.org/settings/api):

```env
VITE_TMDB_API_KEY=your_actual_api_key_here
```

### Development

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Production Build

```bash
npm run build
npm run preview
```

### Lint

```bash
npm run lint
```

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── BasketItem/
│   ├── Button/
│   ├── ConfirmModal/
│   ├── EmptyState/
│   ├── ErrorState/
│   ├── Footer/
│   ├── HeroBanner/
│   ├── Layout/
│   ├── Loader/
│   ├── Modal/
│   ├── MovieCard/
│   ├── MovieSection/
│   ├── Navbar/
│   ├── ScrollToTop/
│   ├── SearchBar/
│   ├── Skeleton/
│   ├── ThemeSwitcher/
│   └── Toast/
├── context/             # Global state (Theme, Basket, Favorites, Toast)
├── hooks/               # Custom hooks (debounce, infinite scroll, online status)
├── pages/               # Route pages
│   ├── Basket/
│   ├── Favorites/
│   ├── Home/
│   ├── MovieDetails/
│   ├── NotFound/
│   └── Search/
├── services/            # TMDB API client
├── utils/               # Helpers (storage, formatting)
├── constants/           # App constants
└── styles/              # Global SCSS and design tokens
```

## Local Storage Keys

| Key | Data |
|-----|------|
| `cinevault_theme` | `"light"` or `"dark"` |
| `cinevault_basket` | Array of basket items |
| `cinevault_favorites` | Array of favorite movies |

## API Usage

This project uses the [TMDB API](https://www.themoviedb.org/documentation/api). Endpoints used:

- `/trending/movie/week`
- `/movie/popular`
- `/movie/top_rated`
- `/movie/upcoming`
- `/movie/{id}` (with videos, credits, similar)
- `/search/movie`

## License

This project is for educational and portfolio purposes. Movie data provided by [TMDB](https://www.themoviedb.org/).

This product uses the TMDB API but is not endorsed or certified by TMDB.
