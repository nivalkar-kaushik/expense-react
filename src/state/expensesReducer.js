// A REDUCER: one function that holds every way `expenses` can change.
//
//   (current state, action) → new state
//
// It's plain JavaScript: no React, no useState, no localStorage.
// Same input always gives the same output, so it's easy to understand and test.

export function expensesReducer(expenses, action) {
  switch (action.type) {
    case 'added': {
      return [...expenses, action.expense]
    }

    case 'updated': {
      return expenses.map((expense) =>
        expense.id === action.expense.id ? action.expense : expense,
      )
    }

    case 'deleted': {
      return expenses.filter((expense) => expense.id !== action.id)
    }

    default: {
      // A typo like { type: 'delete' } fails loudly instead of silently doing nothing.
      throw new Error('Unknown action: ' + action.type)
    }
  }
}
