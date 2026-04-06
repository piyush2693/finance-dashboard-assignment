import React from 'react'
import { fmt } from '../utils/finance'
import { CATEGORY_COLORS } from '../data/transactions'

export default function DonutChart({ transactions }) {
  const expenses = transactions.filter(t => t.type === 'expense')
  const cats = {}
  expenses.forEach(t => { cats[t.category] = (cats[t.category] || 0) + t.amount })
  const total = Object.values(cats).reduce((a, b) => a + b, 0) || 1
  const entries = Object.entries(cats).sort((a, b) => b[1] - a[1])

  const cx = 100, cy = 100, r = 100, ir = 65
  let angle = -Math.PI / 2
  const paths = entries.map(([cat, val]) => {
    const sweep = (val / total) * Math.PI * 2
    const x1 = cx + r * Math.cos(angle), y1 = cy + r * Math.sin(angle)
    const x2 = cx + r * Math.cos(angle + sweep), y2 = cy + r * Math.sin(angle + sweep)
    const ix1 = cx + ir * Math.cos(angle), iy1 = cy + ir * Math.sin(angle)
    const ix2 = cx + ir * Math.cos(angle + sweep), iy2 = cy + ir * Math.sin(angle + sweep)
    const lg = sweep > Math.PI ? 1 : 0
    const color = CATEGORY_COLORS[cat] || '#545770'
    const d = `M${ix1},${iy1} L${x1},${y1} A${r},${r} 0 ${lg},1 ${x2},${y2} L${ix2},${iy2} A${ir},${ir} 0 ${lg},0 ${ix1},${iy1}`
    angle += sweep
    return { cat, val, color, d }
  })

  return (
    <div
      className="rounded-xl p-5 border"
      style={{ background: '#0d121f', borderColor: 'var(--border)' }}
    >
      <div className="mb-5">
        <div className="font-display text-[1.4rem] font-bold" style={{ color: 'var(--text)' }}>Spending</div>
        <div className="text-[1rem] font-mono mt-0.5" style={{ color: 'var(--text3)' }}>by category</div>
      </div>

      <div className="relative flex items-center justify-center" style={{ height: 200 }}>
        <svg viewBox="0 0 200 200" width="160" height="200">
          {paths.map(({ cat, val, color, d }) => (
            <path
              key={cat}
              d={d}
              fill={color}
              opacity="0.85"
              style={{ cursor: 'pointer', transition: 'opacity 0.15s' }}
              onMouseEnter={e => e.target.style.opacity = 1}
              onMouseLeave={e => e.target.style.opacity = 0.85}
            >
              <title>{cat}: {fmt(val)} ({Math.round(val / total * 100)}%)</title>
            </path>
          ))}
          <circle cx={cx} cy={cy} r={ir - 1} fill="var(--surface)" />
        </svg>
        <div className="absolute text-center pointer-events-none">
          <div className="font-display text-[1.3rem] font-bold" style={{ color: 'var(--text)' }}>{fmt(total)}</div>
          <div className="text-[0.65rem] font-mono" style={{ color: 'var(--text3)' }}>TOTAL</div>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-3">
        {entries.slice(0, 6).map(([cat, val]) => (
          <div key={cat} className="flex items-center gap-2 text-[0.85rem] font-mono" style={{ color: 'var(--text2)' }}>
            <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: CATEGORY_COLORS[cat] || '#545770' }} />
            <span className="truncate">{cat}</span>
            <span className="ml-auto" style={{ color: 'var(--text3)' }}>{Math.round(val / total * 100)}%</span>
          </div>
        ))}
      </div>
    </div>
  )
}
