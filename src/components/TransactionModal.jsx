import React, { useState, useEffect } from 'react'
import { CATEGORIES } from '../data/transactions'
import { useToast } from '../hooks/useToast'

const EMPTY = { description: '', amount: '', date: new Date().toISOString().slice(0, 10), type: 'expense', category: 'Food' }

export default function TransactionModal({ open, onClose, onSave, editData }) {
  const [form, setForm] = useState(EMPTY)
  const showToast = useToast()

  useEffect(() => {
    if (editData) setForm({ ...editData, amount: String(editData.amount) })
    else setForm({ ...EMPTY, date: new Date().toISOString().slice(0, 10) })
  }, [editData, open])

  if (!open) return null

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const handleSave = () => {
    if (!form.description.trim() || !form.amount || !form.date) {
      showToast('Please fill all fields', 'error')
      return
    }
    onSave({ ...form, amount: parseFloat(form.amount) })
  }

  return (
    <>
    
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      style={{ background: '#0d121f', backdropFilter: 'blur(6px)' }}
      onClick={e => e.target === e.currentTarget && onClose()}
    >
      <div className="fixed inset-0 bg-soft-grid bg-[size:40px_40px] pointer-events-none z-0"></div>
      <div className="fixed inset-0 bg-soft-glow pointer-events-none z-0"></div>
      <div
        className="w-full max-w-md rounded-xl p-6 shadow-2xl"
        style={{ background: '#090d17', border: '1px solid var(--border2)' }}
      >
        
        <div className="flex items-center justify-between mb-5">
          <div className="font-display text-base font-bold" style={{ color: 'var(--text)' }}>
            {editData ? 'Edit Transaction' : 'Add Transaction'}
          </div>
          <button
            onClick={onClose}
            className="text-xl cursor-pointer border-none bg-transparent leading-none"
            style={{ color: 'var(--text3)' }}
          >
            ×
          </button>
        </div>

        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <label className="text-[0.7rem] font-mono tracking-[0.1em] uppercase" style={{ color: 'var(--text3)' }}>Description</label>
            <input
              className="rounded-lg px-3 py-2 text-sm outline-none border transition-colors duration-150 font-body"
              style={{ background: 'var(--surface2)', border: '1px solid var(--border)', color: 'var(--text)' }}
              value={form.description}
              onChange={e => set('description', e.target.value)}
              placeholder="e.g. Monthly Salary"
              onFocus={e => e.target.style.borderColor = '#6c63ff'}
              onBlur={e => e.target.style.borderColor = 'var(--border)'}
            />
          </div>

          <div className="flex gap-3">
            <div className="flex flex-col gap-1 flex-1">
              <label className="text-[0.7rem] font-mono tracking-[0.1em] uppercase" style={{ color: 'var(--text3)' }}>Amount (₹)</label>
              <input
                type="number"
                className="rounded-lg px-3 py-2 text-sm outline-none border transition-colors font-mono"
                style={{ background: 'var(--surface2)', border: '1px solid var(--border)', color: 'var(--text)' }}
                value={form.amount}
                onChange={e => set('amount', e.target.value)}
                placeholder="0"
                min="0"
                onFocus={e => e.target.style.borderColor = '#6c63ff'}
                onBlur={e => e.target.style.borderColor = 'var(--border)'}
              />
            </div>
            <div className="flex flex-col gap-1 flex-1">
              <label className="text-[0.7rem] font-mono tracking-[0.1em] uppercase" style={{ color: 'var(--text3)' }}>Date</label>
              <input
                type="date"
                className="rounded-lg px-3 py-2 text-sm outline-none border transition-colors font-mono"
                style={{ background: 'var(--surface2)', border: '1px solid var(--border)', color: 'var(--text)' }}
                value={form.date}
                onChange={e => set('date', e.target.value)}
                onFocus={e => e.target.style.borderColor = '#6c63ff'}
                onBlur={e => e.target.style.borderColor = 'var(--border)'}
              />
            </div>
          </div>

          <div className="flex gap-3">
            <div className="flex flex-col gap-1 flex-1">
              <label className="text-[0.7rem] font-mono tracking-[0.1em] uppercase" style={{ color: 'var(--text3)' }}>Type</label>
              <select
                className="rounded-lg px-3 py-2 text-sm outline-none border font-body cursor-pointer"
                style={{ background: 'var(--surface2)', border: '1px solid var(--border)', color: 'var(--text)' }}
                value={form.type}
                onChange={e => set('type', e.target.value)}
              >
                <option value="expense">Expense</option>
                <option value="income">Income</option>
              </select>
            </div>
            <div className="flex flex-col gap-1 flex-1">
              <label className="text-[0.7rem] font-mono tracking-[0.1em] uppercase" style={{ color: 'var(--text3)' }}>Category</label>
              <select
                className="rounded-lg px-3 py-2 text-sm outline-none border font-body cursor-pointer"
                style={{ background: 'var(--surface2)', border: '1px solid var(--border)', color: 'var(--text)' }}
                value={form.category}
                onChange={e => set('category', e.target.value)}
              >
                {CATEGORIES.map(c => <option key={c}>{c}</option>)}
              </select>
            </div>
          </div>
        </div>

        <div className="flex justify-end gap-3 mt-6">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg text-sm font-medium border cursor-pointer transition-all duration-150 font-body"
            style={{ background: 'none', border: '1px solid var(--border)', color: 'var(--text2)' }}
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="px-4 py-2 rounded-lg text-sm font-medium text-white cursor-pointer transition-all duration-150 hover:opacity-90 font-body"
            style={{ background: '#6c63ff', border: 'none' }}
          >
            Save
          </button>
        </div>
      </div>
    </div>
    </>
  )
}
