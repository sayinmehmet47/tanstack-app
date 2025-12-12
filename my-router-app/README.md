# TanStack Full-Stack Demo

A modern full-stack application demonstrating the TanStack ecosystem with PostgreSQL.

## Tech Stack

| Layer      | Technology                             |
|------------|----------------------------------------|
| Frontend   | TanStack Router, Query, Form, Store    |
| Backend    | Hono                                   |
| ORM        | Drizzle                                |
| Database   | PostgreSQL                             |

## Quick Start

```bash
# 1. Start PostgreSQL
docker compose up -d

# 2. Run both frontend & backend
npm run dev:all
```

- Frontend: http://localhost:3001
- API: http://localhost:3000

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start frontend (port 3001) |
| `npm run dev:server` | Start API server (port 3000) |
| `npm run dev:all` | Start both concurrently |
| `npm run db:studio` | Open Drizzle Studio |
| `npm run db:push` | Push schema to database |

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/posts?page=1&limit=10` | List posts (paginated) |
| GET | `/api/posts/:id` | Get single post |
| POST | `/api/posts` | Create post |
| PUT | `/api/posts/:id` | Update post |
| DELETE | `/api/posts/:id` | Delete post |

## Features

- **Routing**: File-based, type-safe navigation with search params
- **Data Fetching**: Loaders with `loaderDeps` for reactive fetching
- **Mutations**: Create, update, delete with optimistic updates
- **Forms**: TanStack Form with real-time validation
- **State**: Client state (theme, favorites) with TanStack Store
- **UI**: Dark mode toggle, favorites system, pagination

## Project Structure

```
├── src/
│   ├── routes/           # File-based routes
│   │   ├── __root.tsx    # Root layout
│   │   ├── index.tsx     # Home page
│   │   ├── about.tsx     # About page
│   │   └── posts/
│   │       ├── index.tsx     # Posts list
│   │       └── $postId.tsx   # Post detail
│   ├── api.ts            # API client
│   └── store.ts          # TanStack Store
├── server/
│   └── index.ts          # Hono API server
├── db/
│   ├── schema.ts         # Drizzle schema
│   ├── index.ts          # Database client
│   └── init.sql          # Seed data
├── docker-compose.yml    # PostgreSQL container
└── drizzle.config.ts     # Drizzle config
```

## Environment Variables

```env
DATABASE_URL=postgres://postgres:postgres@localhost:5432/tanstack_app
```
