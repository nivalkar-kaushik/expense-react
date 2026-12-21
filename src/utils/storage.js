// Everything to do with localStorage lives here.
import { initialExpenses } from '../data/expenses.js'

const STORAGE_KEY = 'expenses' // not exported: no other file needs it

// Read saved expenses, or fall back to the sample data.
// localStorage only stores strings, so JSON.parse turns the text back into an array.
export function loadExpenses() {
  const saved = localStorage.getItem(STORAGE_KEY)
  if (saved === null) return initialExpenses // first visit: nothing saved yet
  try {
    return JSON.parse(saved)
  } catch {
    return initialExpenses // the saved text was broken; start fresh
  }
}

export function saveExpenses(expenses) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses))
}
