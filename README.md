# FinFlow — Finance Dashboard

A React + Vite + Tailwind CSS conversion of the FinFlow finance dashboard.

## Project Structure

```
finflow/
├── index.html
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── package.json
└── src/
    ├── main.jsx            # Entry point
    ├── App.jsx             # Root component (layout, routing, state)
    ├── index.css           # Tailwind + CSS design tokens (light/dark)
    ├── data/
    │   └── transactions.js # Mock data + constants
    ├── utils/
    │   └── finance.js      # fmt, fmtDate, calcSummary, getMonthTxs
    ├── hooks/
    │   ├── useFinance.js   # Transaction CRUD state
    │   └── useToast.jsx    # Toast notification context
    ├── components/
    │   ├── Sidebar.jsx         # Nav sidebar with role switcher
    │   ├── Topbar.jsx          # Sticky header with theme toggle
    │   ├── SummaryCards.jsx    # 4 KPI cards
    │   ├── LineChart.jsx       # SVG line/area chart (6-month trend)
    │   ├── DonutChart.jsx      # SVG donut chart (spending by category)
    │   ├── BarChart.jsx        # SVG grouped bar chart (income vs expense)
    │   └── TransactionModal.jsx # Add/edit transaction modal
    └── pages/
        ├── Dashboard.jsx     # Overview page
        ├── Transactions.jsx  # Full CRUD table with search/filter/sort/paginate
        └── Insights.jsx      # Analytics + category breakdown
```

## Features

- **Admin / Viewer** role switch — Viewer hides add/edit/delete/export
- **Dashboard** — KPI cards, line chart, donut chart, recent transactions
- **Transactions** — search, type & category filters, multi-column sort, pagination, CSV/JSON export, add/edit/delete (admin only)
- **Insights** — 4 smart insight cards, monthly bar chart, category breakdown table
- **Toast** notifications for all mutations
- **Responsive** — mobile sidebar drawer

## Setup

```bash
# 1. Enter the project folder
cd finflow

# 2. Install dependencies
npm install

# 3. Start dev server
npm run dev

# 4. Open http://localhost:5173
```

## Build for production

```bash
npm run build
npm run preview
```

## Tech Stack

| Layer      | Choice                        |
|------------|-------------------------------|
| Framework  | React 18                      |
| Build tool | Vite 5                        |
| Styling    | Tailwind CSS 3 + CSS variables|
| Charts     | Hand-crafted SVG              |
| Fonts      | Syne · DM Mono · DM Sans      |
