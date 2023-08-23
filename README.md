# Service Worker Lifecycle

## Features

- Manual SW install/activate without Workbox magic.
- Visible `waiting` worker when skipping auto `skipWaiting`.
- `postMessage` + `clients.claim` activation path.

## Stack

- See `package.json` for pinned versions.

## Scripts

Run `npm install && npm run build && npm run start`.

## Project Structure

- `package.json` — dependencies and npm scripts.
- `public/` — static assets.
