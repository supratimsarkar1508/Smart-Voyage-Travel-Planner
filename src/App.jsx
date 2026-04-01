// ─── SmartVoyage – Root App Component ────────────────────────────────────
// Made by: Supratim Sarkar | VIT Chennai | 2026

import { useEffect, useCallback } from 'react'
import { AppProvider, useApp } from './context/AppContext.jsx'
import { TripProvider } from './context/TripContext.jsx'
import Navbar from './components/layout/Navbar.jsx'

// ── Pages ─────────────────────────────────────────────────────────────────
import HomePage      from './pages/user/HomePage.jsx'
import ExplorePage   from './pages/user/ExplorePage.jsx'
import FlightsPage   from './pages/user/FlightsPage.jsx'
import ItineraryPage from './pages/user/ItineraryPage.jsx'
import BudgetPage    from './pages/user/BudgetPage.jsx'
import PackingPage   from './pages/user/PackingPage.jsx'
import CurrencyPage  from './pages/user/CurrencyPage.jsx'
import CabPage       from './pages/user/CabPage.jsx'
import ProfilePage   from './pages/admin/ProfilePage.jsx'

// ── Toast ─────────────────────────────────────────────────────────────────
function Toast({ t }) {
  if (!t) return null
  return (
    <div className={`toast ${t.k}`}>
      <span>{t.k === 's' ? '✅' : t.k === 'e' ? '❌' : 'ℹ️'}</span>
      {t.m}
    </div>
  )
}

// ── Inner App (uses context) ──────────────────────────────────────────────
function InnerApp() {
  const { page, goto, toast, toastData, setOnline,
          sharedDate, setSharedDate, sharedDest, setSharedDest } = useApp()

  // Online/offline listener
  useEffect(() => {
    const on  = () => setOnline(true)
    const off = () => setOnline(false)
    window.addEventListener('online',  on)
    window.addEventListener('offline', off)
    return () => {
      window.removeEventListener('online',  on)
      window.removeEventListener('offline', off)
    }
  }, [setOnline])

  // Shared props passed down to pages that need them
  const sharedProps = {
    toast,
    setPage:       (id) => goto(id),
    sharedDate,    setSharedDate,
    sharedDest,    setSharedDest,
  }

  return (
    <div style={{ minHeight: '100vh' }}>
      <Navbar />

      <div className="wrap">
        {page === 'home'      && <HomePage      {...sharedProps} />}
        {page === 'explore'   && <ExplorePage   {...sharedProps} />}
        {page === 'flights'   && <FlightsPage   toast={toast} />}
        {page === 'itinerary' && <ItineraryPage {...sharedProps} />}
        {page === 'budget'    && <BudgetPage    toast={toast} />}
        {page === 'packing'   && <PackingPage   toast={toast} />}
        {page === 'currency'  && <CurrencyPage  toast={toast} />}
        {page === 'cab'       && <CabPage       toast={toast} />}
        {page === 'profile'   && <ProfilePage   toast={toast} />}
      </div>

      <Toast t={toastData} />
    </div>
  )
}

// ── Root App (wraps providers) ────────────────────────────────────────────
export default function App() {
  return (
    <AppProvider>
      <TripProvider>
        <InnerApp />
      </TripProvider>
    </AppProvider>
  )
}
