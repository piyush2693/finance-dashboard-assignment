import React from 'react'

export default function BudgetVsActual({ transactions }) {
  const budgets = {
    Shopping: 20000,
    Utilities: 12000,
    Food: 10000,
    Travel: 15000,
  }
  const categoryTotals = {}

  transactions.forEach(t => {
    if (t.type === 'expense') {
      categoryTotals[t.category] =
        (categoryTotals[t.category] || 0) + t.amount
    }
  })

  const categories = Object.keys(budgets)

  return (
    <div
      className="rounded-xl p-5 border h-full flex flex-col"
      style={{ background: '#0d121f', borderColor: 'var(--border)' }}
    >
      <div className="flex items-baseline gap-2.5 mb-5">
        <div className="font-display text-[1.4rem] font-bold" style={{ color: 'var(--text)' }}>
          Budget vs Actual
        </div>
        <div className="text-[1rem] font-mono" style={{ color: 'var(--text3)' }}>
          spending limits
        </div>
      </div>
      <div className="space-y-4">

        {categories.map(cat => {
          const spent = categoryTotals[cat] || 0
          const budget = budgets[cat]

          const percent = Math.min((spent / budget) * 100, 140)
          const isOver = spent > budget

          return (
            <div key={cat}>
              <div className="flex items-center justify-between mb-1.5">
                <div
                  className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[0.7rem] font-mono cat-${cat.toLowerCase()}`}
                >
                  {cat}
                </div>

                <div className="text-[0.9rem] font-mono">
                  <span style={{ color: isOver ? '#e85a70' : '#5b54e6' }}>
                    ₹{spent.toLocaleString('en-IN')}
                  </span>
                  <span style={{ color: 'var(--text3)' }}>
                    {' '} / ₹{budget.toLocaleString('en-IN')}
                  </span>
                </div>
              </div>
              <div
                className="w-full h-[6px] rounded-full overflow-hidden"
                style={{ background: 'var(--surface3)' }}
              >
                <div
                  className="h-full rounded-full transition-all duration-300"
                  style={{
                    width: `${percent}%`,
                    background: isOver ? '#e85a70' : '#5b54e6'
                  }}
                />
              </div>
              <div className="flex justify-between items-center mt-1">
                <span className="text-[0.9rem] font-mono" style={{ color: 'var(--text3)' }}>
                  {Math.round(percent)}% used
                </span>

                <span
                  className="text-[0.9rem] font-mono"
                  style={{ color: isOver ? '#e85a70' : '#5b54e6' }}
                >
                  {isOver ? 'Over Budget' : 'Within Budget'}
                </span>
              </div>

            </div>
          )
        })}

      </div>
    </div>
  )
}
