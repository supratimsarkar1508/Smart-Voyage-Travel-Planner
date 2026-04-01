// ─── SmartVoyage – API Client ─────────────────────────────────────────────
// Made by: Supratim Sarkar | VIT Chennai | 2026

export const TODAY    = new Date()
export const TODAYSTR = TODAY.toISOString().split('T')[0]
export const FMT      = (d, o) => d.toLocaleDateString('en-IN', o)

// ── Weather Icon ─────────────────────────────────────────────────────────
export function wIcon(code) {
  const c = parseInt(code)
  if (c === 113) return '☀️'
  if (c === 116) return '⛅'
  if (c === 119 || c === 122) return '☁️'
  if ([176,263,293,296].includes(c)) return '🌦️'
  if ([299,302,305,308].includes(c)) return '🌧️'
  if ([200,386].includes(c)) return '⛈️'
  if ([179,227,323,326].includes(c)) return '❄️'
  return '🌤️'
}

// ── Live Weather Fetch ───────────────────────────────────────────────────
export async function fetchWeather(dest, coord = null) {
  const loc  = coord ? `${coord.lat},${coord.lon}` : dest
  const DNS  = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat']
  try {
    const res  = await fetch(`https://wttr.in/${encodeURIComponent(loc)}?format=j1`)
    const data = await res.json()
    const cur  = data.current_condition?.[0]
    const days = data.weather?.slice(0, 5) || []
    return {
      cur: {
        t:   cur?.temp_C                   || '--',
        f:   cur?.FeelsLikeC              || '--',
        d:   cur?.weatherDesc?.[0]?.value || 'Clear',
        h:   cur?.humidity                || '--',
        w:   cur?.windspeedKmph           || '--',
        ico: wIcon(cur?.weatherCode || '113'),
      },
      fc: days.map((d, i) => {
        const dt = new Date(TODAY)
        dt.setDate(TODAY.getDate() + i)
        return {
          day:  i === 0 ? 'Today' : i === 1 ? 'Tomorrow' : DNS[dt.getDay()],
          date: dt.toLocaleDateString('en-IN', { day:'numeric', month:'short' }),
          ico:  wIcon(d.hourly?.[4]?.weatherCode || '113'),
          hi:   d.maxtempC || '--',
          lo:   d.mintempC || '--',
          d:    d.hourly?.[4]?.weatherDesc?.[0]?.value || 'Clear',
        }
      }),
    }
  } catch {
    return null // caller uses WEATHER_FALLBACK
  }
}

// ── Live Currency Rates ──────────────────────────────────────────────────
export async function fetchCurrencyRates(BASE_CURRENCIES) {
  const codes = Object.keys(BASE_CURRENCIES).join(',')
  const apis  = [
    `https://api.frankfurter.app/latest?from=INR&to=${codes}`,
    `https://api.exchangerate-api.com/v4/latest/INR`,
    `https://open.er-api.com/v6/latest/INR`,
  ]
  for (const url of apis) {
    try {
      const res  = await fetch(url)
      const data = await res.json()
      if (data.rates) {
        const built = {}
        Object.entries(BASE_CURRENCIES).forEach(([code, info]) => {
          const r = data.rates[code]
          built[code] = {
            ...info,
            ratePerINR: r ? parseFloat(r.toFixed(8)) : info.base,
            inrPerUnit: r ? parseFloat((1 / r).toFixed(2)) : parseFloat((1 / info.base).toFixed(2)),
          }
        })
        return { rates: built, source: new URL(url).hostname }
      }
    } catch { /* try next */ }
  }
  return null // all failed → caller uses offline fallback
}

// ── Flight Generator ─────────────────────────────────────────────────────
export function getFlights(from, to, DESTS) {
  if (!from || !to || from === to) return []
  const fD = DESTS.find(d => d.name === from)
  const tD = DESTS.find(d => d.name === to)
  if (!fD || !tD) return []
  const isIntl   = fD.type === 'international' || tD.type === 'international'
  const airlines = isIntl
    ? [{name:'Air India',  code:'AI', logo:'🔴'},{name:'IndiGo',      code:'6E',logo:'🔵'},{name:'Emirates',     code:'EK',logo:'🟠'},{name:'Qatar Airways',code:'QR',logo:'🟣'}]
    : [{name:'IndiGo',     code:'6E', logo:'🔵'},{name:'Air India',   code:'AI',logo:'🔴'},{name:'SpiceJet',     code:'SG',logo:'🟡'},{name:'Vistara',      code:'UK',logo:'🟤'}]
  const times = [{dep:'06:30',arr:'09:15'},{dep:'09:45',arr:'12:30'},{dep:'13:00',arr:'15:55'},{dep:'17:20',arr:'20:10'}]
  return airlines.map((a, i) => {
    const price = Math.round((isIntl ? 15000 : 3500) + (Math.random() * 8000 + i * 1200))
    const t     = times[i % times.length]
    const stops = i === 0 ? 'Non-stop' : i === 1 ? '1 Stop' : 'Non-stop'
    const dur   = isIntl
      ? `${5 + Math.floor(Math.random() * 8)}h ${Math.floor(Math.random() * 59)}m`
      : `${1 + Math.floor(Math.random() * 2)}h ${15 + Math.floor(Math.random() * 44)}m`
    return { ...a, price, dep: t.dep, arr: t.arr, stops, dur, from: fD.city || from, to: tD.city || to }
  }).sort((a, b) => a.price - b.price)
}

// ── Cab Estimator ─────────────────────────────────────────────────────────
export function estimateCabPrice(stops) {
  if (!stops || stops.length < 2) return null
  const dist = stops.length * 8 + (Math.random() * 5 + 5)
  return {
    'Auto Rickshaw':         Math.round(dist * 8  / 10) * 10,
    'Ola Mini / Uber Go':    Math.round(dist * 12 / 10) * 10,
    'Ola Prime / Uber Premier': Math.round(dist * 16 / 10) * 10,
    'Ola XL / Uber XL':     Math.round(dist * 20 / 10) * 10,
    'Rapido Bike':           Math.round(dist * 5  / 10) * 10,
  }
}
