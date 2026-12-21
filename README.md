# Expense Tracker

A personal expense tracker built with React and Vite.

**Live site:** https://admirable-begonia-cb6180.netlify.app

## Features

- **Dashboard** with this month's and all-time totals, spending per month, and a monthly breakdown by category (charts built with Recharts)
- **Expenses list** where you can filter by category and month (filters are remembered), add, edit and delete expenses
- **A details page for each expense** with its own link, for example `/expenses/3`
- **Currency switch** that shows totals in INR, USD, EUR, GBP or JPY, using live rates from the [Frankfurter API](https://frankfurter.dev)
- **Saved in your browser** with localStorage, so expenses stay after a reload. There are no accounts: each browser keeps its own data.
- **Desktop and mobile layouts** for the dashboard

## Built with

- [React 19](https://react.dev) using hooks, `useReducer`, Context, custom hooks, `memo` and `React.lazy`
- [Vite](https://vite.dev) for the dev server and production build
- [React Router](https://reactrouter.com) for pages and links
- [Recharts](https://recharts.org) for the charts
- [Oxlint](https://oxc.rs) for linting

## Run it locally

You need Node.js 20.19+ or 22.12+.

```bash
git clone https://github.com/nivalkar-kaushik/expense-react.git
cd expense-react
npm install
npm run dev
```

Then open http://localhost:5173.

| Command | What it does |
|---|---|
| `npm run dev` | Starts the dev server with hot reload |
| `npm run build` | Builds the production site into `dist/` |
| `npm run preview` | Serves the built `dist/` locally to check it |
| `npm run lint` | Checks the code with Oxlint |

## Deployment

The site is hosted on Netlify. `npm run build` creates `dist/`, and that folder is what gets published.

[`public/_redirects`](public/_redirects) tells Netlify to serve `index.html` for every path. React Router then shows the right page, so links like `/expenses/3` work when opened directly or refreshed.

## Project structure

```
src/
  components/   reusable pieces: form, list, item, charts, currency picker
  pages/        one component per route: Dashboard, Expenses, New, Details, Not found
  state/        expenses reducer, context and provider
  hooks/        useLocalStorage, useExpenseFilters, useExchangeRate
  utils/        formatting, dates, chart data and colours, storage
  data/         sample expenses, categories, currencies
```
