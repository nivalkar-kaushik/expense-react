// Plain data: no React here, so the file ends in .js

// The sample data shown on a first visit.
// Six months (Jul–Dec 2026), newest month first. Ids just need to be unique.
export const initialExpenses = [
  // December (up to today)
  { id: 1, title: 'Groceries', category: 'Food', date: '2026-12-02', amount: 1250 },
  { id: 2, title: 'Electricity bill', category: 'Bills', date: '2026-12-05', amount: 1800 },
  { id: 14, title: 'Mobile recharge', category: 'Bills', date: '2026-12-06', amount: 299 },
  { id: 15, title: 'Internet', category: 'Bills', date: '2026-12-08', amount: 799 },
  { id: 16, title: 'Pizza night', category: 'Food', date: '2026-12-09', amount: 540 },
  { id: 3, title: 'Movie tickets', category: 'Fun', date: '2026-12-11', amount: 600 },
  { id: 17, title: 'Auto rickshaw', category: 'Transport', date: '2026-12-13', amount: 120 },
  { id: 4, title: 'Bus pass', category: 'Transport', date: '2026-12-15', amount: 450 },
  { id: 18, title: 'Groceries', category: 'Food', date: '2026-12-16', amount: 890 },
  { id: 5, title: 'Coffee', category: 'Food', date: '2026-12-18', amount: 150 },
  { id: 19, title: 'Gift for friend', category: 'Other', date: '2026-12-20', amount: 1200 },

  // November
  { id: 6, title: 'Groceries', category: 'Food', date: '2026-11-03', amount: 1100 },
  { id: 7, title: 'Electricity bill', category: 'Bills', date: '2026-11-06', amount: 1650 },
  { id: 20, title: 'Mobile recharge', category: 'Bills', date: '2026-11-06', amount: 299 },
  { id: 21, title: 'Internet', category: 'Bills', date: '2026-11-08', amount: 799 },
  { id: 22, title: 'Diwali sweets', category: 'Food', date: '2026-11-09', amount: 850 },
  { id: 23, title: 'Diwali lights', category: 'Other', date: '2026-11-10', amount: 650 },
  { id: 8, title: 'Bus pass', category: 'Transport', date: '2026-11-15', amount: 450 },
  { id: 24, title: 'Groceries', category: 'Food', date: '2026-11-17', amount: 950 },
  { id: 9, title: 'Concert', category: 'Fun', date: '2026-11-22', amount: 1200 },
  { id: 25, title: 'Cab to airport', category: 'Transport', date: '2026-11-27', amount: 680 },

  // October
  { id: 10, title: 'Groceries', category: 'Food', date: '2026-10-04', amount: 980 },
  { id: 26, title: 'Mobile recharge', category: 'Bills', date: '2026-10-06', amount: 299 },
  { id: 11, title: 'Electricity bill', category: 'Bills', date: '2026-10-07', amount: 1500 },
  { id: 27, title: 'Internet', category: 'Bills', date: '2026-10-08', amount: 799 },
  { id: 28, title: 'Bowling', category: 'Fun', date: '2026-10-11', amount: 700 },
  { id: 12, title: 'Bus pass', category: 'Transport', date: '2026-10-15', amount: 450 },
  { id: 29, title: 'Groceries', category: 'Food', date: '2026-10-18', amount: 1020 },
  { id: 13, title: 'Phone case', category: 'Other', date: '2026-10-20', amount: 350 },
  { id: 30, title: 'Lunch with team', category: 'Food', date: '2026-10-24', amount: 460 },

  // September
  { id: 31, title: 'Groceries', category: 'Food', date: '2026-09-03', amount: 1150 },
  { id: 32, title: 'Electricity bill', category: 'Bills', date: '2026-09-05', amount: 1900 },
  { id: 33, title: 'Mobile recharge', category: 'Bills', date: '2026-09-06', amount: 299 },
  { id: 34, title: 'Internet', category: 'Bills', date: '2026-09-08', amount: 799 },
  { id: 35, title: 'Bus pass', category: 'Transport', date: '2026-09-15', amount: 450 },
  { id: 36, title: 'Streaming subscription', category: 'Fun', date: '2026-09-16', amount: 499 },
  { id: 37, title: 'Groceries', category: 'Food', date: '2026-09-19', amount: 870 },
  { id: 38, title: 'Haircut', category: 'Other', date: '2026-09-27', amount: 300 },

  // August
  { id: 39, title: 'Groceries', category: 'Food', date: '2026-08-02', amount: 1080 },
  { id: 40, title: 'Electricity bill', category: 'Bills', date: '2026-08-05', amount: 2100 },
  { id: 41, title: 'Mobile recharge', category: 'Bills', date: '2026-08-06', amount: 299 },
  { id: 42, title: 'Internet', category: 'Bills', date: '2026-08-08', amount: 799 },
  { id: 43, title: 'Train to Pune', category: 'Transport', date: '2026-08-14', amount: 1350 },
  { id: 44, title: 'Bus pass', category: 'Transport', date: '2026-08-15', amount: 450 },
  { id: 45, title: 'Trekking trip', category: 'Fun', date: '2026-08-16', amount: 2200 },
  { id: 46, title: 'Groceries', category: 'Food', date: '2026-08-21', amount: 920 },
  { id: 47, title: 'Rain jacket', category: 'Other', date: '2026-08-25', amount: 1499 },

  // July
  { id: 48, title: 'Groceries', category: 'Food', date: '2026-07-03', amount: 1040 },
  { id: 49, title: 'Electricity bill', category: 'Bills', date: '2026-07-05', amount: 2250 },
  { id: 50, title: 'Mobile recharge', category: 'Bills', date: '2026-07-06', amount: 299 },
  { id: 51, title: 'Internet', category: 'Bills', date: '2026-07-08', amount: 799 },
  { id: 52, title: 'Bus pass', category: 'Transport', date: '2026-07-15', amount: 450 },
  { id: 53, title: 'Books', category: 'Other', date: '2026-07-18', amount: 640 },
  { id: 54, title: 'Groceries', category: 'Food', date: '2026-07-20', amount: 990 },
  { id: 55, title: 'Movie tickets', category: 'Fun', date: '2026-07-26', amount: 550 },
]

export const categories = ['Food', 'Bills', 'Transport', 'Fun', 'Other']
