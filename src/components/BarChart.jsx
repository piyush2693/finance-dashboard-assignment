import React from 'react'
import { calcSummary, getMonthTxs } from '../utils/finance'
import { MONTHS, MONTH_KEYS } from '../data/transactions'

export default function BarChart({ transactions }) {
  const W = 500, H = 200, PL = 50, PR = 16, PT = 16, PB = 30
  const gW = W - PL - PR, gH = H - PT - PB

  const incomes  = MONTH_KEYS.map(m => calcSummary(getMonthTxs(transactions, m)).income)
  const expenses = MONTH_KEYS.map(m => calcSummary(getMonthTxs(transactions, m)).expense)
  const maxV = Math.max(...incomes, ...expenses) * 1.1 || 100000
  const barW = gW / MONTH_KEYS.length
  const pad = barW * 0.15

  const yPos = (v) => PT + gH - (v / maxV) * gH
  const barH = (v) => (v / maxV) * gH

  return (
    <div
      className="rounded-xl p-5 border h-full flex flex-col"
      style={{ background: '#0d121f', borderColor: 'var(--border)' }}
    >
      <div className="flex items-start justify-between mb-5">
        <div>
          <div className="font-display text-[1.4rem] font-bold" style={{ color: 'var(--text)' }}>Monthly Overview</div>
          <div className="text-[1rem] font-mono mt-0.5" style={{ color: 'var(--text3)' }}>Income vs Expenses</div>
        </div>
        <div className="flex gap-3">
          {[['Income', '#22c07a'], ['Expense', '#f25c6e']].map(([label, color]) => (
            <div key={label} className="flex items-center gap-1 text-[1rem] font-mono" style={{ color: 'var(--text2)' }}>
              <div className="w-1.5 h-1.5 rounded-full" style={{ background: color }} />
              {label}
            </div>
          ))}
        </div>
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" height={H} overflow="visible">
        {[0, 0.25, 0.5, 0.75, 1].map((t, i) => {
          const v = t * maxV
          const y = yPos(v)
          return (
            <g key={i}>
              <line x1={PL} y1={y} x2={W - PR} y2={y} stroke="var(--border)" strokeWidth="0.5" strokeDasharray="4,4" />
              <text x={PL - 4} y={y + 4} textAnchor="end" fontSize="15" fill="var(--text3)" fontFamily="DM Mono">
                {v >= 1000 ? '₹' + (v / 1000).toFixed(0) + 'k' : ''}
              </text>
            </g>
          )
        })}
        {MONTH_KEYS.map((m, i) => {
          const x = PL + i * barW
          const ih = barH(incomes[i]), iy = yPos(incomes[i])
          const eh = barH(expenses[i]), ey = yPos(expenses[i])
          const halfW = (barW - pad * 2) / 2 - 1
          return (
            <g key={m}>
              <rect x={x + pad} y={iy} width={halfW} height={ih} fill="#22c07a" rx="2" opacity="0.8">
                <title>Income {MONTHS[i]}: ₹{incomes[i].toLocaleString('en-IN')}</title>
              </rect>
              <rect x={x + pad + halfW + 1} y={ey} width={halfW} height={eh} fill="#f25c6e" rx="2" opacity="0.8">
                <title>Expense {MONTHS[i]}: ₹{expenses[i].toLocaleString('en-IN')}</title>
              </rect>
              <text x={x + barW / 2} y={H - 4} textAnchor="middle" fontSize="15" fill="var(--text3)" fontFamily="DM Mono">
                {MONTHS[i]}
              </text>
            </g>
          )
        })}
      </svg>
    </div>
  )
}
