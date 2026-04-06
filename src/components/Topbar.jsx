import React from 'react'

const PAGE_TITLES = {
  dashboard:    'Dashboard',
  transactions: 'Transactions',
  insights:     'Insights',
}
const PAGE_CRUMBS = {
  dashboard:    'zorvyn / overview',
  transactions: 'zorvyn / transactions',
  insights:     'zorvyn / insights',
}

export default function Topbar({ activePage, role, isDark, onToggleTheme, onHamburger }) {
  return (
    <header
      className="sticky top-0 z-40 flex items-center justify-between px-7 h-[61px] backdrop-blur-md"
      style={{
        background: '#090d17',
        borderBottom: '1px solid var(--border)',
      }}
    >
      <div className="flex items-center gap-3">
        <button
          className="md:hidden w-9 h-9 flex items-center justify-center rounded-lg border text-lg cursor-pointer"
          style={{ border: '1px solid var(--border)', background: 'none', color: 'var(--text2)' }}
          onClick={onHamburger}
        >
          ☰
        </button>
        <div>
          <div className="font-display text-[1.15rem] font-bold tracking-tight" style={{ color: 'var(--text)' }}>
            {PAGE_TITLES[activePage]}
          </div>
          <div className="text-[0.75rem] font-mono" style={{ color: 'var(--text3)' }}>
            {PAGE_CRUMBS[activePage]}
          </div>
        </div>
      </div>
      <div className="flex items-center gap-3">
        

        <span
          className={`px-2.5 py-1 rounded-full text-[0.7rem] font-mono border tracking-[0.05em]`}
          style={
            role === 'admin'
              ? { background: 'rgba(108,99,255,0.15)', color: '#9b94ff', border: '1px solid rgba(108,99,255,0.3)' }
              : { background: 'rgba(240,192,64,0.12)', color: '#f0c040', border: '1px solid rgba(240,192,64,0.3)' }
          }
        >
          {role.toUpperCase()}
        </span>

        <div
          className="w-9 h-9 rounded-full flex items-center justify-center font-display font-bold text-xs text-white cursor-pointer select-none"
          style={{ background: 'linear-gradient(135deg,#6c63ff,#a78bfa)' }}
          title="Piyush Kumar"
        >
          PK
        </div>
      </div>
    </header>
  )
}

