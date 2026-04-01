// ─── SmartVoyage – Trip Context (Budget, Packing, Expenses) ─────────────
// Made by: Supratim Sarkar | VIT Chennai | 2026

import { createContext, useContext, useState } from 'react'
import { TODAYSTR } from '../api/client.js'

const TripContext = createContext(null)

export function TripProvider({ children }) {
  // Budget
  const [budget, setBudget] = useState({
    total: 50000, transport: 8000, hotel: 16000,
    food: 8000, activities: 6000, misc: 3000,
  })
  const [expenses, setExpenses] = useState([
    { id: 1, cat: 'food',      desc: 'Restaurant dinner', amt: 1200, date: TODAYSTR },
    { id: 2, cat: 'transport', desc: 'Auto rickshaw',     amt: 120,  date: TODAYSTR },
    { id: 3, cat: 'activities',desc: 'Museum ticket',     amt: 300,  date: TODAYSTR },
  ])
  const [tripDays, setTripDays] = useState(5)

  const addExpense    = (exp) => setExpenses(e => [...e, { ...exp, id: Date.now() }])
  const removeExpense = (id) => setExpenses(e => e.filter(x => x.id !== id))

  // Packing
  const [packChecked,   setPackChecked]   = useState({})
  const [packGenerated, setPackGenerated] = useState(false)
  const [packDest,      setPackDest]      = useState('Goa')
  const [packList,      setPackList]      = useState(null)

  const togglePack = (cat, item) =>
    setPackChecked(c => ({ ...c, [`${cat}:${item}`]: !c[`${cat}:${item}`] }))

  const resetPack = () => {
    setPackChecked({})
    setPackGenerated(false)
    setPackList(null)
  }

  // Itinerary custom acts
  const [customActs,  setCustomActs]  = useState({})
  const [removedActs, setRemovedActs] = useState({})

  const removeAct = (destDay, id) => {
    if (id.startsWith('b-'))
      setRemovedActs(r => ({ ...r, [destDay]: new Set([...(r[destDay] || []), id]) }))
    else
      setCustomActs(c => ({ ...c, [destDay]: (c[destDay] || []).filter(a => a.id !== id) }))
  }

  const addAct = (destDay, act) =>
    setCustomActs(c => ({ ...c, [destDay]: [...(c[destDay] || []), { ...act, id: `c-${Date.now()}` }] }))

  return (
    <TripContext.Provider value={{
      budget, setBudget, tripDays, setTripDays,
      expenses, addExpense, removeExpense,
      packChecked, togglePack, packGenerated, setPackGenerated,
      packDest, setPackDest, packList, setPackList, resetPack,
      customActs, removedActs, removeAct, addAct,
    }}>
      {children}
    </TripContext.Provider>
  )
}

export function useTrip() {
  const ctx = useContext(TripContext)
  if (!ctx) throw new Error('useTrip must be used inside <TripProvider>')
  return ctx
}

export default TripContext
