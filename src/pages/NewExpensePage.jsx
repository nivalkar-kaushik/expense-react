import { useNavigate } from 'react-router'
import ExpenseForm from '../components/ExpenseForm.jsx'
import { useExpenses } from '../state/useExpenses.js'
import './pages.css'

// URL: /expenses/new
function NewExpensePage() {
  const { dispatch } = useExpenses()
  // useNavigate gives a function that changes the page FROM CODE
  // (like clicking a link, but after something happens).
  const navigate = useNavigate()

  function handleAdd(expense) {
    dispatch({ type: 'added', expense })
    navigate('/expenses') // go to the list after saving
  }

  return (
    <div className="page-narrow">
      <h2 className="page-title">Add an expense</h2>
      <ExpenseForm onSubmit={handleAdd} onCancel={() => navigate(-1)} /> {/* -1 = browser "Back" */}
    </div>
  )
}

export default NewExpensePage
