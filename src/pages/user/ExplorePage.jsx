// SmartVoyage – ExplorePage | Supratim Sarkar | VIT Chennai | 2026
import { useState } from 'react'
import { DESTS } from '../../data/constants.js'
import DestModal from '../../components/shop/DestModal.jsx'

export default function ExplorePage({setPage,toast,setSharedDest,setSharedDate}){
  const [filter,setFilter]=useState('All');const [sel,setSel]=useState(null);
  const types=['All','Domestic','International','Beach','Adventure','Culture','City','Nature','Luxury'];
  const filtered=DESTS.filter(d=>filter==='All'||d.type===filter.toLowerCase()||d.cat===filter);
  return(<div className="page"><section className="sec">
    <div className="stag">🌍 Destination Discovery</div>
    <div className="stit">Explore <span className="gt">Destinations</span></div>
    <div className="ssub">Browse all {DESTS.length} destinations. Click any place for details!</div>
    <div className="tags" style={{marginTop:20}}>{types.map(t=><span key={t} className={`tag${filter===t?' on':''}`} onClick={()=>setFilter(t)}>{t}</span>)}</div>
    <div className="dgrid" style={{marginTop:24}}>{filtered.map(d=>(
      <div key={d.id} className="dcard" onClick={()=>setSel(d)} style={{background:`linear-gradient(135deg,hsl(${d.id*38},38%,11%),hsl(${d.id*38+28},28%,7%))`}}>
        <div className="dcard-bg">{d.emoji}</div><div className="dcard-ov"/>
        {d.tag&&<div className="dcard-badge">{d.tag}</div>}
        <div className="dcard-c">
          <div style={{fontFamily:'Playfair Display,serif',fontSize:18,fontWeight:700}}>{d.name}</div>
          <div style={{fontSize:11,opacity:.6,marginTop:2}}>📍 {d.country} · ⭐ {d.rating}</div>
          <div style={{marginTop:8,display:'inline-block',background:'rgba(201,168,76,.18)',border:'1px solid var(--gold)',color:'var(--gold2)',fontSize:10,fontWeight:600,padding:'3px 10px',borderRadius:100}}>From {d.price}</div>
        </div>
      </div>
    ))}</div>
  </section>
  <DestModal d={sel} onClose={()=>setSel(null)}
    onPlan={()=>{if(sel&&setSharedDest)setSharedDest(sel.name);setSel(null);setPage('itinerary');toast('Planning trip!','s');}}
    onCab={()=>{setSel(null);setPage('cab');toast('Opening cab booking','i');}}
    onFlight={()=>{setSel(null);setPage('flights');toast('Opening flights','i');}}/>
  </div>);
}

