// 4250 → '₹4,250' (Indian digit grouping: 1,25,000)
export function formatRupees(amount) {
  return '₹' + amount.toLocaleString('en-IN')
}

// Any currency: formatMoney(51.2, 'USD') → '$51.20', formatMoney(51.2, 'EUR') → '€51.20'
// The browser's built-in Intl knows every currency's symbol and decimals (JPY has none).
export function formatMoney(amount, currency) {
  if (currency === 'INR') return formatRupees(Math.round(amount))
  return amount.toLocaleString('en-IN', { style: 'currency', currency })
}
