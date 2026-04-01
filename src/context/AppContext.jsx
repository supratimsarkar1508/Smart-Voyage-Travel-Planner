// ─── SmartVoyage – App Context (Global State) ────────────────────────────
// Made by: Supratim Sarkar | VIT Chennai | 2026

import { createContext, useContext, useState, useCallback } from 'react'

const AppContext = createContext(null)

export function AppProvider({ children }) {
  const [page, setPage]           = useState('home')
  const [sharedDest, setSharedDest] = useState('')
  const [sharedDate, setSharedDate] = useState('')
  const [toastData, setToastData] = useState(null)
  const [online, setOnline]       = useState(navigator.onLine)

  const toast = useCallback((m, k = 's') => {
    setToastData({ m, k })
    setTimeout(() => setToastData(null), 2800)
  }, [])

  const goto = useCallback((id, dest, date) => {
    setPage(id)
    if (dest) { setSharedDest(dest) }
    if (date)  { setSharedDate(date) }
    window.scrollTo(0, 0)
  }, [])

  return (
    <AppContext.Provider value={{
      page, setPage, goto,
      sharedDest, setSharedDest,
      sharedDate, setSharedDate,
      toastData,  toast,
      online,     setOnline,
    }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used inside <AppProvider>')
  return ctx
}

export default AppContext
