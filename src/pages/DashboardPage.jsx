import { lazy, Suspense, useMemo } from 'react'
import { Link } from 'react-router'
import { useExpenses } from '../state/useExpenses.js'
import { categories } from '../data/expenses.js'
import { todayString } from '../utils/date.js'
import { formatRupees, formatMoney } from '../utils/format.js'
import { useLocalStorage } from '../hooks/useLocalStorage.js'
import { useExchangeRate } from '../hooks/useExchangeRate.js'
import CurrencyPicker from '../components/CurrencyPicker.jsx'
import { lastMonths, monthlyTotals, monthlyByCategory } from '../utils/chartData.js'
import './pages.css'

// LAZY: these files (and the big Recharts library they import) are downloaded
// only when the dashboard first shows a chart, not when the app starts.
// lazy() needs a function that returns import(...), and the file must have a default export.
const MonthlyChart = lazy(() => import('../components/MonthlyChart.jsx'))
const CategoryMonthChart = lazy(() => import('../components/CategoryMonthChart.jsx'))

// Shown while a chart's code is downloading. Same height as the chart, so nothing jumps.
function ChartPlaceholder({ height }) {
  return (
    <div className="chart-placeholder" style={{ height }}>
      Loading chart…
    </div>
  )
}

// URL: /
// Everything here is DERIVED from `expenses`. No new state needed.
function DashboardPage() {
  const { expenses } = useExpenses()

  // The chosen currency is state (remembered after refresh). The rate comes from the internet.
  const [currency, setCurrency] = useLocalStorage('currency', 'INR')
  const exchange = useExchangeRate(currency)

  // Amounts are stored in rupees. Convert only for display.
  function showMoney(amount) {
    if (exchange.status === 'loading') return '…'
    if (exchange.status === 'error') return formatRupees(amount) // fall back to ₹
    return formatMoney(amount * exchange.rate, currency)
  }

  const sum = (list) => list.reduce((total, expense) => total + expense.amount, 0)

  const thisMonth = todayString().slice(0, 7) // '2026-12-21' → '2026-12'
  const allTotal = sum(expenses)

  // Total per category, biggest first, skipping empty ones.
  const byCategory = categories
    .map((name) => ({ name, total: sum(expenses.filter((e) => e.category === name)) }))
    .filter((row) => row.total > 0)
    .sort((a, b) => b.total - a.total)
  const biggest = byCategory[0]?.total ?? 0

  // Newest 5. Copy with [...] first, because .sort() changes the array it's called on.
  const recent = [...expenses].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 5)

  // Chart data: also derived. Reshape the expenses into rows the charts can draw.
  // useMemo: remember the result, and only recalculate when `expenses` or `thisMonth` change.
  // Switching currency re-renders this page, but now hands the charts the SAME arrays,
  // so the charts (wrapped in memo) can skip redrawing.
  const { monthly, monthlySplit } = useMemo(() => {
    const months = lastMonths(6, thisMonth) // ['2026-07', ..., '2026-12']
    return {
      monthly: monthlyTotals(expenses, months),
      monthlySplit: monthlyByCategory(expenses, months, categories),
    }
  }, [expenses, thisMonth])

  // The last row of `monthly` IS this month, so no need to add it up a second time.
  const monthTotal = monthly.at(-1).total

  return (
    <>
      <div className="page-header">
        <h2 className="page-title">Dashboard</h2>
        <CurrencyPicker currency={currency} onChange={setCurrency} exchange={exchange} />
      </div>

      {/* Desktop: totals across the top, lists on the left, charts on the right.
          Where each card goes is decided in pages.css (.dashboard). */}
      <div className="dashboard">
        <div className="stats dashboard__stats">
          <div className="stat">
            <div className="muted">This month</div>
            <div className="stat__value">{showMoney(monthTotal)}</div>
          </div>
          <div className="stat">
            <div className="muted">All time</div>
            <div className="stat__value">{showMoney(allTotal)}</div>
          </div>
          <div className="stat">
            <div className="muted">Expenses</div>
            <div className="stat__value">{expenses.length}</div>
          </div>
        </div>

        <section className="card dashboard__monthly">
          <h3>Spending per month</h3>
          {allTotal === 0 ? (
            <p className="muted">Nothing yet.</p>
          ) : (
            // Suspense: "while anything inside is still loading, show the fallback"
            <Suspense fallback={<ChartPlaceholder height={220} />}>
              <MonthlyChart data={monthly} />
            </Suspense>
          )}
        </section>

        <section className="card dashboard__split">
          <h3>Each month, by category</h3>
          {allTotal === 0 ? (
            <p className="muted">Nothing yet.</p>
          ) : (
            <Suspense fallback={<ChartPlaceholder height={260} />}>
              <CategoryMonthChart data={monthlySplit} categories={categories} />
            </Suspense>
          )}
        </section>

        <section className="card dashboard__category">
          <h3>By category (all time)</h3>
          {byCategory.length === 0 ? (
            <p className="muted">Nothing yet.</p>
          ) : (
            <ul className="bars">
              {byCategory.map((row) => (
                <li key={row.name}>
                  <div className="bar__label">
                    <span>{row.name}</span>
                    <span>{formatRupees(row.total)}</span>
                  </div>
                  <div className="bar__track">
                    <div className="bar__fill" style={{ width: `${(row.total / biggest) * 100}%` }} />
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="card dashboard__recent">
          <h3>Recent</h3>
          {recent.length === 0 ? (
            <p className="muted">
              No expenses yet. <Link to="/expenses/new" className="link">Add one</Link>
            </p>
          ) : (
            <ul className="recent">
              {recent.map((expense) => (
                <li key={expense.id}>
                  {/* A link to this expense's own page */}
                  <Link to={`/expenses/${expense.id}`} className="link">
                    {expense.title}
                  </Link>
                  <span>{formatRupees(expense.amount)}</span>
                </li>
              ))}
            </ul>
          )}
          <p style={{ marginTop: '0.75rem' }}>
            <Link to="/expenses" className="link">
              See all expenses →
            </Link>
          </p>
        </section>
      </div>
    </>
  )
}

export default DashboardPage
