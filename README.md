# WEB-Namariq

Front-end-only **Namariq Hotel Management Dashboard** — built with React + Vite. All data is hard-coded in JSON files (no backend, no database). This project is an example/demo and follows the same structural conventions as the Senior Project frontend.

---

## Tech Stack

| Layer    | Technology |
|----------|-----------|
| Framework | React 19 |
| Build    | Vite 7 |
| Routing  | React Router 7 |
| Charts   | Chart.js 4 + react-chartjs-2 |
| Excel    | xlsx (SheetJS) |
| Linting  | ESLint 9 |
| Styling  | Plain CSS (design tokens via CSS variables) |

---

## Project Structure

```
WEB-Namariq/
├── public/                          # Static assets (favicon, etc.)
├── src/
│   ├── assets/
│   │   └── logo.js                  # Base64 logo data URI
│   ├── data/                        # Hard-coded JSON datasets (no backend)
│   │   ├── auditData.json
│   │   ├── buildingData.json
│   │   ├── chartData.json
│   │   ├── occupancyData.json
│   │   ├── overviewData.json
│   │   └── summaryData.json
│   ├── components/                  # Feature-based components
│   │   ├── building/
│   │   │   ├── BuildingCard.jsx
│   │   │   ├── BuildingGrid.jsx
│   │   │   └── SummaryModal.jsx
│   │   ├── layout/
│   │   │   ├── Sidebar.jsx
│   │   │   └── Topbar.jsx
│   │   ├── nightaudit/
│   │   │   ├── AuditFilters.jsx
│   │   │   ├── AuditKpiGrid.jsx
│   │   │   └── RoomManagementTable.jsx
│   │   ├── occupancy/
│   │   │   ├── OccupancyFilters.jsx
│   │   │   └── OccupancyTable.jsx
│   │   ├── overview/
│   │   │   ├── FlowRow.jsx
│   │   │   ├── KpiGrid.jsx
│   │   │   └── OccupancyChart.jsx
│   │   └── ui/                      # Shared UI primitives
│   │       ├── Badge.jsx
│   │       ├── ExportButton.jsx
│   │       ├── Modal.jsx
│   │       ├── Pagination.jsx
│   │       └── SystemDate.jsx
│   ├── hooks/                       # Custom React hooks
│   │   ├── useFilteredAudit.js
│   │   └── useFilteredOccupancy.js
│   ├── pages/                       # Route-level pages
│   │   ├── BuildingPage.jsx
│   │   ├── NightAuditPage.jsx
│   │   ├── OccupancyPage.jsx
│   │   └── OverviewPage.jsx
│   ├── routes/
│   │   └── AppRoutes.jsx            # React Router config + nav items
│   ├── utils/
│   │   ├── categoryHelpers.js
│   │   └── exportToExcel.js
│   ├── App.jsx                      # Root layout (Sidebar + Topbar + Routes)
│   ├── main.jsx                     # React entry point
│   └── index.css                    # Global styles + design tokens
├── eslint.config.js
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

This mirrors the Senior Project frontend convention: feature-domain folders under `components/`, custom hooks isolated to `hooks/`, route-level views in `pages/`, and shared primitives in `components/ui/`.

---

## Pages

| Route          | Page              | Description |
|----------------|-------------------|-------------|
| `/overview`    | OverviewPage      | KPI cards, daily flow, 14/30-day/quarter occupancy chart |
| `/occupancy`   | OccupancyPage     | Filterable occupancy table by company + category |
| `/building`    | BuildingPage      | Per-building floor breakdown + summary modal |
| `/nightaudit`  | NightAuditPage    | Audit KPIs + Room Management table with In/Out + company filter |

---

## Design System

### Color Tokens (`:root` in `src/index.css`)

| Variable          | Value     | Used For |
|-------------------|-----------|----------|
| `--orange`        | `#E07B2A` | Primary accent, active nav, buttons |
| `--orange-light`  | `#F5A04A` | Button hover |
| `--orange-bg`     | `#FEF3E8` | Active nav background, filter pill |
| `--teal`          | `#2B6B74` | Avatar background |
| `--dark`          | `#1A1A1A` | Headings, primary text |
| `--text`          | `#3D3D3D` | Body text |
| `--muted`         | `#8A8A8A` | Secondary text, labels |
| `--border`        | `#EBEBEB` | Card and table borders |
| `--bg`            | `#F5F4F1` | Page background |
| `--white`         | `#FFFFFF` | Cards, sidebar, topbar |
| `--blue-accent`   | `#4B9EBB` | Secondary accent, WRK badge |
| `--green`         | `#22C55E` | Positive indicators |
| `--red`           | `#EF4444` | Negative/closed indicators |
| `--sidebar-w`     | `220px`   | Sidebar width |

### Fonts
- **DM Sans** (300, 400, 500, 600, 700) — all UI text
- **DM Mono** (400, 500) — room codes, ID numbers

---

## Data (JSON in `src/data/`)

All datasets are JSON files imported directly — no fetching, no API.

| File | Shape | Used By |
|------|-------|---------|
| `chartData.json`     | `{ "14": { labels, arrivals, departures }, "30": ..., "quarter": ... }` | OccupancyChart |
| `occupancyData.json` | `[{ room, name, rate, company, cat }]` | OccupancyPage |
| `auditData.json`     | `[{ room, name, id, company, rate, status }]` | NightAuditPage |
| `buildingData.json`  | `[{ name, capacity, oor, floors: [{ floor, pax, rooms, vacant }] }]` | BuildingGrid |
| `summaryData.json`   | `{ "<company>": { senior, junior, workers: [{ l, rooms, pax, vacant }] } }` | SummaryModal |
| `overviewData.json`  | `{ systemDate, kpis, flow, auditKpis }` | OverviewPage, NightAuditPage |

---

## Commands

```bash
npm install        # Install dependencies
npm run dev        # Start Vite dev server (default http://localhost:5173)
npm run build      # Production build to dist/
npm run preview    # Preview production build
npm run lint       # ESLint
```

---

## Key Conventions

- **Pages** are pure layout — they import feature components and pass data/hooks
- **Hooks** own state + filtering logic (e.g., `useFilteredOccupancy`, `useFilteredAudit`)
- **Components** are split by feature folder, with shared primitives in `ui/`
- **Data** lives in JSON files; no fetch/axios layer because there is no backend
- **Routing** is centralized in `src/routes/AppRoutes.jsx`, including the shared `NAV_ITEMS` list consumed by both Sidebar and Topbar

---

## Limitations (Same as Original)

- All data is hard-coded — no API or persistence
- Pagination buttons are visual only
- System date (`04/25/2026`) is hard-coded in `overviewData.json`
- Occupancy table only contains 9 sample rows
# Namariq
