# Synthesia – Full-stack music app

Full app with **backend** (Node.js, Express, MongoDB) and **frontend** (React, Redux Toolkit, Vite).

## Prerequisites

- **Node.js** 18+
- **MongoDB** running locally (e.g. `mongodb://127.0.0.1:27017`) or set `MONGODB_URI` in backend `.env`

## Backend

```bash
cd backend
npm install
cp .env.example .env   # edit .env if needed (MONGODB_URI, JWT_SECRET)
node server.js
```

- API: `http://localhost:5000`
- Health: `GET /api/health`

### Seed DB (songs + playlists)

```bash
cd backend
npm run seed
```

### Auth API

- `POST /api/auth/signup` – body: `{ name, email, password }`
- `POST /api/auth/login` – body: `{ email, password }`
- `GET /api/auth/me` – header: `Authorization: Bearer <token>`
- `POST /api/auth/forgot-password` – body: `{ email }`
- `PUT /api/auth/reset-password/:token` – body: `{ password }`

### Other API

- `GET /api/songs?search=` – list songs (optional search)
- `GET /api/songs/:id` – one song
- `GET /api/playlists` – list playlists
- `PUT /api/users/profile` – (protected) update profile
- `POST /api/users/favourites` – (protected) body: `{ songId }` – toggle favourite

## Frontend

```bash
cd frontend
npm install
npm run dev
```

- App: `http://localhost:5173`
- Vite proxy forwards `/api` to `http://localhost:5000`

## Features

- **Songs:** Loaded from the **iTunes Search API** (public, no API key). Search returns real tracks with 30-second preview playback.
- **Auth:** Signup, Login, Logout, Forgot password, Reset password (by token), persisted token
- **Playlists:** Categories on Home from backend (or default list if backend is down)
- **Player:** Current song, play/pause, prev/next, seek, volume, mute, shuffle, repeat, speed
- **Favourites:** (when logged in) like from player; Favourite view shows liked songs
- **UI:** Dark theme, sidebar (Home, Search, Favourite), modal auth, bottom player bar

## Project layout

- `backend/` – Express server, MongoDB models (User, Song, Playlist), auth & user/song/playlist routes
- `frontend/` – Vite + React, Redux (auth, songs, player), auth modals, song list, audio bar
