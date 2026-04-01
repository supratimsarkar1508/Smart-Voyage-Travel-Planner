// ─── SmartVoyage – Destination Card Component ────────────────────────────
// Made by: Supratim Sarkar | VIT Chennai | 2026

export default function DestCard({ d, onClick, size = 'normal' }) {
  const hsl = `linear-gradient(135deg,hsl(${d.id * 38},38%,11%),hsl(${d.id * 38 + 28},28%,8%))`
  const isSmall = size === 'small'

  return (
    <div
      className="dcard"
      onClick={() => onClick && onClick(d)}
      style={{ background: hsl, aspectRatio: isSmall ? '4/3' : '3/4' }}
    >
      <div className="dcard-bg" style={{ fontSize: isSmall ? 52 : 72 }}>{d.emoji}</div>
      <div className="dcard-ov" />
      {d.tag && <div className="dcard-badge">{d.tag}</div>}
      <div className="dcard-c">
        <div style={{ fontFamily: 'Playfair Display,serif', fontSize: isSmall ? 16 : 20, fontWeight: 700 }}>{d.name}</div>
        <div style={{ fontSize: 11, opacity: .6, marginTop: 3 }}>📍 {d.country} · ⭐ {d.rating}</div>
        <div style={{ marginTop: 8, display: 'inline-block', background: 'rgba(201,168,76,.18)', border: '1px solid rgba(201,168,76,.4)', color: 'var(--gold2)', fontSize: 10, fontWeight: 600, padding: '3px 10px', borderRadius: 100 }}>
          From {d.price}
        </div>
      </div>
    </div>
  )
}
