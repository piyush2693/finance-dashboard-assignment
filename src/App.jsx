import React, { useState, useEffect } from 'react'
import Sidebar from './components/Sidebar'
import Topbar from './components/Topbar'
import Dashboard from './pages/Dashboard'
import Transactions from './pages/Transactions'
import Insights from './pages/Insights'
import { useFinance } from './hooks/useFinance'
import { ToastProvider } from './hooks/useToast'
import { useToast } from './hooks/useToast'

function AppInner() {
  const [activePage, setActivePage]   = useState('dashboard')
  const [role, setRole]               = useState('admin')
  const [isDark, setIsDark]           = useState(true)
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const showToast = useToast()

  const { transactions, addTransaction, updateTransaction, deleteTransaction } = useFinance()
  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark)
    document.documentElement.classList.toggle('light', !isDark)
  }, [isDark])

  const handleNavigate = (page) => {
    setActivePage(page)
    setSidebarOpen(false)
  }

  const handleRoleChange = (newRole) => {
    setRole(newRole)
    showToast(
      newRole === 'admin'
        ? '⚡ Switched to Admin — full access'
        : '👁 Switched to Viewer — read-only',
      'info'
    )
  }

  const handleToggleTheme = () => setIsDark(d => !d)

  return (
    <div className="flex min-h-screen" style={{ background: 'var(--bg)' }}>
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 md:hidden"
          style={{ background: 'rgba(0,0,0,0.5)' }}
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <Sidebar
        activePage={activePage}
        onNavigate={handleNavigate}
        role={role}
        onRoleChange={handleRoleChange}
        open={sidebarOpen}
      />
      <div className="flex-1 flex flex-col min-h-screen md:ml-[220px]">
        <Topbar
          activePage={activePage}
          role={role}
          isDark={isDark}
          onToggleTheme={handleToggleTheme}
          onHamburger={() => setSidebarOpen(o => !o)}
        />

        <main className="flex-1">
          {activePage === 'dashboard' && (
            <Dashboard transactions={transactions} onNavigate={handleNavigate} />
          )}
          {activePage === 'transactions' && (
            <Transactions
              transactions={transactions}
              onAdd={addTransaction}
              onUpdate={updateTransaction}
              onDelete={deleteTransaction}
              role={role}
            />
          )}
          {activePage === 'insights' && (
            <Insights transactions={transactions} />
          )}
        </main>
      </div>
    </div>
  )
}

export default function App() {
  return (
    <ToastProvider>
      <AppInner />
    </ToastProvider>
  )
}

