// SmartVoyage – ItineraryPage | Supratim Sarkar | VIT Chennai | 2026
import { useState, useEffect } from 'react'
import { DESTS, WFALLBACK, TODAYSTR, getItin } from '../../data/constants.js'
import { wIcon, TODAY, FMT } from '../../api/client.js'

const ACT_TEMPLATES = {
  '🍽️ Restaurants & Food': [
    {ico:'🍽️',n:'Breakfast at local café',l:'City centre',c:'₹400/person',d:'45 min',t:'08:30'},
    {ico:'🍜',n:'Lunch at popular dhaba',l:'Main market area',c:'₹350/person',d:'1 hr',t:'13:00'},
    {ico:'🍷',n:'Dinner at rooftop restaurant',l:'Best view in city',c:'₹1,200/person',d:'2 hrs',t:'20:00'},
    {ico:'☕',n:'Evening tea & snacks',l:'Local chai stall',c:'₹80/person',d:'30 min',t:'17:00'},
    {ico:'🥘',n:'Street food tour',l:'Night market',c:'₹500/person',d:'2 hrs',t:'19:00'},
    {ico:'🦞',n:'Seafood dinner on beach',l:'Beachside shack',c:'₹1,500/person',d:'2 hrs',t:'20:30'},
    {ico:'🍛',n:'Traditional thali lunch',l:'Famous local restaurant',c:'₹450/person',d:'1 hr',t:'13:30'},
  ],
  '🏛️ Sightseeing & Heritage': [
    {ico:'🏛️',n:'Heritage monument visit',l:'Main tourist area',c:'₹150 entry',d:'2 hrs',t:'09:00'},
    {ico:'🏰',n:'Fort / Palace tour',l:'Old city',c:'₹250 entry',d:'2.5 hrs',t:'10:00'},
    {ico:'⛪',n:'Religious temple / shrine',l:'Sacred site',c:'Free',d:'1 hr',t:'07:00'},
    {ico:'🗿',n:'Archaeological site exploration',l:'Historical zone',c:'₹100 entry',d:'2 hrs',t:'11:00'},
    {ico:'🎨',n:'Art gallery / museum visit',l:'Cultural district',c:'₹200 entry',d:'2 hrs',t:'15:00'},
    {ico:'📜',n:'Guided heritage walk',l:'Old quarter',c:'₹500/person',d:'3 hrs',t:'09:30'},
  ],
  '🏖️ Outdoor & Nature': [
    {ico:'🏖️',n:'Beach time & swimming',l:'Main beach',c:'Free',d:'3 hrs',t:'09:00'},
    {ico:'🥾',n:'Nature hike / trekking',l:'Nearby hills / trail',c:'Free',d:'3 hrs',t:'07:00'},
    {ico:'🚣',n:'Boat ride / river cruise',l:'Local waterway',c:'₹600/person',d:'1.5 hrs',t:'15:00'},
    {ico:'🌅',n:'Sunrise / sunset viewpoint',l:'Best spot in city',c:'Free',d:'1 hr',t:'18:30'},
    {ico:'🌿',n:'Botanical garden walk',l:'City gardens',c:'₹50 entry',d:'1.5 hrs',t:'08:00'},
    {ico:'🦜',n:'Bird / wildlife watching',l:'Nature reserve',c:'₹200 entry',d:'2 hrs',t:'06:30'},
  ],
  '🛍️ Shopping': [
    {ico:'🛍️',n:'Local market & bazaar',l:'Main shopping street',c:'₹2,000 est.',d:'2 hrs',t:'11:00'},
    {ico:'💎',n:'Handicraft shopping',l:'Artisan market',c:'₹1,500 est.',d:'1.5 hrs',t:'14:00'},
    {ico:'🧵',n:'Textile & fabric market',l:'Old city market',c:'₹1,000 est.',d:'1.5 hrs',t:'10:00'},
    {ico:'🎭',n:'Souvenir shopping',l:'Tourist market',c:'₹800 est.',d:'1 hr',t:'16:00'},
    {ico:'💍',n:'Jewellery & gemstone market',l:'Gem bazaar',c:'₹3,000 est.',d:'1.5 hrs',t:'12:00'},
  ],
  '🎭 Culture & Entertainment': [
    {ico:'🎭',n:'Cultural dance / music show',l:'Cultural centre',c:'₹350/person',d:'2 hrs',t:'19:00'},
    {ico:'🎪',n:'Local festival / event',l:'Town square',c:'Free',d:'2 hrs',t:'18:00'},
    {ico:'📸',n:'Photography walk',l:'Scenic old quarter',c:'Free',d:'2 hrs',t:'07:30'},
    {ico:'🎬',n:'Local cinema / film screening',l:'Town theatre',c:'₹200/person',d:'2 hrs',t:'20:00'},
    {ico:'🎶',n:'Live music at café / bar',l:'Music venue',c:'₹300 cover',d:'2 hrs',t:'21:00'},
  ],
  '🏃 Adventure & Sports': [
    {ico:'🏄',n:'Water sports session',l:'Beach / lake',c:'₹2,500/person',d:'3 hrs',t:'09:00'},
    {ico:'🧗',n:'Rock climbing / rappelling',l:'Adventure zone',c:'₹1,500/person',d:'3 hrs',t:'08:00'},
    {ico:'🪂',n:'Paragliding / zip line',l:'Adventure park',c:'₹3,000/person',d:'2 hrs',t:'10:00'},
    {ico:'🐘',n:'Wildlife / elephant safari',l:'National park',c:'₹800/person',d:'3 hrs',t:'06:30'},
    {ico:'🤿',n:'Snorkeling / scuba diving',l:'Dive centre',c:'₹2,000/person',d:'3 hrs',t:'09:00'},
    {ico:'🚴',n:'Cycling tour',l:'City bike rental',c:'₹400/day',d:'3 hrs',t:'08:00'},
  ],
  '💆 Wellness & Relaxation': [
    {ico:'💆',n:'Spa & massage session',l:'Best spa in city',c:'₹2,000/person',d:'2 hrs',t:'14:00'},
    {ico:'🧘',n:'Yoga & meditation class',l:'Wellness centre',c:'₹400/person',d:'1.5 hrs',t:'07:00'},
    {ico:'♨️',n:'Hot spring / bath visit',l:'Natural springs',c:'₹300/person',d:'2 hrs',t:'10:00'},
    {ico:'🌿',n:'Ayurveda treatment',l:'Ayurveda centre',c:'₹2,500/person',d:'2 hrs',t:'11:00'},
    {ico:'🏊',n:'Swimming pool / beach lounge',l:'Resort / hotel pool',c:'₹500/day',d:'3 hrs',t:'11:00'},
  ],
  '🚗 Transport & Transfers': [
    {ico:'🚗',n:'Cab transfer to next spot',l:'Between locations',c:'₹500 est.',d:'30 min',t:'12:00'},
    {ico:'🛵',n:'Scooter / bike rental & ride',l:'City streets',c:'₹400/day rental',d:'Full day',t:'09:00'},
    {ico:'🚤',n:'Speedboat / ferry transfer',l:'Jetty / harbour',c:'₹800/person',d:'1 hr',t:'10:00'},
    {ico:'🚁',n:'Helicopter sightseeing tour',l:'Helipad',c:'₹8,000/person',d:'30 min',t:'10:00'},
    {ico:'🛺',n:'Auto rickshaw city tour',l:'City centre',c:'₹600 fixed',d:'2 hrs',t:'10:00'},
  ],
}

