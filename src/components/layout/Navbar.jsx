// ─── SmartVoyage – Navbar (Top + Bottom) ─────────────────────────────────
// Made by: Supratim Sarkar | VIT Chennai | 2026

import { useApp } from '../../context/AppContext.jsx'

const NAV_ITEMS = [
  { id:'home',      ico:'🏠', lbl:'Home'     },
  { id:'explore',   ico:'🌍', lbl:'Explore'  },
  { id:'flights',   ico:'✈️',  lbl:'Flights'  },
  { id:'itinerary', ico:'🗓️', lbl:'Plan'     },
  { id:'budget',    ico:'💰', lbl:'Budget'   },
  { id:'packing',   ico:'🎒', lbl:'Pack'     },
  { id:'currency',  ico:'💱', lbl:'Currency' },
  { id:'cab',       ico:'🚕', lbl:'Cabs'     },
  { id:'profile',   ico:'👤', lbl:'Profile'  },
]

export default function Navbar() {
  const { page, goto } = useApp()

  return (
    <>
      {/* ── Top Nav ────────────────────────────────────── */}
      <nav className="nav">
        <button className="logo" onClick={() => goto('home')}>
          ✈️ SmartVoyage
        </button>

        <div className="nav-links">
          {NAV_ITEMS.slice(0, 8).map(it => (
            <button
              key={it.id}
              className={`nb${page === it.id ? ' on' : ''}`}
              onClick={() => goto(it.id)}
            >
              {it.ico} {it.lbl}
            </button>
          ))}
        </div>

        <button className="nav-cta" onClick={() => goto('profile')}>
          👤 Profile
        </button>
      </nav>

      {/* ── Bottom Mobile Nav ──────────────────────────── */}
      <div className="bnav">
        {NAV_ITEMS.map(it => (
          <button
            key={it.id}
            className={`bnb${page === it.id ? ' on' : ''}`}
            onClick={() => goto(it.id)}
          >
            <span className="ni">{it.ico}</span>
            {it.lbl}
          </button>
        ))}
      </div>
    </>
  )
}
