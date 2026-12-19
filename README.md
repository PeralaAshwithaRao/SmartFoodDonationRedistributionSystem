# KindKart – Smart Food Donation & Redistribution System

A responsive React/Vite frontend prototype with donor, NGO, volunteer and admin workspaces. It includes sample data, freshness indicators, a multi-step donation form, allocation UI, map views, analytics and a mock REST + Socket.IO server.

## Requirements
- Node.js 18.18+ (Node 20 LTS recommended)
- npm
- VS Code (recommended)

## Run the frontend
Open this folder in VS Code, then run:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (normally http://localhost:5173).

## Run the mock API and Socket.IO server
Open a second terminal in this folder:

```bash
npm run server
```

The mock server runs at `http://localhost:4000` and provides:
- `GET /api/v1/health`
- `GET /api/v1/donations`
- `POST /api/v1/donations`
- `PATCH /api/v1/donations/:id/status`
- Socket.IO events: `donation:created`, `donation:updated`, `volunteer:location`, `demo:heartbeat`

The Vite UI is currently designed to remain usable with local mock data. Connect the API client in `src/api.js` to the mock server or your backend when ready. For a local integration, add a Vite proxy for `/api` to `http://localhost:4000`.

## Demo login
1. Select **Get started** or **Log in**.
2. Register with any email and a password of at least 6 characters.
3. Choose Donor, NGO or Volunteer. The demo stores a local demo session.
4. Explore the workspace using the sidebar.

## Project structure

```text
SmartFoodDonation_React/
├── mock-server/
│   └── server.js
├── src/
│   ├── App.jsx
│   ├── api.js
│   ├── components.jsx
│   ├── data.js
│   ├── main.jsx
│   ├── store.js
│   └── styles.css
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
└── vite.config.js
```

## Feature status

### Included in this prototype
- Landing page with impact counters, steps, testimonials and map
- Demo login/register with role selection and NGO document upload field
- Role-aware demo account display and protected workspace
- Donor donation list and three-step post-donation UI
- Food freshness badges and live countdown display
- Auto/manual NGO allocation interface with remaining quantity validation
- NGO offer queue with accept/reject demo interactions and capacity slider
- Volunteer task status buttons and delivery details
- Leaflet map views and tracking timeline
- Impact dashboard and lightweight chart
- Admin overview and NGO review queue mock interactions
- Dark-mode toggle, responsive layout and reduced-motion support

### Integration work still required for production
- Replace demo authentication with secure backend sessions / JWT refresh flow.
- Persist donations, allocation changes, NGO decisions and receipt confirmation through REST endpoints.
- Connect the Socket.IO client to the real server and subscribe to per-donation rooms.
- Add robust React Hook Form + Zod schemas and server-side validation.
- Implement actual GPS permission handling, 5-second location publishing, consent and background limitations.
- Add route geometry/ETA service, NGO verification file storage and real analytics endpoints.
- Add PWA manifest, service worker, offline form queue and conflict resolution.
- Add tests, error boundaries, audit logging, rate limits and role authorization on the server.

## Important notes
- The UI uses illustrative Hyderabad map points and sample donation records. They are not live locations.
- Browser geolocation must only be enabled with the volunteer's explicit permission and over HTTPS (localhost is also allowed for development).
- Never store passwords in localStorage. The demo login is only for UI preview.
- NGO document uploads are currently a frontend field; secure upload validation and storage must be implemented by the backend.
