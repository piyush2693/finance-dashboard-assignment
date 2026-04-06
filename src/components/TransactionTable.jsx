import React, { useState, useMemo } from 'react'
import { fmt, fmtDate, getCategoryStyle } from '../utils/finance'
import { useToast } from '../hooks/useToast'

const PER_PAGE = 8

export default function TransactionTable({ transactions, role, onEdit, onDelete, onAdd }) {
  const [search, setSearch]     = useState('')
  const [typeFilter, setType]   = useState('')
  const [catFilter, setCat]     = useState('')
  const [sortField, setSortField] = useState('date')
  const [sortDir, setSortDir]   = useState(-1)
  const [page, setPage]         = useState(1)
  const showToast = useToast()

  const isAdmin = role === 'admin'

  const filtered = useMemo(() => {
    return transactions
      .filter(t => {
        if (search && !t.description.toLowerCase().includes(search.toLowerCase()) &&
            !t.category.toLowerCase().includes(search.toLowerCase())) return false
        if (typeFilter && t.type !== typeFilter) return false
        if (catFilter && t.category !== catFilter) return false
        return true
      })
      .sort((a, b) => {
        if (sortField === 'date')        return sortDir * b.date.localeCompare(a.date)
        if (sortField === 'amount')      return sortDir * (b.amount - a.amount)
        if (sortField === 'description') return sortDir * a.description.localeCompare(b.description)
        return 0
      })
  }, [transactions, search, typeFilter, catFilter, sortField, sortDir])

  const total = filtered.length
  const pages = Math.ceil(total / PER_PAGE) || 1
  const safePage = Math.min(page, pages)
  const slice = filtered.slice((safePage - 1) * PER_PAGE, safePage * PER_PAGE)

  const toggleSort = (field) => {
    if (sortField === field) setSortDir(d => d * -1)
    else { setSortField(field); setSortDir(-1) }
    setPage(1)
  }

  const handleDelete = (id) => {
    if (!window.confirm('Delete this transaction?')) return
    onDelete(id)
    showToast('Transaction deleted', 'info')
  }

  const exportCSV = () => {
    const rows = [['ID', 'Description', 'Date', 'Amount', 'Type', 'Category'],
      ...filtered.map(t => [t.id, t.description, t.date, t.amount, t.type, t.category])]
    const csv = rows.map(r => r.join(',')).join('\n')
    const a = document.createElement('a')
    a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }))
    a.download = 'transactions.csv'; a.click()
    showToast('✓ CSV exported', 'success')
  }

  const exportJSON = () => {
    const a = document.createElement('a')
    a.href = URL.createObjectURL(new Blob([JSON.stringify(filtered, null, 2)], { type: 'application/json' }))
    a.download = 'transactions.json'; a.click()
    showToast('✓ JSON exported', 'success')
  }

  const SortTh = ({ field, children }) => (
    <th
      onClick={() => toggleSort(field)}
      className="px-4 py-2.5 text-left text-[0.68rem] font-mono tracking-[0.1em] uppercase cursor-pointer select-none whitespace-nowrap hover:opacity-80 transition-opacity"
      style={{ color: 'var(--text3)' }}
    >
      {children}
      {sortField === field && (sortDir === -1 ? ' ↓' : ' ↑')}
    </th>
  )

  return (
    <div>
      <div className="flex gap-2 mb-3">
        {['↓ Export CSV', '↓ Export JSON'].map((label, i) => (
          <button
            key={label}
            onClick={i === 0 ? exportCSV : exportJSON}
            className="px-3 py-1.5 rounded-lg text-[0.75rem] font-mono border cursor-pointer transition-all duration-150 hover:opacity-80"
            style={{ background: '#0d121f', border: '1px solid var(--border)', color: 'var(--text2)' }}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="flex flex-wrap gap-3 mb-4 items-center">
        <div className="flex-1 min-w-[160px] relative">
          <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-sm" style={{ color: 'var(--text3)' }}>⌕</span>
          <input
            type="text"
            placeholder="Search transactions…"
            value={search}
            onChange={e => { setSearch(e.target.value); setPage(1) }}
            className="w-full pl-8 pr-3 py-2 rounded-lg text-sm outline-none border transition-colors font-body"
            style={{ background: 'var(--surface)', border: '1px solid var(--border)', color: 'var(--text)' }}
            onFocus={e => e.target.style.borderColor = '#6c63ff'}
            onBlur={e => e.target.style.borderColor = 'var(--border)'}
          />
        </div>

        {[
          { value: typeFilter, onChange: v => { setType(v); setPage(1) }, options: [['', 'All Types'], ['income', 'Income'], ['expense', 'Expense']] },
          { value: catFilter,  onChange: v => { setCat(v);  setPage(1) }, options: [['', 'All Categories'], ['Food','Food'],['Transport','Transport'],['Salary','Salary'],['Freelance','Freelance'],['Shopping','Shopping'],['Utilities','Utilities'],['Entertainment','Entertainment'],['Health','Health'],['Other','Other']] },
        ].map((sel, i) => (
          <select
            key={i}
            value={sel.value}
            onChange={e => sel.onChange(e.target.value)}
            className="px-3 py-2  rounded-lg text-sm outline-none border cursor-pointer font-body"
            style={{ background: 'var(--surface)', border: '1px solid var(--border)', color: 'var(--text)' }}
          >
            {sel.options.map(([val, label]) => <option key={val} value={val}>{label}</option>)}
          </select>
        ))}

        {isAdmin && (
          <button
            onClick={() => onAdd()}
            className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium text-white border-none cursor-pointer transition-all duration-150 hover:opacity-90 hover:-translate-y-px font-body"
            style={{ background: '#6c63ff' }}
          >
            + Add
          </button>
        )}
      </div>
      <div className="rounded-xl overflow-hidden border" style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}>
        <table className="w-full border-collapse">
          <thead>
            <tr style={{ background: 'var(--surface2)', borderBottom: '1px solid var(--border)' }}>
              <SortTh field="description">Description</SortTh>
              <SortTh field="date">Date</SortTh>
              <th className="px-4 py-2.5 text-left text-[0.68rem] font-mono tracking-[0.1em] uppercase" style={{ color: 'var(--text3)' }}>Category</th>
              <th className="px-4 py-2.5 text-left text-[0.68rem] font-mono tracking-[0.1em] uppercase" style={{ color: 'var(--text3)' }}>Type</th>
              <SortTh field="amount">Amount</SortTh>
              {isAdmin && <th className="px-4 py-2.5 text-left text-[0.68rem] font-mono tracking-[0.1em] uppercase" style={{ color: 'var(--text3)' }}>Actions</th>}
            </tr>
          </thead>
          <tbody>
            {slice.length === 0 ? (
              <tr>
                <td colSpan={isAdmin ? 6 : 5} className="text-center py-12 text-sm font-mono" style={{ color: 'var(--text3)' }}>
                  No transactions found
                </td>
              </tr>
            ) : slice.map(t => (
              <tr
                key={t.id}
                className="border-b last:border-b-0 transition-colors duration-150"
                style={{ borderColor: 'var(--border)' }}
                onMouseEnter={e => e.currentTarget.style.background = 'var(--surface2)'}
                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
              >
                <td className="px-4 py-3 text-sm" style={{ color: 'var(--text)' }}>{t.description}</td>
                <td className="px-4 py-3 text-[0.8rem] font-mono" style={{ color: 'var(--text3)' }}>{fmtDate(t.date)}</td>
                <td className="px-4 py-3">
                  <span className={`inline-flex items-center px-2 py-0.5 rounded text-[0.7rem] font-mono ${getCategoryStyle(t.category)}`}>
                    {t.category}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <span
                    className="inline-flex items-center px-2 py-0.5 rounded text-[0.7rem] font-mono font-medium"
                    style={
                      t.type === 'income'
                        ? { background: 'rgba(34,192,122,0.15)', color: '#22c07a' }
                        : { background: 'rgba(242,92,110,0.15)', color: '#f25c6e' }
                    }
                  >
                    {t.type}
                  </span>
                </td>
                <td className="px-4 py-3 font-mono font-medium text-sm"
                  style={{ color: t.type === 'income' ? '#22c07a' : '#f25c6e' }}
                >
                  {t.type === 'income' ? '+' : '-'}{fmt(t.amount)}
                </td>
                {isAdmin && (
                  <td className="px-4 py-3">
                    <div className="flex gap-1.5">
                      <button
                        onClick={() => onEdit(t)}
                        className="px-2 py-1 rounded text-[0.7rem] font-mono border cursor-pointer transition-all duration-150"
                        style={{ background: 'none', border: '1px solid var(--border)', color: 'var(--text2)' }}
                        onMouseEnter={e => { e.target.style.borderColor = '#6c63ff'; e.target.style.color = '#6c63ff' }}
                        onMouseLeave={e => { e.target.style.borderColor = 'var(--border)'; e.target.style.color = 'var(--text2)' }}
                      >Edit</button>
                      <button
                        onClick={() => handleDelete(t.id)}
                        className="px-2 py-1 rounded text-[0.7rem] font-mono border cursor-pointer transition-all duration-150"
                        style={{ background: 'none', border: '1px solid var(--border)', color: 'var(--text2)' }}
                        onMouseEnter={e => { e.target.style.borderColor = '#f25c6e'; e.target.style.color = '#f25c6e' }}
                        onMouseLeave={e => { e.target.style.borderColor = 'var(--border)'; e.target.style.color = 'var(--text2)' }}
                      >Del</button>
                    </div>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
        <div
          className="flex items-center justify-between px-4 py-3 text-[0.78rem] font-mono border-t"
          style={{ borderColor: 'var(--border)', color: 'var(--text3)' }}
        >
          <span>{total === 0 ? '0' : `${(safePage - 1) * PER_PAGE + 1}–${Math.min(safePage * PER_PAGE, total)}`} of {total}</span>
          <div className="flex gap-1">
            {Array.from({ length: pages }, (_, i) => i + 1).map(p => (
              <button
                key={p}
                onClick={() => setPage(p)}
                className="w-7 h-7 flex items-center justify-center rounded text-[0.8rem] border cursor-pointer transition-all duration-150"
                style={p === safePage
                  ? { background: '#6c63ff', borderColor: '#6c63ff', color: '#fff' }
                  : { background: 'none', border: '1px solid var(--border)', color: 'var(--text2)' }
                }
              >{p}</button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

