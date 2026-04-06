import { useState, useCallback } from 'react'
import { INITIAL_TRANSACTIONS } from '../data/transactions'

let _nextId = 26

export function useFinance() {
  const [transactions, setTransactions] = useState(INITIAL_TRANSACTIONS)

  const addTransaction = useCallback((data) => {
    setTransactions(prev => [...prev, { ...data, id: _nextId++ }])
  }, [])

  const updateTransaction = useCallback((id, data) => {
    setTransactions(prev => prev.map(t => t.id === id ? { ...t, ...data } : t))
  }, [])

  const deleteTransaction = useCallback((id) => {
    setTransactions(prev => prev.filter(t => t.id !== id))
  }, [])

  return { transactions, addTransaction, updateTransaction, deleteTransaction }
}
