# Technical Interview

Barebones starter using:

- **TypeScript**
- **React** (Vite)
- **Hono** (Node.js runtime)

ESLint and Prettier are pre-configured.

## Getting started

```sh
npm install
```

## Commands

| Command              | Description                                            |
| -------------------- | ------------------------------------------------------ |
| `npm run dev`        | Start the app (Vite on `:5173` + Hono API on `:3001`). |
| `npm run build`      | Type-check and build the frontend for production.      |
| `npm run preview`    | Preview the production build.                          |
| `npm run lint`       | Run ESLint.                                            |
| `npm run format`     | Format files with Prettier.                            |
| `npm run type-check` | Run TypeScript without emitting.                       |

## Project structure

```
src/         React frontend
server/      Hono API
vite.config  Vite config (proxies /api -> :3001)
```
