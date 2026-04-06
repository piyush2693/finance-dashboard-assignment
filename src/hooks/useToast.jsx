import { createContext, useContext, useState, useCallback } from 'react'

const ToastCtx = createContext(null)

export function ToastProvider({ children }) {
  const [toast, setToast] = useState(null)
  const [timer, setTimer] = useState(null)

  const showToast = useCallback((msg, type = 'info') => {
    if (timer) clearTimeout(timer)
    setToast({ msg, type })
    const t = setTimeout(() => setToast(null), 2800)
    setTimer(t)
  }, [timer])

  return (
    <ToastCtx.Provider value={showToast}>
      {children}
      {toast && (
        <div
          className={`
            fixed bottom-6 right-6 z-[200] max-w-[280px]
            px-4 py-3 rounded-lg text-sm font-mono
            border shadow-xl animate-[fadeUp_0.3s_ease]
            transition-all duration-300
            ${toast.type === 'success' ? 'border-l-[3px] border-l-[#22c07a] border-[var(--border)]' : ''}
            ${toast.type === 'error'   ? 'border-l-[3px] border-l-[#f25c6e] border-[var(--border)]' : ''}
            ${toast.type === 'info'    ? 'border-l-[3px] border-l-[#6c63ff] border-[var(--border)]' : ''}
          `}
          style={{ background: '#0b0f1a', color: 'var(--text)', boxShadow: '0 4px 32px rgba(0,0,0,0.5)' }}
        >
          {toast.msg}
        </div>
      )}
    </ToastCtx.Provider>
  )
}

export const useToast = () => useContext(ToastCtx)
