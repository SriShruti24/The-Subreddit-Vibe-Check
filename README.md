# The Subreddit Vibe Check

Pulls a subreddit's top 50 hot posts from Reddit, scores each title's sentiment, and
shows the results in a neo-brutalist dashboard (cream background, hard black shadows,
yellow/teal/coral sentiment colors).

## Stack

- `server/` — Express API (`GET /api/vibe/:subreddit`). Fetches Reddit's public hot
  listing directly and scores each title with the `sentiment` (AFINN-based) package.
  No Reddit account or API key required.
- `client/` — Vite + React + Tailwind CSS v4 frontend.

## Run locally

```
npm run install:all
npm run dev
```

This starts the API on `http://localhost:3001` and the frontend on
`http://localhost:5173` (Vite proxies `/api` requests to the server).

## Deploy (single service)

`npm run build` builds the React app into `client/dist`; `npm start` runs the Express
server, which serves both the API and the built frontend from one process on
`process.env.PORT`. On Render: Build Command `npm run build`, Start Command
`npm start`, no environment variables needed.

## Important note on Reddit's anti-bot filtering

Reddit's edge network blocks some hosting/datacenter IP ranges outright, returning an
HTML "403 Blocked" page instead of JSON. The server detects this (by checking the
response's `content-type`) and surfaces a clear error instead of misreporting it as a
private/nonexistent subreddit.

This is a known, IP-range-dependent restriction on Reddit's side, not a bug in this
app — whether it affects a given deployment depends on whether that host's IP range
is one Reddit's anti-bot system flags. It's worth testing after deploying, since a
different host (e.g. Render) may not hit the same block that a given local network or
sandboxed environment does.

Reddit's official OAuth API was considered as a more robust alternative, but as of
this writing Reddit has closed self-service developer app registration under a new
"Responsible Builder Policy" — creating a new OAuth app now requires a manual
approval request with no fixed turnaround, so it wasn't a viable option on a short
timeline. If that ever changes, the server-side fetch in `server/index.js` can be
swapped for an OAuth-authenticated call to `oauth.reddit.com` instead.
