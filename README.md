<h1 align="center">
  <img src="assets/img/favicon.svg" alt="" width="36" />
  <br/>
  Heroes — Workforce & Productivity Dashboard
</h1>

<p align="center">Dibuat oleh <a href="https://github.com/LALUARIFTA">Lalu Arif Trasna Ashari</a> · <a href="https://porto.laluarif.site/">Portofolio</a></p>

<p align="center">
  A free, open-source <strong>workforce & productivity dashboard template</strong>.
  Time tracking, attendance, employees, projects, tasks, leave management, office
  resources, and reports — all in one responsive admin UI.
</p>

<p align="center">
  <a href="https://laluarifta.github.io/heroes_workforce_productivity_dashboard/"><strong>🚀 Live Demo</strong></a>
  &nbsp;·&nbsp;
  <a href="#features">Features</a>
  &nbsp;·&nbsp;
  <a href="#quick-start">Quick Start</a>
  &nbsp;·&nbsp;
  <a href="docs/CUSTOMIZATION.md">Customization</a>
  &nbsp;·&nbsp;
  <a href="docs/DEPLOYMENT.md">Deployment</a>
</p>

<p align="center">
  <img src="https://img.shields.io/github/license/LALUARIFTA/heroes_workforce_productivity_dashboard" alt="License" />
  <img src="https://img.shields.io/github/languages/top/LALUARIFTA/heroes_workforce_productivity_dashboard" alt="Top language" />
  <img src="https://img.shields.io/github/actions/workflow/status/LALUARIFTA/heroes_workforce_productivity_dashboard/ci.yml" alt="CI status" />
</p>

<p align="center">
  <img src="assets/img/preview.png" alt="Heroes — Workforce & Productivity Dashboard preview" width="100%" />
</p>

## ✨ Features

- **10 navigation modules** with accordion sub-menus — no empty pages.
- **Full CRUD engine** — create, edit, delete, and bulk actions, with a slide-over
  detail drawer and confirmation dialogs.
- **Reusable table engine** — search, filter, sort, pagination, and bulk selection
  on every data table.
- **Global search**, date-range picker, dashboard-wide filters, and a notification
  center.
- **Live timer** for time tracking and **CSV export** on all tables.
- **Persistent data** via `localStorage`, with one-click reset to seed data.
- **Self-hosted vendors** (Chart.js 4, Lucide icons) — no CDN at runtime.
- **Locally compiled Tailwind CSS** — no Play CDN, production-ready output.
- **Fully responsive** — collapsible sidebar, mobile drawer, and adaptive grids.
- **Accessible** — semantic markup, ARIA labels, and keyboard-friendly modals.

## 🧰 Tech Stack

| Layer     | Technology                                              |
| --------- | ------------------------------------------------------- |
| Markup    | HTML5                                                    |
| Styling   | Tailwind CSS 3 (compiled locally)                        |
| Charts    | Chart.js 4                                               |
| Icons     | Lucide (self-hosted)                                     |
| Logic     | Vanilla JavaScript (modular, no framework)               |
| Data      | Browser `localStorage`                                   |

## 📁 Project Structure

```
heroes_workforce_productivity_dashboard/
├── .github/
│   └── workflows/
│       └── ci.yml                 # CI: compiles Tailwind CSS on push/PR
├── assets/
│   ├── css/
│   │   ├── tailwind.css           # source (edit classes here)
│   │   └── styles.css             # compiled output (committed)
│   ├── img/
│   │   ├── favicon.svg
│   │   └── preview.png
│   ├── js/
│   │   ├── utils.js               # escape, toasts, helpers
│   │   ├── data.js                # seed data + localStorage state
│   │   ├── navigation.js          # sidebar & routing
│   │   ├── topbar.js              # search, filters, notifications
│   │   ├── tables.js              # metrics + reusable table engine
│   │   ├── dashboard.js           # dashboard bento grid & charts
│   │   ├── views.js               # all sub-menu views
│   │   ├── crud.js                # CRUD modals, drawer, CSV export
│   │   └── main.js                # bootstrapping
│   └── vendor/
│       ├── chart.umd.min.js
│       └── lucide.min.js
├── docs/
│   ├── CUSTOMIZATION.md
│   └── DEPLOYMENT.md
├── index.html
├── tailwind.config.js
├── package.json
├── CHANGELOG.md
└── LICENSE
```

## 🚀 Quick Start

```bash
# clone
git clone https://github.com/LALUARIFTA/heroes_workforce_productivity_dashboard.git
cd heroes_workforce_productivity_dashboard

# install (Tailwind CLI only)
npm install

# serve locally
npm start          # -> http://localhost:3000
```

No server needed — you can also open `index.html` directly.

### Rebuilding CSS after edits

```bash
npm run build:css   # one-shot, minified
npm run watch:css   # watch mode
```

## 🎨 Customization & Deployment

- **Customization** — seed data, branding, colors, navigation, and new CRUD
  entities: see [docs/CUSTOMIZATION.md](docs/CUSTOMIZATION.md).
- **Deployment** — GitHub Pages, Netlify, Vercel, Cloudflare Pages, or any static
  host: see [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md).

## 📄 License

Released under the [MIT License](LICENSE). © 2026 LALUARIFTA.

---

<p align="center">
  Built with ❤️ and plain HTML, Tailwind CSS, Chart.js & vanilla JavaScript.
</p>
