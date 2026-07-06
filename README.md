# Attendance Dashboard

A production-quality Attendance Dashboard built with React (Vite) + plain CSS,
modeled after a reference HR/payroll "My Attendance" screen.

## Tech Stack
- React 18 (Vite)
- JavaScript (no TypeScript)
- Plain CSS (no UI frameworks)
- react-icons

## Getting Started

```bash
npm install
npm run dev
```

Then open the URL Vite prints (typically `http://localhost:5173`).

To build for production:

```bash
npm run build
npm run preview
```

## Project Structure

```
src/
├── assets/                 # static assets
├── components/
│   ├── Navbar/              # top blue bar: home link, company, timer, avatar
│   ├── Sidebar/              # left nav with search + expandable menus
│   ├── Breadcrumb/           # "Attendance > My Attendance"
│   ├── AttendanceHeader/     # page header wrapping Breadcrumb
│   ├── FilterBar/            # month/year dropdowns + Refresh button
│   ├── SearchBox/            # reusable search input
│   ├── SummaryCard/          # single status chip (ABS, DP, etc.)
│   ├── SummaryCards/         # row of SummaryCard, totals computed live
│   ├── AttendanceTable/      # sortable, sticky-header, scrollable table
│   ├── TableRow/             # single table row + status badges
│   └── Loader/                # spinner shown while (re)loading
├── data/
│   ├── attendanceData.js     # dummy attendance records + status metadata
│   └── menuData.js           # sidebar menu configuration
├── hooks/
│   └── useAttendanceData.js  # data-fetching hook (swap in a real API later)
├── utils/
│   └── attendanceUtils.js    # summary calculation, search, sort, formatting
├── pages/
│   └── Attendance/
│       └── AttendancePage.jsx # composes header, filters, cards, table
├── styles/
│   ├── reset.css             # minimal CSS reset
│   └── App.css                # app shell (navbar + sidebar + content) layout
├── App.jsx
├── App.css                    # global CSS variables & base typography
└── main.jsx
```

## Notes for Backend Integration

- Replace the dummy import in `src/hooks/useAttendanceData.js` with a real
  `fetch('/api/attendance?month=...&year=...')` call — the hook's public
  interface (`records`, `isLoading`, `error`, `refresh`) stays the same.
- Status codes and their colors live in `src/data/attendanceData.js`
  (`statusMeta`) — update this if your backend uses different codes.
