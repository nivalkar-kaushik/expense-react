import { useContext } from 'react'
import { ExpensesContext } from './ExpensesContext.js'

// CUSTOM HOOK #1: a shortcut for reading the expenses context.
//
// Before: import useContext + import ExpensesContext + useContext(ExpensesContext)
// Now:    const { expenses, dispatch } = useExpenses()
//
// Bonus: if someone forgets <ExpensesProvider>, they get a CLEAR error
// instead of "Cannot destructure property of null".
export function useExpenses() {
  const context = useContext(ExpensesContext)
  if (context === null) {
    throw new Error('useExpenses() must be used inside <ExpensesProvider>. Check main.jsx.')
  }
  return context
}
