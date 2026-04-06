export const fmt = (n) => '₹' + Number(n).toLocaleString('en-IN')

export const fmtDate = (d) => {
  const dt = new Date(d + 'T00:00:00')
  return dt.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })
}

export const calcSummary = (txs) => {
  const income  = txs.filter(t => t.type === 'income').reduce((a, t) => a + t.amount, 0)
  const expense = txs.filter(t => t.type === 'expense').reduce((a, t) => a + t.amount, 0)
  return { income, expense, balance: income - expense }
}

export const getMonthTxs = (transactions, key) =>
  transactions.filter(t => t.date.startsWith(key))

export const getCategoryStyle = (category) =>
  `cat-${category.toLowerCase()}`
