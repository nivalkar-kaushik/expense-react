import { categories } from '../data/expenses.js'
import './FilterBar.css'

// The filter controls. Like ExpenseItem, it owns NO state:
// App gives it the current values and functions to change them.
function FilterBar({ category, month, onCategoryChange, onMonthChange, onClear }) {
  const isFiltering = category !== 'All' || month !== ''

  return (
    <div className="filter-bar">
      <label>
        Category
        <select value={category} onChange={(event) => onCategoryChange(event.target.value)}>
          <option value="All">All</option>
          {categories.map((name) => (
            <option key={name} value={name}>
              {name}
            </option>
          ))}
        </select>
      </label>

      <label>
        Month
        {/* type="month" gives "YYYY-MM", or "" when it's cleared */}
        <input type="month" value={month} onChange={(event) => onMonthChange(event.target.value)} />
      </label>

      {/* Show "Clear" only when a filter is active */}
      {isFiltering && (
        <button type="button" onClick={onClear}>
          Clear filters
        </button>
      )}
    </div>
  )
}

export default FilterBar
