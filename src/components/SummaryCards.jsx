import React from 'react'
import { fmt } from '../utils/finance'

function Card({ type, label, value, change, changeClass, icon, colorClass }) {
  return (
    <div
      className={`relative overflow-hidden rounded-xl p-5 border transition-all duration-200 hover:-translate-y-0.5 hover:shadow-2xl ${colorClass}`}
      style={{ background: '#0d121f', borderColor: 'var(--border)' }}
    >
      <div
        className="absolute top-0 left-0 right-0 h-0.5"
        style={{
          background: `linear-gradient(90deg, ${
            type === 'income'  ? '#22c07a' :
            type === 'expense' ? '#f25c6e' :
            type === 'savings' ? '#f0c040' : '#6c63ff'
          }, transparent)`,
        }}
      />
      <div className="text-[0.9rem] font-mono tracking-[0.1em] uppercase mb-3" style={{ color: 'var(--text3)' }}>
        {label}
      </div>
      <div
        className="font-display text-[1.5rem] font-bold tracking-tight mb-1.5"
        style={{
          color: type === 'income' ? '#22c07a' : type === 'expense' ? '#f25c6e' : 'var(--text)',
        }}
      >
        {value}
      </div>
      <div className={`text-[0.8rem] font-mono flex items-center gap-1 ${changeClass}`}>
        {change}
      </div>
      <span className="absolute top-5 right-5 text-2xl opacity-[0.18]">{icon}</span>
    </div>
  )
}

export default function SummaryCards({ transactions }) {
  const income  = transactions.filter(t => t.type === 'income').reduce((a, t) => a + t.amount, 0)
  const expense = transactions.filter(t => t.type === 'expense').reduce((a, t) => a + t.amount, 0)
  const balance = income - expense
  const savings = income > 0 ? Math.round((balance / income) * 100) : 0

  const savingsLabel =
    savings >= 30 ? '🎯 Excellent savings!' :
    savings >= 15 ? '📈 Good progress' : '💡 Try to save more'

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      <Card
        type="balance"
        label="Total Balance"
        value={fmt(balance)}
        change="↑ all-time"
        changeClass="text-[#22c07a]"
        icon="◈"
      />
      <Card
        type="income"
        label="Total Income"
        value={fmt(income)}
        change="↑ total earned"
        changeClass="text-[#22c07a]"
        icon="↑"
      />
      <Card
        type="expense"
        label="Total Expenses"
        value={fmt(expense)}
        change="↓ total spent"
        changeClass="text-[#f25c6e]"
        icon="↓"
      />
      <Card
        type="savings"
        label="Savings Rate"
        value={`${savings}%`}
        change={savingsLabel}
        changeClass=""
        icon="◎"
      />
    </div>
  )
}

