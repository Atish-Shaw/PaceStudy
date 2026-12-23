# PaceStudy

A study-session tracker. Start a timer, tag it with a subject, and see how much you actually studied today, this week, and against your goals.

**Live demo:** (https://pacestudy-murex.vercel.app/)
&nbsp;·&nbsp; the backend runs on a free tier, so the first request after a quiet period can take up to a minute to wake up.

<!-- Add 3-4 screenshots in docs/screenshots/ and uncomment:
![Dashboard](docs/screenshots/dashboard.png)
![Sessions](docs/screenshots/sessions.png)
![Goals](docs/screenshots/goals.png)
-->

## Features

- **Auth:** sign up, log in and log out with httpOnly session cookies. Sessions are stored in PostgreSQL.
- **Live study timer:** start and stop a session. The timer survives page refreshes because the running session lives in the database. Only one session can run per user at a time.
- **Subjects with colors:** create, rename, recolor and delete subjects. Each subject's color shows up on the dashboard, the dropdown and the session history.
- **Today's summary:** total time studied today, sessions today, and a per-subject split. Time is calculated in the user's own time zone, and a session that crosses midnight only counts its part from today.
- **Session history:** every finished session, newest first, grouped by day, with subject filter and "load more" pagination.
- **Goals:** one daily and one weekly study target (entered in hours) with a progress bar that fills as you study.

## Tech stack

| Layer | Tools |
| --- | --- |
| Frontend | React 19, Vite, React Router, Tailwind CSS 4, lucide-react |
| Backend | Node.js, Express 5, `pg`, bcrypt, express-session, connect-pg-simple |
| Database | PostgreSQL (Neon) with plain SQL migrations |
| Hosting | Vercel (frontend), Render (backend), Neon (database) |

## Design notes

- **One running session per user** is enforced by the database itself (a unique index), not just by the UI. If two tabs press start at once, the second gets a clean "already running" response and syncs.
- **Server totals + live session on the client.** The server returns totals for finished sessions, and the client adds the running session on top, so numbers update every second without polling.
- **Time zones:** the client sends the start of its day and week as timestamps, and the server clips session durations to that window in SQL, so "today" and "this week" are correct for any user.
- **Goals use an upsert** (`INSERT ... ON CONFLICT DO UPDATE`) against a `UNIQUE (user_id, period)` constraint, so a user can never have two daily goals.
- **Migrations** are numbered `.sql` files applied in order by a small runner (`npm run mig`) that records what has been applied.

## API

All routes except register and login require a logged-in session.

| Method | Route | Purpose |
| --- | --- | --- |
| POST | `/auth/register` | Create an account |
| POST | `/auth/login` | Log in |
| GET | `/auth/me` | Current user |
| POST | `/auth/logout` | Log out |
| GET / POST | `/subjects` | List / create subjects |
| PATCH / DELETE | `/subjects/:id` | Rename or recolor / delete a subject |
| POST | `/sessions` | Start a session |
| PATCH | `/sessions/stop` | Stop the running session |
| GET | `/sessions/current` | The running session, if any |
| GET | `/sessions/today?from=ISO` | Today's totals and per-subject split |
| GET | `/sessions/allsession?page=&limit=` | Paginated session history |
| GET | `/goals?dayFrom=ISO&weekFrom=ISO` | Daily and weekly goals with progress |
| PUT / DELETE | `/goals/:period` | Set or change / remove a goal (`daily` or `weekly`) |

## Run it locally

You need Node.js 20+ and a PostgreSQL database (a free Neon project works).

```bash
git clone https://github.com/Atish-Shaw/PaceStudy.git
cd YOUR-REPO
```

**Backend**

```bash
cd backend
npm install
cp .env.example .env     # then fill in the values below
npm run mig              # create the tables
npm run dev              # http://localhost:3000
```

**Frontend** (in a second terminal)

```bash
cd frontend
npm install
cp .env.example .env
npm run dev              # http://localhost:5173
```

### Environment variables

| File | Variable | Example |
| --- | --- | --- |
| `backend/.env` | `DATABASE_URL` | `postgresql://user:password@host/dbname?sslmode=require` |
| `backend/.env` | `SESSION_SECRET` | a long random string |
| `backend/.env` | `FRONTEND_URL` | `http://localhost:5173` |
| `frontend/.env` | `VITE_API_URL` | `http://localhost:3000` |

`.env` files are git-ignored. Only the `.env.example` templates are committed.

## Project structure

```
backend/
  migrations/        numbered SQL files
  src/
    config/          database pool
    controller/      auth, subjects, sessions, goals
    middleware/      requireAuth
    routes/          one router per resource
    app.js           server setup
    migrate.js       migration runner
frontend/
  src/
    components/      shared UI (navbar, color picker, protected route)
    hooks/           useStudySession, useSessionHistory, useAuth
    pages/           Dashboard, Subjects, Sessions, Goals, Login, Signup
    services/        API calls
```

## Roadmap

- Progress page with a 7-day chart and study streak
- Notes on a session after stopping the timer
