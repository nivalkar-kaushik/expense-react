import FilterBar from '../components/FilterBar.jsx'
import TotalBox from '../components/TotalBox.jsx'
import ExpenseList from '../components/ExpenseList.jsx'
import { useExpenses } from '../state/useExpenses.js'
import { useExpenseFilters } from '../hooks/useExpenseFilters.js'
import './pages.css'

// URL: /expenses
// This is what App showed in lesson 14, minus the add form (that has its own page now).
function ExpensesPage() {
  const { expenses } = useExpenses()
  const { category, setCategory, month, setMonth, clearFilters, filteredExpenses, total } =
    useExpenseFilters(expenses)

  const emptyMessage =
    expenses.length === 0 ? 'No expenses yet. Use "+ Add expense" above.' : 'No expenses match these filters.'

  return (
    <div className="page-narrow">
      <h2 className="page-title">Expenses</h2>
      <FilterBar
        category={category}
        month={month}
        onCategoryChange={setCategory}
        onMonthChange={setMonth}
        onClear={clearFilters}
      />
      <TotalBox total={total} shownCount={filteredExpenses.length} allCount={expenses.length} />
      <ExpenseList expenses={filteredExpenses} emptyMessage={emptyMessage} />
    </div>
  )
}

export default ExpensesPage
