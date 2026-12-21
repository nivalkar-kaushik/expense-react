import { useState, useCallback } from 'react'
import ExpenseItem from './ExpenseItem.jsx'
import ExpenseForm from './ExpenseForm.jsx'
import { useExpenses } from '../state/useExpenses.js'
import './ExpenseList.css'

// The list (or a message when there's nothing to show).
// The row whose id is `editingId` is shown as a form instead of a normal row.
function ExpenseList({ expenses, emptyMessage }) {
  // Get dispatch from the context with our custom hook.
  const { dispatch } = useExpenses()

  // MOVED here from App: only this component uses it, so it lives here.
  const [editingId, setEditingId] = useState(null) // null = not editing anything

  // useCallback: keep the SAME function between renders (instead of a new one each time).
  // ExpenseItem is wrapped in memo, and memo compares props with ===.
  // A new function every render would count as "changed", and every row would re-render anyway.
  const startEditing = useCallback((id) => setEditingId(id), [])

  function handleUpdate(expense) {
    dispatch({ type: 'updated', expense })
    setEditingId(null) // close the edit form
  }

  if (expenses.length === 0) {
    return <p className="empty">{emptyMessage}</p>
  }

  return (
    <ul className="expense-list">
      {expenses.map((expense) =>
        expense.id === editingId ? (
          // EDIT MODE for this one row: the same ExpenseForm, filled with this expense.
          <li key={expense.id} className="expense-list__editing">
            <ExpenseForm
              initialExpense={expense}
              submitLabel="Save"
              onSubmit={handleUpdate}
              onCancel={() => setEditingId(null)}
            />
          </li>
        ) : (
          // NORMAL row
          <ExpenseItem
            key={expense.id}
            id={expense.id}
            title={expense.title}
            category={expense.category}
            date={expense.date}
            amount={expense.amount}
            onEdit={startEditing}
          />
        ),
      )}
    </ul>
  )
}

export default ExpenseList
