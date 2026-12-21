import { formatRupees } from '../utils/format.js'
import './charts.css'

// Our own tooltip. We hand it to Recharts like this:  <Tooltip content={<ChartTooltip />} />
// Recharts then renders it while you hover, and ADDS these props for us:
//   active  – is the mouse over a bar right now?
//   label   – the x-axis value, e.g. 'Dec'
//   payload – one item per <Bar>: { name, value, color, ... }
function ChartTooltip({ active, label, payload }) {
  if (!active || !payload || payload.length === 0) return null

  const items = payload.filter((item) => item.value > 0) // skip ₹0 rows
  const total = items.reduce((sum, item) => sum + item.value, 0)

  return (
    <div className="chart-tooltip">
      <div className="chart-tooltip__label">{label}</div>
      {items.length === 0 && <div className="muted">No spending</div>}
      {items.map((item) => (
        <div key={item.name} className="chart-tooltip__row">
          {/* The colour goes on a small square; the text stays dark and readable */}
          <span className="chart-tooltip__swatch" style={{ background: item.color }} />
          <span>{item.name}</span>
          <span className="chart-tooltip__value">{formatRupees(item.value)}</span>
        </div>
      ))}
      {items.length > 1 && (
        <div className="chart-tooltip__row chart-tooltip__total">
          <span />
          <span>Total</span>
          <span className="chart-tooltip__value">{formatRupees(total)}</span>
        </div>
      )}
    </div>
  )
}

export default ChartTooltip
