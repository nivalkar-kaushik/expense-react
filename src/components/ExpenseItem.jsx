import { memo } from 'react'
import { Link } from 'react-router'
import { useExpenses } from '../state/useExpenses.js'
import { formatRupees } from '../utils/format.js'
import './ExpenseItem.css'

// One expense row.
// Delete: the row dispatches the action ITSELF, using dispatch from the context.
// Edit:   still a prop, because "which row is being edited" belongs to ExpenseList.
//         We call onEdit(id), so the parent can pass ONE function for all rows.
function ExpenseItem({ id, title, category, date, amount, onEdit }) {
  const { dispatch } = useExpenses()

  return (
    <li className="expense-item">
      <div>
        {/* The title links to this expense's own page */}
        <Link to={`/expenses/${id}`} className="expense-item__title">
          {title}
        </Link>
        <div className="expense-item__meta">{category} · {date}</div>
      </div>
      <div className="expense-item__right">
        <span className="expense-item__amount">{formatRupees(amount)}</span>
        <button className="expense-item__button" onClick={() => onEdit(id)}>
          Edit
        </button>
        <button
          className="expense-item__button expense-item__button--danger"
          onClick={() => dispatch({ type: 'deleted', id })}
        >
          Delete
        </button>
      </div>
    </li>
  )
}

// memo: a row only re-renders when ITS props change.
// Clicking Edit on one row no longer re-renders the other 54.
export default memo(ExpenseItem)
