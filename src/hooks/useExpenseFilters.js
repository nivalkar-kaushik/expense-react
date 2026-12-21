import { useLocalStorage } from './useLocalStorage.js'

// CUSTOM HOOK #3: everything about filtering, moved out of App.
// It holds the filter STATE and calculates the DERIVED values from it.
// Hooks can use other hooks: this one uses useLocalStorage twice,
// so the filters are now remembered after a refresh.
export function useExpenseFilters(expenses) {
  const [category, setCategory] = useLocalStorage('filter-category', 'All')
  const [month, setMonth] = useLocalStorage('filter-month', '')

  function clearFilters() {
    setCategory('All')
    setMonth('')
  }

  // DERIVED: worked out on every render, never stored.
  const filteredExpenses = expenses.filter((expense) => {
    const categoryMatches = category === 'All' || expense.category === category
    const monthMatches = month === '' || expense.date.startsWith(month)
    return categoryMatches && monthMatches
  })

  const total = filteredExpenses.reduce((sum, expense) => sum + expense.amount, 0)

  // A hook can return anything. An object is easiest when there are many values.
  return { category, setCategory, month, setMonth, clearFilters, filteredExpenses, total }
}
