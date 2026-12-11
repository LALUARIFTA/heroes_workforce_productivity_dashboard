# Customization

Everything is plain HTML, Tailwind CSS, and vanilla JavaScript — no framework
lock-in, no server required.

## Seed data

The default records (employees, projects, tasks, time entries, leave requests,
holidays, attendance logs, office resources, and notifications) live in
`assets/js/data.js`, inside the `getDefaultData()` function.

- Edit any record, or add new ones following the same shape.
- Users can **Reset Data Default** from the profile menu or Settings to restore
  the seed data after making local changes.
- Data is stored in the browser under the `heroes_dashboard_v1` localStorage key.

## Branding & colors

- **Name/logo:** edit the `<span class="brand-text">Heroes</span>` in
  `index.html` and the favicon at `assets/img/favicon.svg`.
- **Theme colors:** edit `tailwind.config.js` (`primary`, `accent`, `canvas`,
  `surface`, `borderline`) and the CSS variables/hex values referenced across
  the templates.
- **Fonts:** the Google Fonts import (Inter + Plus Jakarta Sans) is in
  `index.html`; the `fontFamily` map is in `tailwind.config.js`.

After changing any class name or color, rebuild the CSS:

```bash
npm run build:css
```

## Navigation & views

- Sidebar menu structure is defined by `NAV_CONFIG` in `assets/js/navigation.js`.
- Each route maps to a renderer in `assets/js/views.js` (sub-menu pages) or
  `assets/js/dashboard.js` (the dashboard bento grid).
- Add a new entity for the CRUD engine by extending `ENTITY_SCHEMAS` in
  `assets/js/crud.js`, and add its seed array in `assets/js/data.js`.

## Charts

Charts use Chart.js 4 (self-hosted at `assets/vendor/chart.umd.min.js`).
Chart instances are managed in `assets/js/dashboard.js` and
`assets/js/views.js` via the `chartInstances` registry.
