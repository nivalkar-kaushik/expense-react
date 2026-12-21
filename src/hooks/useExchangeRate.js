import { useState, useEffect } from 'react'

// Free API, no key needed. Rates come from the European Central Bank, updated on working days.
// Docs: https://frankfurter.dev
const API_URL = 'https://api.frankfurter.dev/v1/latest'

// CUSTOM HOOK #4: asks a server how much 1 rupee is worth in `currency`.
//
//   const exchange = useExchangeRate('USD')
//   exchange.status  → 'loading' | 'ready' | 'error'
//   exchange.rate    → 0.010833   (1 INR = 0.010833 USD), when ready
//   exchange.date    → '2026-12-18' (the day the rate is from), when ready
//   exchange.retry() → try again, when there was an error
export function useExchangeRate(currency) {
  // The LAST answer we got. We remember which currency (and which try) it was for,
  // so we can tell an answer for the current currency from an old one.
  const [result, setResult] = useState(null)
  // Bumped by "Try again". It's in the dependency array, so a new number = a new fetch.
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    if (currency === 'INR') return // rupees → rupees: nothing to ask

    // A "cancel button" for this request. The cleanup below presses it.
    const controller = new AbortController()

    async function load() {
      try {
        const response = await fetch(`${API_URL}?base=INR&symbols=${currency}`, {
          signal: controller.signal,
        })
        // fetch only throws for NETWORK problems. A 404 or 500 still "succeeds", so check:
        if (!response.ok) throw new Error(`The server answered ${response.status}`)

        const data = await response.json() // { base: 'INR', date: '2026-12-18', rates: { USD: 0.010833 } }
        const rate = data.rates[currency]
        if (rate === undefined) throw new Error(`No rate for ${currency}`)

        setResult({ currency, attempt, rate, date: data.date })
      } catch (error) {
        if (error.name === 'AbortError') return // WE cancelled it: not a real error
        setResult({ currency, attempt, error: error.message })
      }
    }

    load()

    // CLEANUP: React runs this before the effect runs again (currency changed),
    // and when the component goes away (you left the page).
    // It cancels the old request, so an old answer can never arrive late and win.
    return () => controller.abort()
  }, [currency, attempt])

  // Everything below is DERIVED from state. No extra "isLoading" state needed.
  if (currency === 'INR') return { status: 'ready', rate: 1, date: null }

  const isCurrent = result !== null && result.currency === currency && result.attempt === attempt
  if (!isCurrent) return { status: 'loading' }

  if (result.error) {
    return { status: 'error', error: result.error, retry: () => setAttempt((n) => n + 1) }
  }
  return { status: 'ready', rate: result.rate, date: result.date }
}
