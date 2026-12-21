import { useState, useRef, useEffect } from 'react'
import { categories } from '../data/expenses.js'
import { todayString } from '../utils/date.js'
import './ExpenseForm.css'

// ONE form, used in TWO ways:
//   Adding:  <ExpenseForm onSubmit={handleAdd} />
//   Editing: <ExpenseForm initialExpense={expense} submitLabel="Save" onSubmit={handleUpdate} onCancel={...} />
//
// `initialExpense` is only used to fill the inputs at the START.
// After that, the form's own state holds whatever you type.
function ExpenseForm({ initialExpense, submitLabel = 'Add expense', onSubmit, onCancel }) {
  const isEditing = initialExpense !== undefined

  // `?.` and `??` are plain JavaScript:
  //   initialExpense?.title  → undefined if there's no initialExpense (instead of crashing)
  //   a ?? b                 → use b when a is undefined or null
  const [title, setTitle] = useState(initialExpense?.title ?? '')
  const [amount, setAmount] = useState(isEditing ? String(initialExpense.amount) : '')
  const [category, setCategory] = useState(initialExpense?.category ?? 'Food')
  const [date, setDate] = useState(() => initialExpense?.date ?? todayString())

  // A ref is a box React keeps between renders: { current: ... }.
  // Passing it as ref={titleRef} makes React put the real <input> DOM element in it.
  const titleRef = useRef(null)

  // When the form appears (add page, or clicking Edit), put the cursor in the title.
  // Effects run AFTER React has put the elements on the page, so titleRef.current exists here.
  useEffect(() => {
    titleRef.current.focus()
  }, [])

  function handleSubmit(event) {
    event.preventDefault() // stop the browser from reloading the page

    // The browser's `required` blocks an EMPTY title, but not one that is only spaces.
    if (title.trim() === '') {
      titleRef.current.focus() // send the user back to the field to fix
      return
    }
    if (Number(amount) <= 0) return

    onSubmit({
      id: isEditing ? initialExpense.id : crypto.randomUUID(), // editing keeps the SAME id
      title: title.trim(),
      amount: Number(amount), // inputs always give strings: "250" → 250
      category,
      date,
    })

    // Only the "add" form is cleared. The edit form closes instead.
    if (!isEditing) {
      setTitle('')
      setAmount('')
    }
  }

  // Each input shows the state (value=...) and updates it (onChange=...).
  return (
    <form className="expense-form" onSubmit={handleSubmit}>
      <input
        ref={titleRef}
        placeholder="What did you spend on?"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        required
      />
      <input
        type="number"
        placeholder="Amount (₹)"
        min="1"
        value={amount}
        onChange={(event) => setAmount(event.target.value)}
        required
      />
      <select value={category} onChange={(event) => setCategory(event.target.value)}>
        {categories.map((name) => (
          <option key={name} value={name}>
            {name}
          </option>
        ))}
      </select>
      <input
        type="date"
        value={date}
        onChange={(event) => setDate(event.target.value)}
        required
      />

      <div className="expense-form__actions">
        <button type="submit" className="expense-form__submit">
          {submitLabel}
        </button>
        {/* The Cancel button only appears if a parent passed onCancel */}
        {onCancel && (
          <button type="button" className="expense-form__cancel" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  )
}

export default ExpenseForm