const DAY_LABELS = ['Exploration Day','Adventure Day','Culture & Heritage','Leisure & Beach','Shopping & Food','Nature & Hiking','Day Trip','Wellness Day','City Tour','Photography Day','Local Experience','Relaxation Day']

export default function ItineraryPage({toast,sharedDate,setSharedDate,sharedDest,setSharedDest}) {
  const [dest,setDestLocal]=useState(sharedDest||'Goa')
  const setDest=(v)=>{setDestLocal(v);if(setSharedDest)setSharedDest(v)}
  const [day,setDay]=useState(0)
  const [showAdd,setShowAdd]=useState(false)
  const [showAddDay,setShowAddDay]=useState(false)
  const [showTemplates,setShowTemplates]=useState(false)
  const [newAct,setNewAct]=useState({t:'',n:'',l:'',c:'',ico:'📍',d:''})
  const [newDayLabel,setNewDayLabel]=useState('')
  const [customActs,setCustomActs]=useState({})
  const [removedActs,setRemovedActs]=useState({})
  const [extraDays,setExtraDays]=useState({})
  const [weather,setWeather]=useState(null)
  const [wLoad,setWLoad]=useState(false)
  const [startDate,setStartDateLocal]=useState(sharedDate||TODAYSTR)
  const setStartDate=(v)=>{setStartDateLocal(v);if(setSharedDate)setSharedDate(v)}

  const baseItin=getItin(dest)
  const extraDaysForDest=extraDays[dest]||[]
  const allDays=[...baseItin.days,...extraDaysForDest]
  const totalDays=allDays.length
  const dk=`${dest}-${day}`
  const tripStart=startDate?new Date(startDate):new Date(TODAY)

  useEffect(()=>{if(sharedDest&&sharedDest!==dest){setDestLocal(sharedDest);setDay(0)}},[sharedDest])
  useEffect(()=>{if(sharedDate&&sharedDate!==startDate){setStartDateLocal(sharedDate)}},[sharedDate])

  useEffect(()=>{
    setWLoad(true);setWeather(null)
    const loc=baseItin.coord?`${baseItin.coord.lat},${baseItin.coord.lon}`:dest
    fetch(`https://wttr.in/${encodeURIComponent(loc)}?format=j1`)
      .then(r=>r.json()).then(data=>{
        const cur=data.current_condition?.[0];const daily=data.weather?.slice(0,5)||[]
        const DNS=['Sun','Mon','Tue','Wed','Thu','Fri','Sat']
        setWeather({cur:{t:cur?.temp_C||'--',f:cur?.FeelsLikeC||'--',d:cur?.weatherDesc?.[0]?.value||'Clear',h:cur?.humidity||'--',w:cur?.windspeedKmph||'--',ico:wIcon(cur?.weatherCode||'113')},
          fc:daily.map((d,i)=>{const dt=new Date(TODAY);dt.setDate(TODAY.getDate()+i);return{day:i===0?'Today':i===1?'Tomorrow':DNS[dt.getDay()],date:FMT(dt,{day:'numeric',month:'short'}),ico:wIcon(d.hourly?.[4]?.weatherCode||'113'),hi:d.maxtempC||'--',lo:d.mintempC||'--',d:d.hourly?.[4]?.weatherDesc?.[0]?.value||'Clear'}})})
        setWLoad(false)
      }).catch(()=>{
        const fb=WFALLBACK[dest]||{t:'26',f:'28',d:'Pleasant',h:'60',w:'15',ico:'🌤️'}
        const DNS=['Sun','Mon','Tue','Wed','Thu'];const icons=['☀️','⛅','🌤️','🌧️','⛅']
        setWeather({cur:{...fb},fc:Array.from({length:5},(_,i)=>{const dt=new Date(TODAY);dt.setDate(TODAY.getDate()+i);const ti=parseInt(fb.t);return{day:i===0?'Today':i===1?'Tomorrow':DNS[dt.getDay()],date:FMT(dt,{day:'numeric',month:'short'}),ico:icons[i],hi:String(ti+(i%2?0:2)),lo:String(ti-6+i%3),d:['Sunny','Partly Cloudy','Clear','Mostly Sunny','Overcast'][i]}})})
        setWLoad(false)
      })
  },[dest])

  const isExtraDay=day>=baseItin.days.length
  const currentDay=allDays[day]
  const baseActsRaw=isExtraDay?[]:(baseItin.days[day]?.acts||[])
  const baseActs=baseActsRaw.map((a,i)=>({...a,id:`b-${day}-${i}`}))
  const removed=removedActs[dk]||new Set()
  const customForDay=customActs[dk]||[]
  const acts=[...baseActs.filter(a=>!removed.has(a.id)),...customForDay]
  const destObj=DESTS.find(x=>x.name===dest)
  const dayDate=()=>{const d=new Date(tripStart);d.setDate(tripStart.getDate()+day);return d}
  const totalCost=acts.reduce((s,a)=>{const m=a.c?.match(/[0-9,]+/);return s+(m?parseInt(m[0].replace(/,/g,'')):0)},0)

  const removeAct=(id)=>{
    if(id.startsWith('b-'))setRemovedActs(r=>({...r,[dk]:new Set([...(r[dk]||[]),id])}))
    else setCustomActs(c=>({...c,[dk]:(c[dk]||[]).filter(a=>a.id!==id)}))
    toast('Activity removed','i')
  }

  const addAct=()=>{
    if(!newAct.n){toast('Enter activity name','e');return}
    setCustomActs(c=>({...c,[dk]:[...(c[dk]||[]),{...newAct,id:`c-${Date.now()}`,d:newAct.d||'1 hr'}]}))
    setNewAct({t:'',n:'',l:'',c:'',ico:'📍',d:''});setShowAdd(false)
    toast('Activity added! ✅','s')
  }

  const addTemplateAct=(act)=>{
    setCustomActs(c=>({...c,[dk]:[...(c[dk]||[]),{...act,id:`c-${Date.now()}-${Math.random()}`}]}))
    toast(`${act.ico} Added!`,'s')
  }

  const addNewDay=()=>{
    const lbl=newDayLabel.trim()||`Day ${totalDays+1} – ${DAY_LABELS[totalDays%DAY_LABELS.length]}`
    setExtraDays(e=>({...e,[dest]:[...(e[dest]||[]),{lbl,acts:[{t:'09:00',ico:'☀️',n:'Morning – plan your day',l:dest,c:'Free',d:'30 min'},{t:'13:00',ico:'🍽️',n:'Lunch at local restaurant',l:'City centre',c:'₹500/person',d:'1 hr'},{t:'20:00',ico:'🌙',n:'Dinner & evening stroll',l:'Main street',c:'₹800/person',d:'2 hrs'}]}]}))
    setDay(totalDays);setNewDayLabel('');setShowAddDay(false)
    toast(`Day ${totalDays+1} added! 🎉`,'s')
  }

  const removeExtraDay=(dayIndex)=>{
    const extraIdx=dayIndex-baseItin.days.length
    setExtraDays(e=>({...e,[dest]:(e[dest]||[]).filter((_,i)=>i!==extraIdx)}))
    setDay(Math.max(0,dayIndex-1));toast('Day removed','i')
  }

  return(
    <div className="page">
      <section className="sec">
        <div className="stag">🗓️ Day-wise Planning</div>
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-end',flexWrap:'wrap',gap:14}}>
          <div><div className="stit">Trip <span className="gt">Itinerary</span></div><div className="ssub">{dest} · {totalDays} Days · Starting {FMT(tripStart,{day:'numeric',month:'long',year:'numeric'})}</div></div>
          <div style={{display:'flex',gap:10,alignItems:'flex-end',flexWrap:'wrap'}}>
            <select className="ifield" value={dest} onChange={e=>{setDest(e.target.value);setDay(0)}} style={{width:'auto',minWidth:160,padding:'9px 13px'}}>
              {DESTS.map(d=><option key={d.id} value={d.name}>{d.emoji} {d.name}</option>)}
            </select>
            <div style={{display:'flex',flexDirection:'column',gap:3}}>
              <span style={{fontSize:10,opacity:.45,fontWeight:700,letterSpacing:1,textTransform:'uppercase'}}>Start Date</span>
              <input type="date" className="ifield" min={TODAYSTR} value={startDate} onChange={e=>{setStartDate(e.target.value);setDay(0)}} style={{padding:'8px 12px',fontSize:13,width:'auto'}}/>
            </div>
          </div>
        </div>

        <div style={{marginTop:22,background:`linear-gradient(135deg,hsl(${(destObj?.id||1)*38},38%,11%),hsl(${(destObj?.id||1)*38+28},28%,8%))`,border:'1px solid rgba(201,168,76,.2)',borderRadius:18,padding:'20px 24px',display:'flex',gap:16,alignItems:'center',flexWrap:'wrap'}}>
          <div style={{fontSize:48}}>{destObj?.emoji||'✈️'}</div>
          <div style={{flex:1}}>
            <div style={{fontFamily:'Playfair Display,serif',fontSize:20,fontWeight:700}}>{dest}</div>
            <div style={{fontSize:12,opacity:.5,marginTop:2}}>📍 {destObj?.country||'India'} · ⭐ {destObj?.rating} · {totalDays} Days Trip</div>
            <div style={{marginTop:8,display:'flex',gap:8,flexWrap:'wrap'}}>
              <span style={{background:'rgba(201,168,76,.14)',border:'1px solid rgba(201,168,76,.3)',color:'var(--gold2)',fontSize:11,padding:'3px 11px',borderRadius:100}}>Budget: {baseItin.budget}</span>
              <span style={{background:'rgba(90,138,106,.14)',border:'1px solid rgba(90,138,106,.3)',color:'#7bc47a',fontSize:11,padding:'3px 11px',borderRadius:100}}>🏨 {baseItin.hotel}</span>
              {extraDaysForDest.length>0&&<span style={{background:'rgba(123,104,176,.14)',border:'1px solid rgba(123,104,176,.3)',color:'#b0a4e8',fontSize:11,padding:'3px 11px',borderRadius:100}}>+{extraDaysForDest.length} extra day{extraDaysForDest.length>1?'s':''}</span>}
            </div>
          </div>
        </div>

        <div className="itwrap">
          {/* Sidebar */}
          <div className="itsb">
            <div style={{fontSize:11,fontWeight:700,opacity:.45,letterSpacing:2,textTransform:'uppercase',marginBottom:14}}>Trip Days</div>
            <div style={{display:'flex',flexDirection:'column',gap:6}}>
              {allDays.map((d,i)=>{
                const dt=new Date(tripStart);dt.setDate(tripStart.getDate()+i)
                const dk2=`${dest}-${i}`;const rmvd=removedActs[dk2]||new Set()
                const cnt=(d.acts||[]).length-rmvd.size+(customActs[dk2]||[]).length
                const isExtra=i>=baseItin.days.length
                return(
                  <div key={i} className={`dayi${day===i?' on':''}`} onClick={()=>setDay(i)}>
                    <div className="daynum" style={isExtra?{background:'rgba(123,104,176,.25)',color:'#b0a4e8'}:{}}>{i+1}</div>
                    <div style={{flex:1}}>
                      <div style={{fontSize:12,fontWeight:700,lineHeight:1.3,display:'flex',alignItems:'center',gap:5}}>
                        {d.lbl}
                        {isExtra&&<span style={{fontSize:9,background:'rgba(123,104,176,.2)',color:'#b0a4e8',padding:'1px 5px',borderRadius:100}}>custom</span>}
                      </div>
                      <div style={{fontSize:10,opacity:.45,marginTop:2}}>{FMT(dt,{weekday:'short',day:'numeric',month:'short'})} · {cnt} stops</div>
                    </div>
                    {isExtra&&<button onClick={e=>{e.stopPropagation();removeExtraDay(i)}} style={{background:'none',border:'none',color:'var(--coral)',fontSize:15,cursor:'pointer',padding:'2px 4px',opacity:.6}}>×</button>}
                  </div>
                )
              })}
            </div>

            <button onClick={()=>setShowAddDay(true)} style={{marginTop:12,width:'100%',padding:'10px',background:'transparent',border:'1px dashed rgba(123,104,176,.35)',borderRadius:10,color:'#b0a4e8',fontSize:12,cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'center',gap:6}}>
              + Add Day
            </button>

            <div style={{marginTop:14,padding:14,background:'rgba(201,168,76,.06)',borderRadius:11,border:'1px solid rgba(201,168,76,.14)'}}>
              <div style={{fontSize:10,opacity:.45,textTransform:'uppercase',letterSpacing:1,marginBottom:8}}>Day {day+1} Summary</div>
              <div style={{fontSize:12,display:'flex',flexDirection:'column',gap:5}}>
                <div style={{display:'flex',justifyContent:'space-between'}}><span style={{opacity:.6}}>Stops</span><span style={{fontWeight:700}}>{acts.length}</span></div>
                <div style={{display:'flex',justifyContent:'space-between'}}><span style={{opacity:.6}}>Est. Cost</span><span style={{fontWeight:700,color:'var(--gold)'}}>{totalCost>0?`₹${totalCost.toLocaleString('en-IN')}`:'Varies'}</span></div>
                <div style={{display:'flex',justifyContent:'space-between'}}><span style={{opacity:.6}}>Date</span><span style={{fontWeight:700,fontSize:11}}>{FMT(dayDate(),{day:'numeric',month:'short',year:'numeric'})}</span></div>
              </div>
            </div>
            {weather&&(<div style={{marginTop:12,padding:14,background:'rgba(74,144,217,.07)',borderRadius:11,border:'1px solid rgba(74,144,217,.2)'}}>
              <div style={{fontSize:10,opacity:.45,textTransform:'uppercase',letterSpacing:1,marginBottom:8}}>Now in {dest}</div>
              <div style={{display:'flex',alignItems:'center',gap:10}}><span style={{fontSize:26}}>{weather.cur.ico}</span><div><div style={{fontSize:20,fontWeight:700,fontFamily:'DM Mono,monospace'}}>{weather.cur.t}°C</div><div style={{fontSize:10,opacity:.5}}>{weather.cur.d}</div></div></div>
              <div style={{marginTop:6,fontSize:10,opacity:.45,display:'flex',gap:10}}><span>💧{weather.cur.h}%</span><span>💨{weather.cur.w}km/h</span></div>
            </div>)}
          </div>

          {/* Activities */}
          <div style={{display:'flex',flexDirection:'column',gap:12}}>
            <div className="mapph"><div style={{fontSize:40}}>🗺️</div><div style={{fontWeight:600}}>{dest} – Day {day+1} Route</div><div style={{fontSize:11,opacity:.4}}>{acts.length} stops · {currentDay?.lbl}</div></div>
            <div style={{padding:'12px 18px',background:'rgba(201,168,76,.08)',border:'1px solid rgba(201,168,76,.2)',borderRadius:13,display:'flex',alignItems:'center',gap:12}}>
              <div style={{width:34,height:34,borderRadius:9,background:'var(--gold)',color:'var(--ink)',display:'flex',alignItems:'center',justifyContent:'center',fontWeight:700,flexShrink:0,fontSize:13}}>D{day+1}</div>
              <div><div style={{fontWeight:700,fontSize:14}}>{currentDay?.lbl}</div><div style={{fontSize:11,opacity:.5,marginTop:1}}>{FMT(dayDate(),{weekday:'long',day:'numeric',month:'long',year:'numeric'})}</div></div>
            </div>

            {acts.map((a,idx)=>(
              <div key={a.id||idx} className="actcard">
                <div className="atime">{a.t||'—'}</div>
                <div style={{fontSize:22,marginTop:1}}>{a.ico}</div>
                <div style={{flex:1}}><div style={{fontSize:14,fontWeight:600,marginBottom:3}}>{a.n||a.name}</div><div style={{fontSize:12,opacity:.55,display:'flex',gap:14,flexWrap:'wrap'}}><span>{a.l}</span>{a.d&&a.d!=='—'&&<span>⏱ {a.d}</span>}<span className="acost">{a.c}</span></div></div>
                <div style={{display:'flex',gap:6}}>
                  <button style={{background:'var(--glass)',border:'1px solid rgba(255,255,255,.08)',color:'var(--cream)',padding:'7px',borderRadius:8,cursor:'pointer',fontSize:13}} onClick={()=>toast('Opening maps...','i')}>🧭</button>
                  <button style={{background:'var(--glass)',border:'1px solid rgba(255,255,255,.08)',color:'var(--cream)',padding:'7px',borderRadius:8,cursor:'pointer',fontSize:13}} onClick={()=>removeAct(a.id)}>🗑️</button>
                </div>
              </div>
            ))}
            {acts.length===0&&<div style={{textAlign:'center',padding:'36px',opacity:.35,fontSize:13}}>No activities yet — add from templates or create your own!</div>}

            <div style={{display:'flex',gap:10}}>
              <button className="addbtn" style={{flex:1}} onClick={()=>{setShowTemplates(true);setShowAdd(false)}}>📋 Add from Templates</button>
              <button className="addbtn" style={{flex:1}} onClick={()=>{setShowAdd(true);setShowTemplates(false)}}>✏️ Custom Activity</button>
            </div>
          </div>
        </div>
      </section>

      {/* Weather section */}
      <section className="sec" style={{paddingTop:0}}>
        <div className="stag">🌦️ Live Weather</div>
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-end',flexWrap:'wrap',gap:12,marginBottom:20}}>
          <div><div className="stit" style={{fontSize:24}}>{dest} <span className="gt">Weather</span></div><div style={{fontSize:12,opacity:.45,marginTop:3}}>Live data · {FMT(tripStart,{weekday:'long',day:'numeric',month:'long',year:'numeric'})}</div></div>
          {weather&&(<div style={{display:'flex',alignItems:'center',gap:12,background:'rgba(74,144,217,.1)',border:'1px solid rgba(74,144,217,.25)',borderRadius:13,padding:'12px 18px'}}><span style={{fontSize:32}}>{weather.cur.ico}</span><div><div style={{fontSize:26,fontWeight:700,fontFamily:'DM Mono,monospace',color:'var(--gold)'}}>{weather.cur.t}°C</div><div style={{fontSize:12,opacity:.55}}>{weather.cur.d} · Feels {weather.cur.f}°C</div></div></div>)}
        </div>
        {wLoad&&<div style={{textAlign:'center',padding:40,opacity:.45,fontSize:13}}>🌍 Fetching live weather for {dest}...</div>}
        {weather&&!wLoad&&(<>
          <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(130px,1fr))',gap:12,marginBottom:20}}>
            {[['🌡️','Feels Like',`${weather.cur.f}°C`],['💧','Humidity',`${weather.cur.h}%`],['💨','Wind',`${weather.cur.w} km/h`],['📍','Location',dest]].map(([ico,lbl,val])=>(
              <div key={lbl} className="card" style={{padding:16,textAlign:'center'}}><div style={{fontSize:22,marginBottom:5}}>{ico}</div><div style={{fontSize:15,fontWeight:700}}>{val}</div><div style={{fontSize:10,opacity:.4,marginTop:3}}>{lbl}</div></div>
            ))}
          </div>
          <div className="wgrid">{weather.fc.map((w,i)=>(
            <div key={i} className={`wday${i===0?' on':''}`}>
              <div style={{fontSize:11,opacity:.45,textTransform:'uppercase',letterSpacing:1,marginBottom:4}}>{w.day}</div>
              <div style={{fontSize:10,opacity:.3,marginBottom:8}}>{w.date}</div>
              <div style={{fontSize:28,marginBottom:8}}>{w.ico}</div>
              <div style={{fontSize:14,fontWeight:700,fontFamily:'DM Mono,monospace',color:'var(--gold)'}}>{w.hi}°</div>
              <div style={{fontSize:11,opacity:.45}}>{w.lo}°</div>
              <div style={{fontSize:10,opacity:.38,marginTop:5,lineHeight:1.4}}>{w.d}</div>
            </div>
          ))}</div>
        </>)}
      </section>

      {/* Add Day Modal */}
      {showAddDay&&(<div className="moverlay" onClick={()=>setShowAddDay(false)}><div className="modal" onClick={e=>e.stopPropagation()} style={{maxWidth:440}}>
        <div style={{display:'flex',justifyContent:'space-between',marginBottom:20}}>
          <div><div style={{fontFamily:'Playfair Display,serif',fontSize:20,fontWeight:700}}>Add New Day</div><div style={{fontSize:12,opacity:.45,marginTop:3}}>This will be Day {totalDays+1} of your {dest} trip</div></div>
          <span style={{fontSize:22,cursor:'pointer',opacity:.5}} onClick={()=>setShowAddDay(false)}>×</span>
        </div>
        <div className="igrp" style={{marginBottom:16}}>
          <div className="ilbl">Day Label (optional)</div>
          <input className="ifield" placeholder={`e.g. ${DAY_LABELS[totalDays%DAY_LABELS.length]}`} value={newDayLabel} onChange={e=>setNewDayLabel(e.target.value)}/>
        </div>
        <div style={{marginBottom:16}}>
          <div className="ilbl" style={{marginBottom:8}}>Quick picks</div>
          <div style={{display:'flex',flexWrap:'wrap',gap:6}}>
            {DAY_LABELS.slice(0,8).map(lbl=>(
              <button key={lbl} onClick={()=>setNewDayLabel(lbl)} style={{background:newDayLabel===lbl?'rgba(201,168,76,.2)':'var(--glass)',border:`1px solid ${newDayLabel===lbl?'var(--gold)':'rgba(255,255,255,.1)'}`,color:newDayLabel===lbl?'var(--gold2)':'var(--cream)',fontSize:11,padding:'5px 12px',borderRadius:100,cursor:'pointer'}}>{lbl}</button>
            ))}
          </div>
        </div>
        <div style={{padding:12,background:'rgba(123,104,176,.08)',borderRadius:10,border:'1px solid rgba(123,104,176,.2)',fontSize:12,opacity:.7,marginBottom:18}}>ℹ️ New day starts with 3 default slots — morning, lunch & dinner. Customise them after adding.</div>
        <div style={{display:'flex',gap:10}}>
          <button className="btn-o" style={{flex:1}} onClick={()=>setShowAddDay(false)}>Cancel</button>
          <button className="btn-p" style={{flex:1}} onClick={addNewDay}>+ Add Day {totalDays+1}</button>
        </div>
      </div></div>)}

      {/* Templates Modal */}
      {showTemplates&&(<div className="moverlay" onClick={()=>setShowTemplates(false)}><div className="modal" onClick={e=>e.stopPropagation()} style={{maxWidth:600,maxHeight:'85vh',overflowY:'auto'}}>
        <div style={{display:'flex',justifyContent:'space-between',marginBottom:20,position:'sticky',top:0,background:'var(--ink2)',paddingBottom:12,borderBottom:'1px solid rgba(255,255,255,.07)'}}>
          <div><div style={{fontFamily:'Playfair Display,serif',fontSize:20,fontWeight:700}}>Activity Templates</div><div style={{fontSize:12,opacity:.45,marginTop:3}}>Tap any activity to add it to Day {day+1}</div></div>
          <span style={{fontSize:22,cursor:'pointer',opacity:.5}} onClick={()=>setShowTemplates(false)}>×</span>
        </div>
        {Object.entries(ACT_TEMPLATES).map(([cat,catActs])=>(
          <div key={cat} style={{marginBottom:22}}>
            <div style={{fontSize:12,fontWeight:700,color:'var(--gold2)',marginBottom:10,letterSpacing:.5}}>{cat}</div>
            <div style={{display:'flex',flexDirection:'column',gap:8}}>
              {catActs.map((act,i)=>(
                <button key={i} onClick={()=>addTemplateAct(act)} style={{background:'var(--glass)',border:'1px solid rgba(255,255,255,.07)',borderRadius:11,padding:'12px 14px',display:'flex',alignItems:'center',gap:12,cursor:'pointer',textAlign:'left',width:'100%',color:'var(--cream)',transition:'border-color .2s'}}
                  onMouseEnter={e=>e.currentTarget.style.borderColor='rgba(201,168,76,.3)'}
                  onMouseLeave={e=>e.currentTarget.style.borderColor='rgba(255,255,255,.07)'}>
                  <span style={{fontSize:22,flexShrink:0}}>{act.ico}</span>
                  <div style={{flex:1}}>
                    <div style={{fontSize:13,fontWeight:600}}>{act.n}</div>
                    <div style={{fontSize:11,opacity:.5,marginTop:2,display:'flex',gap:10,flexWrap:'wrap'}}>
                      <span>📍 {act.l}</span><span>⏱ {act.d}</span><span style={{color:'var(--gold2)'}}>{act.c}</span>
                    </div>
                  </div>
                  <span style={{fontSize:11,color:'var(--gold)',fontWeight:600,flexShrink:0}}>+ Add</span>
                </button>
              ))}
            </div>
          </div>
        ))}
        <div style={{position:'sticky',bottom:0,paddingTop:14,background:'var(--ink2)',borderTop:'1px solid rgba(255,255,255,.07)'}}>
          <button className="btn-o" style={{width:'100%'}} onClick={()=>setShowTemplates(false)}>Done</button>
        </div>
      </div></div>)}

      {/* Custom Activity Modal */}
      {showAdd&&(<div className="moverlay" onClick={()=>setShowAdd(false)}><div className="modal" onClick={e=>e.stopPropagation()}>
        <div style={{display:'flex',justifyContent:'space-between',marginBottom:18}}>
          <div><div style={{fontFamily:'Playfair Display,serif',fontSize:20,fontWeight:700}}>Add Custom Activity</div><div style={{fontSize:12,opacity:.45,marginTop:3}}>Day {day+1} – {currentDay?.lbl}</div></div>
          <span style={{fontSize:22,cursor:'pointer',opacity:.5}} onClick={()=>setShowAdd(false)}>×</span>
        </div>
        <div style={{display:'flex',flexDirection:'column',gap:13}}>
          <div style={{display:'flex',gap:10}}>
            <div className="igrp" style={{flex:1}}><div className="ilbl">Emoji / Icon</div><input className="ifield" placeholder="e.g. 🍽️" value={newAct.ico} onChange={e=>setNewAct({...newAct,ico:e.target.value})} style={{textAlign:'center',fontSize:20}}/></div>
            <div className="igrp" style={{flex:1}}><div className="ilbl">Time</div><input className="ifield" type="time" value={newAct.t} onChange={e=>setNewAct({...newAct,t:e.target.value})}/></div>
          </div>
          <div className="igrp"><div className="ilbl">Activity / Restaurant / Place Name *</div><input className="ifield" placeholder="e.g. Dinner at Britto's" value={newAct.n} onChange={e=>setNewAct({...newAct,n:e.target.value})}/></div>
          <div className="igrp"><div className="ilbl">Location / Address</div><input className="ifield" placeholder="e.g. Baga Beach Road, Goa" value={newAct.l} onChange={e=>setNewAct({...newAct,l:e.target.value})}/></div>
          <div style={{display:'flex',gap:10}}>
            <div className="igrp" style={{flex:1}}><div className="ilbl">Estimated Cost</div><input className="ifield" placeholder="e.g. ₹800/person" value={newAct.c} onChange={e=>setNewAct({...newAct,c:e.target.value})}/></div>
            <div className="igrp" style={{flex:1}}><div className="ilbl">Duration</div><input className="ifield" placeholder="e.g. 2 hrs" value={newAct.d||''} onChange={e=>setNewAct({...newAct,d:e.target.value})}/></div>
          </div>
        </div>
        <div style={{display:'flex',gap:10,marginTop:20}}>
          <button className="btn-o" style={{flex:1}} onClick={()=>setShowAdd(false)}>Cancel</button>
          <button className="btn-p" style={{flex:1}} onClick={addAct}>✅ Add Activity</button>
        </div>
      </div></div>)}
    </div>
  )
}
