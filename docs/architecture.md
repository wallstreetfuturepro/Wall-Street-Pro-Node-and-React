## Wall Street Pro 2.0 Architecture

This project replaces the original Laravel/PHP stack with a modern JavaScript monorepo driven by Node.js and React. Everything lives in a single repository to simplify deployment.

### High-level layout

- `client/`: React + Vite single-page application responsible for all UI/UX flows (marketing site, trading dashboard, admin insights, P2P center, support, and settings).
- `server/`: Express API that exposes market data, orders, P2P listings, support tickets, notifications, and system settings. Business logic is organized under `controllers/`, `services/`, and `data/`.
- `docs/`: Additional project documentation (architecture, API references, etc.).

### Data flow

1. React bootstraps with hydrated data fetched via TanStack Query from `/api/**` endpoints.
2. Global application state (selected market, theme, notifications, feature flags) is managed with lightweight Zustand stores.
3. The Express API reads domain data from in-memory modules under `server/src/data/`. These modules can be replaced with persistent stores without changing controllers.
4. Services encapsulate computations such as generating synthetic candlesticks, matching orders, deriving risk metrics, and filtering tickets.

### Technology choices

- **React + Vite** for fast iteration, JSX-based layouts, and first-class TypeScript/ESM support (currently authored in modern JavaScript).
- **React Router** to mimic the original multipage experience while staying in SPA land.
- **TanStack Query** centralizes API calls, keeps caches hot, and simplifies loading/error UI.
- **Zustand** offers tiny yet powerful shared state for theme + layout without Redux overhead.
- **Express** remains the most portable HTTP framework for Node.js and mirrors the routing logic previously handled by Laravel.
- **Dotenv + Config modules** allow environment-based settings similar to the original `.env`.

### Migration strategy

1. Strip the old PHP/Laravel sources while preserving business concepts (markets, orders, wallets, support).
2. Model domain entities as JSON documents and seed them via the `server/src/data` modules.
3. Recreate key page templates (home, markets, trading, P2P, support, admin) as React routes, translating the prior Blade/HTML markup into reusable JSX components with Tailwind-esque utility styles implemented via CSS modules.
4. Replace Laravel controllers with Express controllers that sit on top of shared services. Each service exposes deterministic functions, easing the eventual switch to a database.
5. Document the new setup via `README.md` and this architecture guide so contributors can extend the system quickly.

### Next steps

- Swap the synthetic in-memory data sources for a persistent store (PostgreSQL, MongoDB, etc.).
- Connect to real-time feeds (websockets) for live order books and trades.
- Port over authentication + authorization (JWT/session) layers when the original requirements are clarified.


