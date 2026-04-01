// SmartVoyage – HomePage | Supratim Sarkar | VIT Chennai | 2026
import { useState } from 'react'
import { DESTS, TODAYSTR } from '../../data/constants.js'
import DestModal from '../../components/shop/DestModal.jsx'

export default function HomePage({setPage,toast,sharedDate,setSharedDate,sharedDest,setSharedDest}){
  const [tag,setTag]=useState('All');
  const [q,setQ]=useState('');
  const [sel,setSel]=useState(null);
  const [guests,setGuests]=useState(2);
  const travelDate=sharedDate;
  const setTravelDate=setSharedDate;
  const searchDest=sharedDest||'';
  const setSearchDest=setSharedDest;
  const tags=['All','Domestic','International','Beach','Adventure','Culture','City','Nature','Luxury'];
  const filtered=DESTS.filter(d=>(tag==='All'||d.type===tag.toLowerCase()||d.cat===tag)&&(d.name.toLowerCase().includes(q.toLowerCase())||d.country.toLowerCase().includes(q.toLowerCase())));

  const handleSearch=()=>{
    if(!searchDest){toast('Please select a destination','e');return;}
    if(!travelDate){toast('Please select a travel date','e');return;}
    const d=DESTS.find(x=>x.name===searchDest);
    toast(`Planning ${searchDest} from ${new Date(travelDate).toLocaleDateString('en-IN',{day:'numeric',month:'short'})} · ${guests} guest${guests>1?'s':''}!`,'s');
    setPage('itinerary');
  };

  return(<div className="page">
    <section className="hero">
      <div className="hero-bg"/>
      <div className="orb" style={{width:600,height:600,background:'#c9a84c',top:-220,right:-120,opacity:.18}}/>
      <div className="orb" style={{width:400,height:400,background:'#4a90d9',bottom:-100,left:-100,opacity:.2}}/>
      <div className="orb" style={{width:300,height:300,background:'#7b68b0',top:'50%',left:'35%',opacity:.15}}/>
      <div className="hero-content">
        <div className="htag"><span className="hdot"/>Smart Travel Planning</div>
        <h1>Plan Your Trip,<br/><span className="acc">Stress Free</span></h1>
        <p>SmartVoyage helps you plan trips, track budgets, book flights, pack smart and book cabs — all in one place. Made for travelers exploring India and beyond!</p>
        <div className="hero-btns">
          <button className="btn-p" style={{fontSize:16,padding:'16px 40px',borderRadius:14}} onClick={()=>setPage('itinerary')}>✨ Plan My Trip</button>
          <button className="btn-o" style={{fontSize:16,padding:'16px 36px',borderRadius:14}} onClick={()=>setPage('explore')}>🌍 Explore Destinations</button>
        </div>
        <div className="stats">
          <div><div className="snum">200+</div><div className="slbl">Users</div></div>
          <div><div className="snum">53</div><div className="slbl">Destinations</div></div>
          <div><div className="snum">4.2★</div><div className="slbl">Rating</div></div>
          <div><div className="snum">Free</div><div className="slbl">To Use</div></div>
        </div>
      </div>
    </section>

    {/* Search Bar */}
    <section style={{padding:'50px 32px',background:'linear-gradient(180deg,var(--ink),var(--ink2))'}}>
      <div style={{maxWidth:960,margin:'0 auto'}}>
        <div className="sbox">
          <div style={{display:'flex',flexDirection:'column',padding:'4px 10px',minWidth:160}}>
            <span style={{fontSize:10,opacity:.45,fontWeight:700,letterSpacing:1,textTransform:'uppercase',marginBottom:2}}>Destination</span>
            <select className="sf" style={{padding:'4px 0',fontSize:13}} value={searchDest} onChange={e=>setSearchDest(e.target.value)}>
              <option value="">Where to?</option>
              {DESTS.map(d=><option key={d.id} value={d.name}>{d.emoji} {d.name}</option>)}
            </select>
          </div>
          <div className="sdiv"/>
          <div style={{display:'flex',flexDirection:'column',padding:'4px 10px',minWidth:150}}>
            <span style={{fontSize:10,opacity:.45,fontWeight:700,letterSpacing:1,textTransform:'uppercase',marginBottom:2}}>Travel Date</span>
            <input type="date" className="sf" style={{padding:'4px 0',fontSize:13}} min={TODAYSTR} value={travelDate} onChange={e=>setTravelDate(e.target.value)}/>
          </div>
          <div className="sdiv"/>
          <div style={{display:'flex',flexDirection:'column',padding:'4px 10px',minWidth:100}}>
            <span style={{fontSize:10,opacity:.45,fontWeight:700,letterSpacing:1,textTransform:'uppercase',marginBottom:2}}>Guests</span>
            <div style={{display:'flex',alignItems:'center',gap:8}}>
              <button onClick={()=>setGuests(g=>Math.max(1,g-1))} style={{background:'var(--glass2)',border:'1px solid rgba(255,255,255,.12)',color:'var(--cream)',width:26,height:26,borderRadius:6,cursor:'pointer',fontSize:16,display:'flex',alignItems:'center',justifyContent:'center'}}>−</button>
              <span style={{fontSize:15,fontWeight:700,minWidth:20,textAlign:'center'}}>{guests}</span>
              <button onClick={()=>setGuests(g=>Math.min(20,g+1))} style={{background:'var(--glass2)',border:'1px solid rgba(255,255,255,.12)',color:'var(--cream)',width:26,height:26,borderRadius:6,cursor:'pointer',fontSize:16,display:'flex',alignItems:'center',justifyContent:'center'}}>+</button>
            </div>
          </div>
          <button className="sbtn" onClick={handleSearch}>🔍 Search</button>
        </div>
        {searchDest&&travelDate&&(
          <div style={{marginTop:12,fontSize:13,opacity:.6,display:'flex',gap:16,flexWrap:'wrap',alignItems:'center'}}>
            <span>📍 {DESTS.find(d=>d.name===searchDest)?.emoji} {searchDest}</span>
            <span>📅 {new Date(travelDate).toLocaleDateString('en-IN',{weekday:'long',day:'numeric',month:'long',year:'numeric'})}</span>
            <span>👥 {guests} guest{guests>1?'s':''}</span>
          </div>
        )}
        <div className="tags">{tags.map(t=><span key={t} className={`tag${tag===t?' on':''}`} onClick={()=>setTag(t)}>{t}</span>)}</div>
      </div>
    </section>

    {/* Destinations */}
    <section className="sec">
      <div className="stag">🌟 Popular Picks</div>
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-end',flexWrap:'wrap',gap:14}}>
        <div><div className="stit">Top <span className="gt">Destinations</span></div><div className="ssub">Browse {filtered.length} places — domestic and international!</div></div>
        <button className="btn-o" style={{fontSize:13,padding:'9px 18px'}} onClick={()=>setPage('explore')}>View All →</button>
      </div>
      <div className="dgrid">{filtered.slice(0,6).map(d=>(
        <div key={d.id} className="dcard" onClick={()=>setSel(d)} style={{background:`linear-gradient(135deg,hsl(${d.id*38},38%,11%),hsl(${d.id*38+28},28%,7%))`}}>
          <div className="dcard-bg">{d.emoji}</div><div className="dcard-ov"/>
          {d.tag&&<div className="dcard-badge">{d.tag}</div>}
          <div className="dcard-c">
            <div style={{fontFamily:'Playfair Display,serif',fontSize:20,fontWeight:700}}>{d.name}</div>
            <div style={{fontSize:12,opacity:.65,marginTop:3}}>📍 {d.country} · ⭐ {d.rating}</div>
            <div style={{marginTop:10,display:'inline-block',background:'rgba(201,168,76,.18)',border:'1px solid var(--gold)',color:'var(--gold2)',fontSize:11,fontWeight:600,padding:'4px 11px',borderRadius:100}}>From {d.price}</div>
          </div>
        </div>
      ))}</div>
      {filtered.length===0&&<div style={{textAlign:'center',opacity:.4,padding:'40px 0'}}>No results. Try a different search!</div>}
    </section>

    <div className="divline"/>

    {/* Features */}
    <section className="sec">
      <div className="stag">⚡ Features</div>
      <div className="stit">What You Can Do with <span className="gt">SmartVoyage</span></div>
      <div className="fgrid">{[
        {ico:'✈️',bg:'rgba(201,168,76,.14)',n:'Flight Search',d:'Search flights between any of our 53 destinations with real airline options and pricing.',p:'flights'},
        {ico:'💰',bg:'rgba(90,138,106,.14)',n:'Budget Tracker',d:'Set budget per category and track expenses. Alerts you when you go over.',p:'budget'},
        {ico:'🎒',bg:'rgba(74,144,217,.14)',n:'Packing Assistant',d:'Auto-generate packing checklist based on destination and trip length.',p:'packing'},
        {ico:'🗺️',bg:'rgba(217,107,74,.14)',n:'Itinerary Planner',d:'Day-by-day plans for all 53 destinations with real activities, times and costs.',p:'itinerary'},
        {ico:'💱',bg:'rgba(123,104,176,.14)',n:'Currency Converter',d:'Convert INR to 18 currencies with live exchange rates fetched from API.',p:'currency'},
        {ico:'🚕',bg:'rgba(201,168,76,.14)',n:'Multi-Stop Cab',d:'Add multiple stops, get distance-based fare estimate, book Uber/Ola.',p:'cab'},
      ].map(f=>(
        <div key={f.n} className="fc" onClick={()=>setPage(f.p)}>
          <div className="fi" style={{background:f.bg}}>{f.ico}</div>
          <div style={{fontSize:16,fontWeight:600,marginBottom:8}}>{f.n}</div>
          <div style={{fontSize:13,opacity:.58,lineHeight:1.65}}>{f.d}</div>
          <div style={{marginTop:14,fontSize:12,color:'var(--gold)',fontWeight:600}}>Open →</div>
        </div>
      ))}</div>
    </section>

    <div style={{background:'rgba(0,0,0,.3)',borderTop:'1px solid rgba(255,255,255,.05)',padding:'28px 32px 90px',textAlign:'center'}}>
      <div style={{fontSize:18,marginBottom:6}}>✈️ <span style={{fontFamily:'Playfair Display,serif',fontWeight:700,color:'var(--gold)'}}>SmartVoyage</span></div>
      <div style={{fontSize:12,opacity:.35,marginBottom:4}}>A Travel Planning Website — College Project</div>
      <div style={{fontSize:11,opacity:.25}}>Made by <strong style={{opacity:1,color:'var(--gold2)'}}>Supratim Sarkar</strong> · 2nd Year CSE CORE · 2026</div>
    </div>

    <DestModal d={sel} onClose={()=>setSel(null)}
      onPlan={()=>{if(sel)setSearchDest(sel.name);setSel(null);setPage('itinerary');toast('Planning trip!','s');}}
      onCab={()=>{setSel(null);setPage('cab');toast('Cab booking opened','i');}}
      onFlight={()=>{setSel(null);setPage('flights');toast('Opening flights','i');}}/>
  </div>);
}

