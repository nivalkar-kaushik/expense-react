// Today's date in your local time zone, as "YYYY-MM-DD" (the format <input type="date"> uses).
export function todayString() {
  return new Date().toLocaleDateString('en-CA')
}
