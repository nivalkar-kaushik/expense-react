// Turns our expenses into the shape a chart library wants.
// Plain JavaScript: no React, no Recharts. Easy to test on its own.

// The last `count` months, oldest first, ending with `endMonth`.
// lastMonths(3, '2026-12') → ['2026-10', '2026-11', '2026-12']
export function lastMonths(count, endMonth) {
  const [year, month] = endMonth.split('-').map(Number)
  const months = []
  for (let i = count - 1; i >= 0; i--) {
    // JS months start at 0, so `month - 1` is this month and `- i` goes back.
    // new Date() handles going into the previous year for us.
    const d = new Date(year, month - 1 - i, 1)
    months.push(`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`)
  }
  return months
}

// '2026-12' → 'Dec'
export function monthLabel(month) {
  const [year, m] = month.split('-').map(Number)
  return new Date(year, m - 1, 1).toLocaleDateString('en-IN', { month: 'short' })
}

// One row per month:
// [{ month: '2026-12', label: 'Dec', total: 4250 }, ...]
export function monthlyTotals(expenses, months) {
  // Step 1: group. Add each amount into a box named after its month.
  // { '2026-12': 4250, '2026-11': 4400, ... }
  const totals = expenses.reduce((boxes, expense) => {
    const month = expense.date.slice(0, 7)
    boxes[month] = (boxes[month] ?? 0) + expense.amount
    return boxes
  }, {})

  // Step 2: one row for EVERY month we show. A month with no spending is 0, not missing.
  return months.map((month) => ({ month, label: monthLabel(month), total: totals[month] ?? 0 }))
}

// One row per month, one key per category:
// [{ month: '2026-12', label: 'Dec', Food: 1400, Bills: 1800, Transport: 450, Fun: 600, Other: 0 }, ...]
export function monthlyByCategory(expenses, months, categories) {
  // Start every month with every category at 0...
  const rows = months.map((month) => {
    const row = { month, label: monthLabel(month) }
    for (const category of categories) row[category] = 0
    return row
  })

  // ...then add each expense into its month's row, under its category.
  for (const expense of expenses) {
    const row = rows.find((r) => r.month === expense.date.slice(0, 7))
    if (row && expense.category in row) row[expense.category] += expense.amount
  }
  return rows
}
