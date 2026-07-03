# TaskFlow Backend (Express + PostgreSQL via Neon)

## 1. Create your Neon database
1. Go to https://neon.tech and sign in / sign up (free tier is fine).
2. Create a new project, e.g. "taskflow".
3. On the project dashboard, open **Connection Details** and copy the
   **pooled** connection string (it looks like
   `postgresql://user:password@ep-xxxx-xxxx.region.aws.neon.tech/dbname?sslmode=require`).

## 2. Configure the backend
```bash
cd taskflow-backend
npm install
cp .env.example .env
```
Paste your Neon connection string into `.env` as `DATABASE_URL`.

## 3. Create the `tasks` table
```bash
npm run migrate
```
This runs `db/schema.sql` against your Neon database. Re-running it is
safe — it uses `CREATE TABLE IF NOT EXISTS`.

## 4. Start the API
```bash
npm run dev
```
Server runs at `http://localhost:4000`. Check it's alive:
```bash
curl http://localhost:4000/api/health
```

## Endpoints

| Method | Route                    | Body                                              | Description         |
|--------|--------------------------|----------------------------------------------------|----------------------|
| GET    | `/api/tasks`             | –                                                    | List all tasks       |
| POST   | `/api/tasks`              | `{ title, description, priority, dueDate }`         | Create a task         |
| PUT    | `/api/tasks/:id`          | `{ title, description, priority, completed }`       | Full update (edit)    |
| PATCH  | `/api/tasks/:id/toggle`   | –                                                    | Toggle completed      |
| DELETE | `/api/tasks/:id`          | –                                                    | Delete a task         |

Every task returned matches the shape your React components already use:
```json
{
  "id": 1,
  "title": "Finish backend",
  "description": "Wire up Neon",
  "priority": "high",
  "completed": false,
  "dueDate": "2026-07-03T12:00:00.000Z"
}
```

## Connecting the React frontend

Replace the local `useState`/handlers in `TaskWorkspace.jsx` with calls to
this API (see `src/api/tasks.js` if you asked Claude to wire it up), or point your
own fetch calls at `http://localhost:4000/api/tasks`. If your frontend runs
on a different port during dev, `cors()` is already open to all origins —
tighten it before deploying (set `origin: "https://yourdomain.com"`).

## Deploying
Any Node host works (Render, Railway, Fly.io, a VM). Just set the
`DATABASE_URL` env var there too — Neon works from anywhere since it's a
plain Postgres connection over the internet, no VPC needed.
