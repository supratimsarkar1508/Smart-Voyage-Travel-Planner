// ─── SmartVoyage – Destination Detail Modal ──────────────────────────────
// Made by: Supratim Sarkar | VIT Chennai | 2026

export default function DestModal({ d, onClose, onPlan, onFlight, onCab }) {
  if (!d) return null

  return (
    <div className="moverlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()} style={{ maxWidth: 480 }}>
        <div style={{ textAlign: 'center', fontSize: 64, marginBottom: 12 }}>{d.emoji}</div>

        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
          <div style={{ fontFamily: 'Playfair Display,serif', fontSize: 22, fontWeight: 700 }}>{d.name}</div>
          <span style={{ fontSize: 22, cursor: 'pointer', opacity: .5 }} onClick={onClose}>×</span>
        </div>

        <div style={{ fontSize: 13, opacity: .5, marginBottom: 18 }}>
          📍 {d.country} · ⭐ {d.rating} · {d.cat}
        </div>

        <div style={{ display: 'flex', gap: 10, marginBottom: 20, flexWrap: 'wrap' }}>
          {[['Budget', d.price, 'per person'], ['Season', 'Oct – Mar', 'Best time'], ['Type', d.type === 'domestic' ? '🇮🇳 Domestic' : '🌍 International', d.cat]].map(([l, v, s]) => (
            <div key={l} className="card" style={{ flex: 1, textAlign: 'center', padding: 14, minWidth: 100 }}>
              <div style={{ fontSize: 10, opacity: .45, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 4 }}>{l}</div>
              <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--gold)' }}>{v}</div>
              <div style={{ fontSize: 10, opacity: .35, marginTop: 3 }}>{s}</div>
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <button className="btn-p" style={{ flex: 1, fontSize: 13, padding: '11px 16px' }} onClick={onPlan}>✨ Plan Trip</button>
          <button className="btn-o" style={{ flex: 1, fontSize: 13, padding: '11px 16px' }} onClick={onFlight}>✈️ Flights</button>
          <button className="btn-o" style={{ flex: 1, fontSize: 13, padding: '11px 16px' }} onClick={onCab}>🚕 Cab</button>
        </div>
      </div>
    </div>
  )
}
