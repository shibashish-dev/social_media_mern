# social_media_mern

This repository contains a simple social media application with a Node/Express + MongoDB backend and a React + Vite frontend.

Folders
- `backend/` — Express server, API routes, services, and storage for uploaded files.
- `frontend/` — React app built with Vite and Tailwind.

This README explains how to set up and run both parts locally.

## Prerequisites

- Node.js (v18+ recommended)
- pnpm (recommended, the projects include `pnpm-lock.yaml`), or npm/yarn
- MongoDB (local or remote connection string)

## Environment variables

Create a `.env` file in the `backend/` folder (do not commit it). The app reads these env vars:

- `MONGODB_URL` — MongoDB connection URI (required).
- `JWT_SECRET_KEY` — Secret key used to sign JWT tokens (required).
- `CLIENT_URL` — Frontend origin used for CORS (optional, default: `http://localhost:5173`).
- `PORT` — Backend port (optional, default: `3000`).
- `BASE_URL` — Public base URL used to build uploaded media URLs (optional, default infers from env). Example: `http://localhost:3000`.
- `STREAM_API_KEY` — (optional) Stream Chat API key for chat integration.
- `STREAM_API_SECRET` — (optional) Stream Chat API secret used on the server.

Example `backend/.env.example` (commit this file if you want to provide an example):

MONGODB_URL="mongodb://localhost:27017/social_media_mern"
JWT_SECRET_KEY="supersecretkey"
CLIENT_URL="http://localhost:5173"
PORT=3000
BASE_URL="http://localhost:3000"
# Optional Stream Chat credentials
STREAM_API_KEY="your_stream_api_key"
STREAM_API_SECRET="your_stream_api_secret"

## Backend — setup & run

1. Open a terminal and install dependencies:

```bash
cd backend
pnpm install
```

2. Create a `.env` file in `backend/` (see example above). Do not commit this file.

3. Start the backend in development mode (uses `nodemon`):

```bash
pnpm dev
```

The server runs on `http://localhost:3000` by default and exposes APIs under `/api/*`. Uploaded files are served from `/uploads/*` which maps to `backend/storage/upload/` on disk.

Notes about storage
- Uploaded files are saved to `backend/storage/upload/<folder>` by the app. This folder is ignored in the repository `.gitignore` to avoid committing uploaded media.

## Frontend — setup & run

1. Open a terminal and install dependencies:

```bash
cd frontend
pnpm install
```

2. Start the frontend dev server (Vite):

```bash
pnpm dev
```

The frontend runs on `http://localhost:5173` by default. Make sure `CLIENT_URL` in your backend env matches this origin for CORS and cookie support.

## Quick local verification

1. Start MongoDB (if running locally).
2. Start the backend: `cd backend && pnpm dev`.
3. Start the frontend: `cd frontend && pnpm dev`.
4. In the frontend UI, try signing up a new user. Confirm the backend logs show registration and that the user created in MongoDB.
5. Upload a small image from the UI (profile or post). Confirm the file appears under `backend/storage/upload/<folder>` and is accessible via `http://localhost:3000/uploads/<folder>/<filename>`.

## Tests & Linting

- Frontend has a lint script: `pnpm lint` (run from the `frontend/` folder).

## Useful notes

- Do not commit secrets. The repository-level `.gitignore` excludes all `*.env` files but allows example files like `.env.example`.
- If you run the backend on a different port or host (or behind a reverse proxy), update `BASE_URL` and `CLIENT_URL` accordingly.

## Next steps / TODOs

- Add `backend/.env.example` to the repo with placeholder values.
- Add scripts to the repo root to bootstrap both frontend and backend at once (e.g., a `concurrently` script or a makefile).

---

If you'd like, I can add `backend/.env.example` and a top-level `pnpm` script to run both services in parallel.
