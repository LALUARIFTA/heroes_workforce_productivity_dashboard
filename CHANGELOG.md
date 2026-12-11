# Changelog

All notable changes to this project are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2026-12-11

### Added
- Initial public release of the **Heroes — Workforce & Productivity Dashboard** template.
- 10 navigation modules with accordion sub-menus: Dashboard, Time Tracking, Attendance, Employees, Projects, Tasks, Office Management, Leave & Holidays, Reports, Settings.
- Full CRUD engine (create, edit, delete, bulk actions) with slide-over detail drawer and confirmation dialogs.
- Reusable interactive table engine: search, filter, sort, pagination, and bulk selection.
- Global search, date-range picker, dashboard-wide filters, and a notification center.
- Live timer for time tracking; CSV export on all data tables.
- All data persists in browser `localStorage`, with a one-click reset to seed data.
- Self-hosted vendor libraries (Chart.js 4, Lucide icons) — no CDN required at runtime.
- Locally compiled Tailwind CSS (`npm run build:css`), replacing the Play CDN.
- GitHub Actions CI workflow and GitHub Pages deployment support.
