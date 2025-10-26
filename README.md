# FoodApp

A simple full-stack food listing application with separate backend (Express + MongoDB) and frontend (React + Vite). This repository contains a backend API for user and food-partner authentication and food item management, and a React frontend that consumes those APIs.

## Table of contents
- Project structure
- Features
- Tech stack
- Prerequisites
- Environment variables
- Backend — install & run
- Frontend — install & run
- API overview
- Troubleshooting
- Next steps

## Project structure

```
FoodApp/
├─ backend/                # Express API + MongoDB
│  ├─ server.js
│  ├─ package.json
│  └─ src/
│     ├─ app.js
│     ├─ controllers/
│     ├─ db/
│     ├─ middlewares/
│     ├─ models/
│     └─ routes/
└─ frontend/               # React (Vite)
	 ├─ package.json
	 └─ src/
			 ├─ pages/
			 └─ routes/
```

## Features

- User authentication (register/login/logout)
- Food-partner authentication (register/login/logout)
- Protected endpoints for creating and listing food items
- Image/video upload support (ImageKit integration)

## Tech stack

- Backend: Node.js, Express, MongoDB (Mongoose), JSON Web Token (JWT), ImageKit, multer
- Frontend: React, Vite, React Router, Axios

## Prerequisites

- Node.js 18+ (or compatible)
- npm (comes with Node.js)
- MongoDB running locally or a remote MongoDB URI

## Environment variables

The backend reads configuration from `backend/.env`. The repository includes an example `.env` (if present). Key variables used in this project are:

- `JWT_SECRET` — secret used to sign JWTs.
- `MONGODB_URL` — MongoDB connection URI (e.g. `mongodb://localhost:27017/food-view`).
- `IMAGEKIT_PUBLIC_KEY` — ImageKit public key (used for uploads).
- `IMAGEKIT_PRIVATE_KEY` — ImageKit private key.
- `IMAGEKIT_URL_ENDPOINT` — ImageKit URL endpoint.

You can copy `backend/.env` (if an example exists) or create your own `backend/.env` file with at least:

```
JWT_SECRET=your_jwt_secret_here
MONGODB_URL=mongodb://localhost:27017/food-view
IMAGEKIT_PUBLIC_KEY=...
IMAGEKIT_PRIVATE_KEY=...
IMAGEKIT_URL_ENDPOINT=https://ik.imagekit.io/your_endpoint
```

## Backend — install & run

Open a terminal (PowerShell on Windows) and run:

```powershell
cd backend
npm install
# Start server
node server.js
# Or with nodemon (optional): npx nodemon server.js
```

Notes:
- The server script `backend/server.js` currently starts the app on port `3000` (see `server.js`). If you want to change the port, edit `server.js` or adapt `app.listen(...)` to use `process.env.PORT`.
- CORS in `src/app.js` is configured to permit `http://localhost:5173` (the Vite dev server).

## Frontend — install & run

Open a separate terminal and run:

```powershell
cd frontend
npm install
npm run dev
```

This will start the Vite dev server (by default at `http://localhost:5173`). The frontend expects the backend to be reachable at the origin used by the frontend (change the API base URL in the frontend if needed).

## API overview

Base path: `/api`

Auth routes (`/api/auth`)

- POST `/api/auth/user/register` — Register a new user
- POST `/api/auth/user/login` — Login user (returns auth token/cookie)
- GET `/api/auth/user/logout` — Logout user

- POST `/api/auth/food-partner/register` — Register as a food partner
- POST `/api/auth/food-partner/login` — Login food partner
- GET `/api/auth/food-partner/logout` — Logout food partner

Food routes (`/api/food`)

- POST `/api/food/` — Create a food item (protected; food partner only). This route accepts a `video` file field (uses `multer` memory storage).
- GET `/api/food/` — Get food items (protected; user access required).

Authentication

- The project uses JWT-based authentication. Tokens are validated by middleware in `src/middlewares/auth.middleware.js`.
- Cookies are parsed with `cookie-parser` and CORS is configured with `credentials: true` to allow authenticated requests from the frontend.

## Example requests (PowerShell / curl)

# Register user (JSON body)
```powershell
curl -Method Post -Uri http://localhost:3000/api/auth/user/register -Body (@{name='Alice'; email='alice@example.com'; password='password'} | ConvertTo-Json) -ContentType 'application/json'
```

# Login user
```powershell
curl -Method Post -Uri http://localhost:3000/api/auth/user/login -Body (@{email='alice@example.com'; password='password'} | ConvertTo-Json) -ContentType 'application/json' -SessionVariable session
```

# Create food (multipart/form-data) — example using curl (POSIX)
```bash
curl -X POST http://localhost:3000/api/food/ \
	-H "Authorization: Bearer <TOKEN>" \
	-F "title=My Food" \
	-F "description=Delicious" \
	-F "video=@/path/to/video.mp4"
```

Adjust headers to match how your login returns the token (cookie vs JSON token). The middleware expects tokens/cookies — check `src/middlewares/auth.middleware.js` if you encounter `Cannot read properties of undefined (reading 'token')` errors.

## Troubleshooting

- Cannot read properties of undefined (reading 'token') in `auth.middleware.js`:
	- Ensure requests include the Authorization header (`Bearer <token>`) or a cookie with the token depending on your auth implementation.
	- Check `backend/.env` and `JWT_SECRET` for mismatches.

- MongoDB connection issues:
	- Make sure the `MONGODB_URL` in `backend/.env` is correct and MongoDB is running.

## Next steps / Improvements

- Add `start`/`dev` scripts to `backend/package.json` (e.g. `"start": "node server.js"`).
- Add tests and a Postman collection or OpenAPI spec for easier API exploration.
- Move hard-coded port to `process.env.PORT` and add a `backend/.env.example` file.

---

If you want, I can also:

- Add a `backend/package.json` start script and a `nodemon` dev script.
- Create a small Postman collection or OpenAPI spec for the API.
- Fix the middleware token read error you originally reported (I can inspect and patch `src/middlewares/auth.middleware.js`).

Happy to continue with any of the above — tell me which one you want next.

