import { createContext } from 'react'

// A CONTEXT is a "shared box" that any component inside its provider can read,
// without the value being passed down through props.
//
// The value inside will be: { expenses, dispatch }
// `null` is only used if a component reads the context OUTSIDE the provider.
export const ExpensesContext = createContext(null)
