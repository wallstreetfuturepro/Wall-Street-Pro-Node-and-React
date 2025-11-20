## Wall Street Pro – Node.js + React

The legacy Laravel/PHP stack has been fully replaced with a modern JavaScript monorepo. The new codebase contains an Express API (`server/`) and a React + Vite frontend (`client/`) that replicate the multi-asset “Wall Street Pro” experience in JSX and Node.js.

### Project layout

```
.
├── client/        # React SPA (Vite, React Router, TanStack Query, Zustand)
├── server/        # Express API with modular services/controllers
├── docs/          # Architecture notes and additional documentation
└── package.json   # Workspace scripts to run both apps
```

### Features

- Live market board, order book, trades feed, and dashboard widgets rendered in React components.
- P2P liquidity desk with listing form and React Query mutations.
- Support center + system notifications mirroring the old Blade templates.
- Feature flag + audit-log views for admin workflows.
- Node.js API that exposes `/api/markets`, `/api/p2p`, `/api/support`, and `/api/system` routes with modular services replacing the original PHP controllers.

### Prerequisites

- Node.js 18+
- npm 10+

### Environment configuration

```
cp client/.env.example client/.env
cp server/.env.example server/.env
```

Adjust `VITE_API_BASE_URL`, `PORT`, and `CLIENT_ORIGIN` as needed.

### Install dependencies

```bash
npm install
npm install --workspace client
npm install --workspace server
```

(The root install wires up shared dev tooling; workspace installs are only required if you skipped `npm install` at the root.)

### Available scripts

```bash
npm run dev         # start client (Vite) + server (Express) concurrently
npm run dev:client  # run only the React app
npm run dev:server  # run only the API with nodemon
npm run build       # build the React app for production
npm start           # run the Express API (after building client separately)
```

### React app highlights

- Clean component hierarchy under `src/components` and `src/pages`.
- Hooks (`src/hooks`) encapsulate API access via Axios + TanStack Query with graceful fallbacks for offline data.
- Zustand store toggles theming, replacing the old Blade layout logic.
- All legacy HTML/Blade markup lives on as JSX-based sections inside the new pages.

### Express API highlights

- `src/data` seeds in-memory market, P2P, and support datasets.
- `src/services` centralize business rules to make future database swaps easy.
- `src/controllers` + `src/routes` define RESTful endpoints that replace the previous PHP controllers.
- Unified JSON helpers under `src/utils/httpResponses.js`.

### Testing & linting

- Frontend linting: `npm run lint --workspace client`
- (Server linting placeholder is included; hook up ESLint/TypeScript as needed.)

### Deployment

1. Build the client: `npm run build`
2. Serve the static assets with any CDN/web host.
3. Deploy the Node.js API (e.g., PM2, Docker, serverless) and ensure `VITE_API_BASE_URL` points to the deployed endpoint.

Refer to `docs/architecture.md` for deeper implementation notes and migration guidance. Upload this repository directly to GitHub once the new stack is validated.
