import { useState, useEffect } from 'react'

// CUSTOM HOOK #2: works exactly like useState, but the value is saved
// in localStorage and comes back after a refresh.
//
//   const [category, setCategory] = useLocalStorage('filter-category', 'All')
//
// It knows nothing about expenses, so it can be reused for ANY value, in ANY app.
export function useLocalStorage(key, initialValue) {
  // Load once, on the first render (lazy initializer, lesson 8).
  const [value, setValue] = useState(() => {
    const saved = localStorage.getItem(key)
    if (saved === null) return initialValue
    try {
      return JSON.parse(saved)
    } catch {
      return initialValue
    }
  })

  // Save whenever the value changes (useEffect, lesson 8).
  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value))
  }, [key, value])

  // Return the same shape as useState, so it's a drop-in replacement.
  return [value, setValue]
}
