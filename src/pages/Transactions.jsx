import React, { useState, useMemo } from 'react'
import TransactionModal from '../components/TransactionModal'
import { fmt, fmtDate } from '../utils/finance'
import { CATEGORIES } from '../data/transactions'
import { useToast } from '../hooks/useToast'

const PER_PAGE = 8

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

export default function Transactions({ transactions, onAdd, onUpdate, onDelete, role }) {
  const showToast = useToast()
  const [search, setSearch]         = useState('')
  const [typeFilter, setTypeFilter] = useState('')
  const [catFilter, setCatFilter]   = useState('')
  const [sortField, setSortField]   = useState('date')
  const [sortDir, setSortDir]       = useState(-1)
  const [page, setPage]             = useState(1)
  const [modalOpen, setModalOpen]   = useState(false)
  const [editData, setEditData]     = useState(null)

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
        if (sortField === 'date')   return sortDir * b.date.localeCompare(a.date)
        if (sortField === 'amount') return sortDir * (b.amount - a.amount)
        if (sortField === 'description') return sortDir * a.description.localeCompare(b.description)
        return 0
      })
  }, [transactions, search, typeFilter, catFilter, sortField, sortDir])

  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE))
  const currentPage = Math.min(page, totalPages)
  const slice = filtered.slice((currentPage - 1) * PER_PAGE, currentPage * PER_PAGE)

  const toggleSort = (field) => {
    if (sortField === field) setSortDir(d => d * -1)
    else { setSortField(field); setSortDir(-1) }
    setPage(1)
  }

  const sortIndicator = (field) =>
    sortField === field ? (sortDir === -1 ? ' ↓' : ' ↑') : ''

  const openAdd = () => {
    if (!isAdmin) { showToast('🔒 Admin access required', 'error'); return }
    setEditData(null)
    setModalOpen(true)
  }

  const openEdit = (t) => {
    if (!isAdmin) return
    setEditData(t)
    setModalOpen(true)
  }

  const handleDelete = (id) => {
    if (!confirm('Delete this transaction?')) return
    onDelete(id)
    showToast('Transaction deleted', 'info')
  }

  const handleSave = (data) => {
    if (editData) {
      onUpdate(editData.id, data)
      showToast('✓ Transaction updated', 'success')
    } else {
      onAdd(data)
      showToast('✓ Transaction added', 'success')
    }
    setModalOpen(false)
  }

  const exportCSV = () => {
    const rows = [
      ['ID', 'Description', 'Date', 'Amount', 'Type', 'Category'],
      ...filtered.map(t => [t.id, t.description, t.date, t.amount, t.type, t.category])
    ]
    const csv = rows.map(r => r.join(',')).join('\n')
    const a = document.createElement('a')
    a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }))
    a.download = 'transactions.csv'
    a.click()
    showToast('✓ CSV exported', 'success')
  }

  const exportJSON = () => {
    const a = document.createElement('a')
    a.href = URL.createObjectURL(new Blob([JSON.stringify(filtered, null, 2)], { type: 'application/json' }))
    a.download = 'transactions.json'
    a.click()
    showToast('✓ JSON exported', 'success')
  }

  const selectStyle = {
    background: '#0b0f1a',
    border: '1px solid var(--border)',
    color: 'var(--text)',
  }

  return (
    <div className="relative min-h-screen bg-app-bg">

      <div className="fixed inset-0 bg-soft-grid bg-[size:40px_40px] pointer-events-none z-0"></div>
      <div className="fixed inset-0 bg-soft-glow pointer-events-none z-0"></div>
    

    <div className="relative z-10 p-7 page-enter">
      <div className="flex items-baseline gap-2.5 mb-4">
        <div className="font-display text-[1.4rem] font-bold" style={{ color: 'var(--text)' }}>Transactions</div>
        <div className="text-[1rem] font-mono" style={{ color: 'var(--text3)' }}>{filtered.length} records</div>
      </div>
      {isAdmin && (
        <div className="flex gap-2 mb-4">
          {[['↓ Export CSV', exportCSV], ['↓ Export JSON', exportJSON]].map(([label, fn]) => (
            <button
              key={label}
              onClick={fn}
              className="px-3 py-1.5 rounded-lg text-[0.8rem] font-mono border cursor-pointer transition-all duration-150 hover:border-[#6c63ff] hover:text-[#6c63ff]"
              style={{ background: '#0b0f1a', border: '1px solid var(--border)', color: 'var(--text2)' }}
            >
              {label}
            </button>
          ))}
        </div>
      )}
      <div className="flex flex-wrap items-center gap-3 mb-4">
        <div className="relative flex-1 min-w-[160px]">
          <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-[1.5rem]" style={{ color: 'var(--text3)' }}>⌕</span>
          <input
            type="text"
            placeholder="Search transactions…"
            value={search}
            onChange={e => { setSearch(e.target.value); setPage(1) }}
            className="w-full rounded-lg pl-8 pr-3 py-2 text-sm outline-none border font-body transition-colors duration-150"
            style={selectStyle}
            onFocus={e => e.target.style.borderColor = '#6c63ff'}
            onBlur={e => e.target.style.borderColor = 'var(--border)'}
          />
        </div>
<select
  value={typeFilter}
  onChange={e => { setTypeFilter(e.target.value); setPage(1) }}
  className="
    w-full sm:w-auto
    min-w-[140px]
    px-4 py-2.5
    text-sm sm:text-[0.95rem]
    rounded-lg
    outline-none border cursor-pointer font-body
    appearance-none
  "
  style={selectStyle}
>
  <option value="">All Types</option>
  <option value="income">Income</option>
  <option value="expense">Expense</option>
</select>
<select
  value={catFilter}
  onChange={e => { setCatFilter(e.target.value); setPage(1) }}
  className="
    w-full sm:w-auto
    min-w-[160px]
    px-4 py-2.5 pr-10
    text-sm sm:text-[0.95rem]
    rounded-lg
    outline-none border cursor-pointer font-body
    appearance-none
  "
  style={selectStyle}
>
  <option value="">All Categories</option>
  {CATEGORIES.map(c => <option key={c}>{c}</option>)}
</select>
        {[['Date', 'date'], ['Amount', 'amount']].map(([label, field]) => (
          <button
            key={field}
            onClick={() => toggleSort(field)}
            className={`px-3.5 py-2 rounded-lg text-[0.8rem] font-mono border cursor-pointer transition-all duration-150 whitespace-nowrap
              ${sortField === field ? 'text-[#6c63ff]' : ''}`}
            style={{
              background: '#0b0f1a',
              borderColor: sortField === field ? '#6c63ff' : 'var(--border)',
              color: sortField === field ? '#6c63ff' : 'var(--text2)',
            }}
          >
            {label}{sortIndicator(field)}
          </button>
        ))}
        {isAdmin && (
          <button
            onClick={openAdd}
            className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium text-white cursor-pointer transition-all duration-150 hover:opacity-90 hover:-translate-y-px font-body"
            style={{ background: '#6c63ff', border: 'none' }}
          >
            + Add
          </button>
        )}
      </div>
      <div
        className="rounded-xl border overflow-hidden"
        style={{ background: '#0d121f', borderColor: 'var(--border)' }}
      >
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr style={{ background: '#0b0f1a', borderBottom: '1px solid var(--border)' }}>
                {[
                  ['Description', 'description'],
                  ['Date', 'date'],
                  ['Category', null],
                  ['Type', null],
                  ['Amount', 'amount'],
                ].map(([label, field]) => (
                  <th
                    key={label}
                    className={`px-4 py-2.5 text-left text-[0.68rem] font-mono tracking-[0.1em] uppercase select-none
                      ${field ? 'cursor-pointer hover:text-[var(--text2)]' : ''}`}
                    style={{ color: 'var(--text3)' }}
                    onClick={() => field && toggleSort(field)}
                  >
                    {label}{field ? sortIndicator(field) : ''}
                  </th>
                ))}
                {isAdmin && (
                  <th className="px-4 py-2.5 text-left text-[0.68rem] font-mono tracking-[0.1em] uppercase" style={{ color: 'var(--text3)' }}>
                    Actions
                  </th>
                )}
              </tr>
            </thead>
            <tbody>
              {slice.length === 0 ? (
                <tr>
                  <td
                    colSpan={isAdmin ? 6 : 5}
                    className="text-center py-12 text-sm font-mono"
                    style={{ color: 'var(--text3)' }}
                  >
                    No transactions found
                  </td>
                </tr>
              ) : (
                slice.map(t => (
                  <tr
                    key={t.id}
                    className="transition-colors duration-150"
                    style={{ borderBottom: '1px solid var(--border)' }}
                    onMouseEnter={e => e.currentTarget.style.background = '#090d17'}
                    onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                  >
                    <td className="px-4 py-3 text-sm" style={{ color: 'var(--text)' }}>{t.description}</td>
                    <td className="px-4 py-3 text-[0.8rem] font-mono" style={{ color: 'var(--text3)' }}>{fmtDate(t.date)}</td>
                    <td className="px-4 py-3"><CategoryBadge category={t.category} /></td>
                    <td className="px-4 py-3"><TypeBadge type={t.type} /></td>
                    <td
                      className="px-4 py-3 text-sm font-mono font-medium"
                      style={{ color: t.type === 'income' ? '#22c07a' : '#f25c6e' }}
                    >
                      {t.type === 'income' ? '+' : '-'}{fmt(t.amount)}
                    </td>
                    {isAdmin && (
                      <td className="px-4 py-3">
                        <div className="flex gap-1.5">
                          <button
                            onClick={() => openEdit(t)}
                            className="px-2 py-1 rounded text-[0.7rem] font-mono border cursor-pointer transition-all duration-150 hover:border-[#6c63ff] hover:text-[#6c63ff]"
                            style={{ background: 'none', border: '1px solid var(--border)', color: 'var(--text2)' }}
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => handleDelete(t.id)}
                            className="px-2 py-1 rounded text-[0.7rem] font-mono border cursor-pointer transition-all duration-150 hover:border-[#f25c6e] hover:text-[#f25c6e]"
                            style={{ background: 'none', border: '1px solid var(--border)', color: 'var(--text2)' }}
                          >
                            Del
                          </button>
                        </div>
                      </td>
                    )}
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        <div
          className="flex items-center justify-between px-4 py-3 text-[0.78rem] font-mono"
          style={{ borderTop: '1px solid var(--border)', color: 'var(--text3)' }}
        >
          <span>
            {filtered.length === 0
              ? '0 results'
              : `${(currentPage - 1) * PER_PAGE + 1}–${Math.min(currentPage * PER_PAGE, filtered.length)} of ${filtered.length}`}
          </span>
          <div className="flex gap-1">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map(n => (
              <button
                key={n}
                onClick={() => setPage(n)}
                className="w-7 h-7 flex items-center justify-center rounded text-[0.8rem] border cursor-pointer transition-all duration-150"
                style={{
                  background: n === currentPage ? '#6c63ff' : 'none',
                  borderColor: n === currentPage ? '#6c63ff' : 'var(--border)',
                  color: n === currentPage ? '#fff' : 'var(--text2)',
                }}
              >
                {n}
              </button>
            ))}
          </div>
        </div>
      </div>

      <TransactionModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onSave={handleSave}
        editData={editData}
      />
    </div>
    </div>
    
  )
}

