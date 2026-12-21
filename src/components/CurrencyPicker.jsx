import { currencies } from '../data/currencies.js'
import './CurrencyPicker.css'

// A <select> for the currency, plus what's happening with the exchange rate.
// It has no state of its own: the page owns `currency`, the hook owns the rate.
function CurrencyPicker({ currency, onChange, exchange }) {
  return (
    <div className="currency-picker">
      <span className="currency-picker__status" role="status">
        {exchange.status === 'loading' && <span className="muted">Loading exchange rate…</span>}

        {exchange.status === 'error' && (
          <span className="currency-picker__error">
            Couldn't load the rate, showing ₹.{' '}
            <button type="button" className="currency-picker__retry" onClick={exchange.retry}>
              Try again
            </button>
          </span>
        )}

        {exchange.status === 'ready' && currency !== 'INR' && (
          <span className="muted">
            1 {currency} = ₹{(1 / exchange.rate).toFixed(2)} · rate from {exchange.date}
          </span>
        )}
      </span>

      <label className="currency-picker__label">
        Show totals in
        <select value={currency} onChange={(event) => onChange(event.target.value)}>
          {currencies.map((code) => (
            <option key={code} value={code}>
              {code}
            </option>
          ))}
        </select>
      </label>
    </div>
  )
}

export default CurrencyPicker
