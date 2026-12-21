import { useReducer, useEffect } from 'react'
import { ExpensesContext } from './ExpensesContext.js'
import { expensesReducer } from './expensesReducer.js'
import { loadExpenses, saveExpenses } from '../utils/storage.js'

// The PROVIDER owns the expenses state and puts it in the shared box.
// Everything that used to live at the top of App for expenses is here now.
//
// `children` is whatever is written between <ExpensesProvider> and </ExpensesProvider>
// (in main.jsx, that's <App />).
export function ExpensesProvider({ children }) {
  const [expenses, dispatch] = useReducer(expensesReducer, null, loadExpenses)

  // Save after every change to `expenses`.
  useEffect(() => {
    saveExpenses(expenses)
  }, [expenses])

  return <ExpensesContext value={{ expenses, dispatch }}>{children}</ExpensesContext>
}
