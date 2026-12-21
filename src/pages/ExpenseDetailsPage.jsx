import { useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router'
import ExpenseForm from '../components/ExpenseForm.jsx'
import { useExpenses } from '../state/useExpenses.js'
import { formatRupees } from '../utils/format.js'
import './pages.css'

// URL: /expenses/:id   e.g. /expenses/3
function ExpenseDetailsPage() {
  // useParams reads the ":id" part of the URL. It's ALWAYS a string: "3", not 3.
  const { id } = useParams()
  const { expenses, dispatch } = useExpenses()
  const navigate = useNavigate()
  const [isEditing, setIsEditing] = useState(false)

  // Sample expenses have number ids (3), new ones have text ids ("a1b2…"),
  // so compare both as strings.
  const expense = expenses.find((e) => String(e.id) === id)

  // The URL might point to an expense that doesn't exist (deleted, or a typo).
  if (expense === undefined) {
    return (
      <div className="card page-narrow">
        <h2 className="page-title">Expense not found</h2>
        <p className="muted">
          There's no expense with id "{id}". <Link to="/expenses" className="link">Back to expenses</Link>
        </p>
      </div>
    )
  }

  function handleDelete() {
    dispatch({ type: 'deleted', id: expense.id })
    navigate('/expenses')
  }

  function handleUpdate(updated) {
    dispatch({ type: 'updated', expense: updated })
    setIsEditing(false)
  }

  return (
    <div className="page-narrow">
      <p style={{ marginBottom: '0.75rem' }}>
        <Link to="/expenses" className="link">
          ← All expenses
        </Link>
      </p>

      {isEditing ? (
        <ExpenseForm
          key={expense.id}
          initialExpense={expense}
          submitLabel="Save"
          onSubmit={handleUpdate}
          onCancel={() => setIsEditing(false)}
        />
      ) : (
        <div className="card">
          <h2 className="page-title">{expense.title}</h2>
          <dl className="details">
            <dt>Amount</dt>
            <dd>{formatRupees(expense.amount)}</dd>
            <dt>Category</dt>
            <dd>{expense.category}</dd>
            <dt>Date</dt>
            <dd>{expense.date}</dd>
          </dl>
          <div className="actions">
            <button className="button" onClick={() => setIsEditing(true)}>
              Edit
            </button>
            <button className="button button--danger" onClick={handleDelete}>
              Delete
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default ExpenseDetailsPage
