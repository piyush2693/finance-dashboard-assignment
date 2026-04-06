import React, { useState } from 'react'
import { calcSummary, getMonthTxs, fmt } from '../utils/finance'
import { MONTHS, MONTH_KEYS } from '../data/transactions'

export default function LineChart({ transactions }) {

  const W = 700, H = 300, PL = 50, PR = 20, PT = 20, PB = 35
  const gW = W - PL - PR, gH = H - PT - PB

  const [hoverIndex, setHoverIndex] = useState(null)
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })

  const incomes  = MONTH_KEYS.map(m => calcSummary(getMonthTxs(transactions, m)).income)
  const expenses = MONTH_KEYS.map(m => calcSummary(getMonthTxs(transactions, m)).expense)
  const balances = MONTH_KEYS.map(m => calcSummary(getMonthTxs(transactions, m)).balance)

  const allVals = [...incomes, ...expenses, ...balances].filter(v => v > 0)
  const maxV = allVals.length ? Math.max(...allVals) * 1.1 : 100000
  const minV = Math.min(...balances.filter(v => v < 0), 0)
  const range = maxV - minV || 1

  const xPos = (i) => PL + (i / (MONTH_KEYS.length - 1)) * gW
  const yPos = (v) => PT + gH - ((v - minV) / range) * gH

  const handleMouseMove = (e) => {
    const svg = e.currentTarget
    const rect = svg.getBoundingClientRect()

    const scaleX = W / rect.width
    const scaleY = H / rect.height

    const x = (e.clientX - rect.left) * scaleX
    const y = (e.clientY - rect.top) * scaleY

    setMousePos({ x, y })

    let closestIndex = 0
    let minDist = Infinity

    for (let i = 0; i < MONTH_KEYS.length; i++) {
      const px = xPos(i)
      const dist = Math.abs(px - x)

      if (dist < minDist) {
        minDist = dist
        closestIndex = i
      }
    }

    setHoverIndex(closestIndex)
  }

  const linePath = (arr, color, id) => {
    const pts = arr.map((v, i) => `${xPos(i)},${yPos(v)}`)
    const areaD = `M${xPos(0)},${yPos(0)} L${pts.join(' L')} L${xPos(MONTH_KEYS.length - 1)},${H - PB} L${xPos(0)},${H - PB} Z`

    return (
      <g key={id}>
        <defs>
          <linearGradient id={`grad${id}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity="0.18" />
            <stop offset="100%" stopColor={color} stopOpacity="0" />
          </linearGradient>
        </defs>

        <path d={areaD} fill={`url(#grad${id})`} />

        <polyline
          points={pts.join(' ')}
          fill="none"
          stroke={color}
          strokeWidth="2.5"
          strokeLinejoin="round"
          strokeLinecap="round"
        />

        {arr.map((v, i) => (
          <circle
            key={i}
            cx={xPos(i)}
            cy={yPos(v)}
            r={hoverIndex === i ? 6 : 4}
            fill={color}
          />
        ))}
      </g>
    )
  }

  const gridLines = [0, 0.25, 0.5, 0.75, 1].map((t, i) => {
    const v = minV + t * range
    const y = yPos(v)
    const label = v >= 1000 ? '₹' + (v / 1000).toFixed(0) + 'k' : '₹' + v

    return (
      <g key={i}>
        <line
          x1={PL}
          y1={y}
          x2={W - PR}
          y2={y}
          stroke="rgba(255,255,255,0.05)"
          strokeDasharray="4,4"
        />
        <text
          x={PL - 8}
          y={y + 5}
          textAnchor="end"
          fontSize="12"
          fill="var(--text3)"
          fontFamily="DM Mono"
        >
          {label}
        </text>
      </g>
    )
  })

  return (
    <div
      className="rounded-xl p-6 border"
      style={{ background: '#0d121f', borderColor: 'var(--border)' }}
    >
      <div className="flex items-start justify-between mb-6">
        <div>
          <div className="font-display text-[1.4rem] font-bold" style={{ color: 'var(--text)' }}>
            Balance Trend
          </div>
          <div className="text-[1rem] font-mono mt-1" style={{ color: 'var(--text3)' }}>
            6 months · cumulative
          </div>
        </div>

        <div className="flex gap-5">
          {[['Balance', '#6c63ff'], ['Income', '#22c07a'], ['Expense', '#f25c6e']].map(([label, color]) => (
            <div key={label} className="flex items-center gap-2 text-[0.85rem] font-mono" style={{ color: 'var(--text2)' }}>
              <div className="w-2.5 h-2.5 rounded-full" style={{ background: color }} />
              {label}
            </div>
          ))}
        </div>
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        width="100%"
        height={H}
        overflow="visible"
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setHoverIndex(null)}
      >
        {gridLines}

        {linePath(incomes, '#22c07a', 'inc')}
        {linePath(expenses, '#f25c6e', 'exp')}
        {linePath(balances, '#6c63ff', 'bal')}
        {MONTHS.map((m, i) => (
          <text
            key={i}
            x={xPos(i)}
            y={H - 5}
            textAnchor="middle"
            fontSize="14"
            fill="var(--text3)"
            fontFamily="DM Mono"
          >
            {m}
          </text>
        ))}
        {hoverIndex !== null && (
          <>
            <line
              x1={xPos(hoverIndex)}
              y1={PT}
              x2={xPos(hoverIndex)}
              y2={H - PB}
              stroke="#475569"
              strokeDasharray="3 3"
            />

            <g
              transform={`translate(${mousePos.x + 14}, ${mousePos.y - 12})`}
              style={{
                pointerEvents: 'none',
                filter: 'drop-shadow(0 12px 24px rgba(0,0,0,0.6))'
              }}
            >
              <rect width="200" height="95" rx="12" fill="#020617" stroke="rgba(255,255,255,0.12)" />

              <text x="100" y="20" textAnchor="middle" fontSize="15" fill="#94a3b8" fontWeight="600">
                {MONTHS[hoverIndex]}
              </text>

              <text x="100" y="40" textAnchor="middle" fontSize="14" fill="#22c07a">
                Income: {fmt(incomes[hoverIndex])}
              </text>

              <text x="100" y="58" textAnchor="middle" fontSize="14" fill="#f25c6e">
                Expense: {fmt(expenses[hoverIndex])}
              </text>

              <text x="100" y="76" textAnchor="middle" fontSize="14" fill="#6c63ff">
                Balance: {fmt(balances[hoverIndex])}
              </text>
            </g>
          </>
        )}
      </svg>
    </div>
  )
}
