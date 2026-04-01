// ─── SmartVoyage – Admin Layout Wrapper ──────────────────────────────────
// Made by: Supratim Sarkar | VIT Chennai | 2026

import { useApp } from '../../context/AppContext.jsx'

export default function AdminLayout({ children, title }) {
  const { goto } = useApp()
  return (
    <div className="page">
      <div style={{ background: 'rgba(201,168,76,.06)', borderBottom: '1px solid rgba(201,168,76,.12)', padding: '12px 32px', display: 'flex', alignItems: 'center', gap: 12 }}>
        <button onClick={() => goto('home')} style={{ background: 'none', border: 'none', color: 'var(--gold)', cursor: 'pointer', fontSize: 13, display: 'flex', alignItems: 'center', gap: 6 }}>
          ← Back
        </button>
        <span style={{ opacity: .3, fontSize: 13 }}>|</span>
        <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--gold2)' }}>👤 {title || 'Profile'}</span>
      </div>
      {children}
    </div>
  )
}
