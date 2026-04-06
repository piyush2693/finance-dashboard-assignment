import React from 'react'
import SummaryCards from '../components/SummaryCards'
import LineChart from '../components/LineChart'
import DonutChart from '../components/DonutChart'
import { fmt, fmtDate } from '../utils/finance'

function CategoryBadge({ category }) {
  return (
    <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[0.7rem] font-mono cat-${category.toLowerCase()}`}>
      {category}
    </span>
  )
}

function TypeBadge({ type }) {
  return (
    <span
      className="inline-flex items-center px-2 py-0.5 rounded text-[0.7rem] font-mono font-medium"
      style={
        type === 'income'
          ? { background: 'rgba(34,192,122,0.15)', color: '#22c07a' }
          : { background: 'rgba(242,92,110,0.15)', color: '#f25c6e' }
      }
    >
      {type}
    </span>
  )
}

export default function Dashboard({ transactions, onNavigate }) {
  const recent = [...transactions]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 5)

  const now = new Date()
  const period = now.toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })

  return (
    <div className="relative min-h-screen bg-app-bg">
      <div className="fixed inset-0 bg-soft-grid bg-[size:40px_40px] pointer-events-none z-0"></div>
      <div className="fixed inset-0 bg-soft-glow pointer-events-none z-0"></div>
      <div className="relative z-10 p-7 page-enter">
        <div className="flex items-baseline gap-2.5 mb-6">
          <div className="font-display text-[1.6rem] font-bold" style={{ color: 'var(--text)' }}>
            Financial Overview
          </div>
          <div className="text-[1rem] font-mono" style={{ color: 'var(--text3)' }}>
            {period}
          </div>
        </div>

        <SummaryCards transactions={transactions} />
        <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-4 mb-6">
          <LineChart transactions={transactions} />
          <DonutChart transactions={transactions} />
        </div>
        <div className="flex items-center justify-between mb-4">
          <div className="font-display text-base font-bold" style={{ color: 'var(--text)' }}>
            Recent Transactions
          </div>
          <button
            onClick={() => onNavigate('transactions')}
            className="px-3 py-1.5 rounded-lg text-sm font-mono border cursor-pointer transition-all duration-150"
            style={{ background: 'var(--surface)', border: '1px solid var(--border)', color: 'var(--text2)' }}
          >
            View All →
          </button>
        </div>

        <div
          className="rounded-xl border overflow-hidden"
          style={{ background: '#0d121f', borderColor: 'var(--border)' }}
        >
          <table className="w-full border-collapse">
            <thead>
              <tr style={{ background: '#0b0f1a', borderBottom: '1px solid var(--border)' }}>
                {['Description', 'Date', 'Category', 'Type', 'Amount'].map(h => (
                  <th
                    key={h}
                    className="px-4 py-2.5 text-left text-[0.68rem] font-mono tracking-[0.1em] uppercase"
                    style={{ color: 'var(--text3)' }}
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {recent.map(t => (
                <tr
                  key={t.id}
                  className="transition-colors duration-150"
                  style={{ borderBottom: '1px solid var(--border)' }}
                  onMouseEnter={e => e.currentTarget.style.background = '#090d17'}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                >
                  <td className="px-4 py-3 text-sm" style={{ color: 'var(--text)' }}>
                    {t.description}
                  </td>
                  <td className="px-4 py-3 text-[0.8rem] font-mono" style={{ color: 'var(--text3)' }}>
                    {fmtDate(t.date)}
                  </td>
                  <td className="px-4 py-3">
                    <CategoryBadge category={t.category} />
                  </td>
                  <td className="px-4 py-3">
                    <TypeBadge type={t.type} />
                  </td>
                  <td
                    className="px-4 py-3 text-sm font-mono font-medium"
                    style={{ color: t.type === 'income' ? '#22c07a' : '#f25c6e' }}
                  >
                    {t.type === 'income' ? '+' : '-'}{fmt(t.amount)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  )
}
