// SmartVoyage – FlightsPage | Supratim Sarkar | VIT Chennai | 2026
import { useState } from 'react'
import { DESTS, TODAYSTR } from '../../data/constants.js'
import { getFlights } from '../../api/client.js'

export default function FlightsPage({toast}){
  const [from,setFrom]=useState('Kolkata');
  const [to,setTo]=useState('Goa');
  const [date,setDate]=useState(TODAYSTR);
  const [guests,setGuests]=useState(1);
  const [cls,setCls]=useState('Economy');
  const [flights,setFlights]=useState([]);
  const [searched,setSearched]=useState(false);

  const search=()=>{
    if(from===to){toast('Origin and destination cannot be same','e');return;}
    const res=getFlights(from,to,DESTS);
    setFlights(res);
    setSearched(true);
    toast(`Found ${res.length} flights from ${from} to ${to}`,'s');
  };

  const book=(f)=>{
    const url=`https://www.makemytrip.com/flights/`;
    window.open(url,'_blank');
    toast(`Opening booking for ${f.name} – ${f.from} → ${f.to}`,'i');
  };

  return(<div className="page"><section className="sec">
    <div className="stag">✈️ Flight Search</div>
    <div className="stit">Search <span className="gt">Flights</span></div>
    <div className="ssub">Find flights between any of our {DESTS.length} destinations. All prices in ₹.</div>

    <div className="card" style={{marginTop:28,padding:28}}>
      <div style={{display:'grid',gridTemplateColumns:'1fr 1fr 1fr 1fr',gap:14,flexWrap:'wrap'}}>
        <div className="igrp">
          <div className="ilbl">From</div>
          <select className="ifield" value={from} onChange={e=>setFrom(e.target.value)}>
            {DESTS.map(d=><option key={d.id} value={d.name}>{d.emoji} {d.name}</option>)}
          </select>
        </div>
        <div className="igrp">
          <div className="ilbl">To</div>
          <select className="ifield" value={to} onChange={e=>setTo(e.target.value)}>
            {DESTS.map(d=><option key={d.id} value={d.name}>{d.emoji} {d.name}</option>)}
          </select>
        </div>
        <div className="igrp">
          <div className="ilbl">Travel Date</div>
          <input type="date" className="ifield" min={TODAYSTR} value={date} onChange={e=>setDate(e.target.value)}/>
        </div>
        <div className="igrp">
          <div className="ilbl">Class</div>
          <select className="ifield" value={cls} onChange={e=>setCls(e.target.value)}>
            <option>Economy</option><option>Premium Economy</option><option>Business</option><option>First Class</option>
          </select>
        </div>
      </div>
      <div style={{display:'flex',alignItems:'center',gap:14,marginTop:18,flexWrap:'wrap'}}>
        <div style={{display:'flex',alignItems:'center',gap:10}}>
          <span style={{fontSize:13,opacity:.6}}>Passengers:</span>
          <button onClick={()=>setGuests(g=>Math.max(1,g-1))} style={{background:'var(--glass2)',border:'1px solid rgba(255,255,255,.12)',color:'var(--cream)',width:30,height:30,borderRadius:7,cursor:'pointer',fontSize:18,display:'flex',alignItems:'center',justifyContent:'center'}}>−</button>
          <span style={{fontSize:15,fontWeight:700,minWidth:24,textAlign:'center'}}>{guests}</span>
          <button onClick={()=>setGuests(g=>Math.min(9,g+1))} style={{background:'var(--glass2)',border:'1px solid rgba(255,255,255,.12)',color:'var(--cream)',width:30,height:30,borderRadius:7,cursor:'pointer',fontSize:18,display:'flex',alignItems:'center',justifyContent:'center'}}>+</button>
        </div>
        <button className="btn-p" onClick={search} style={{marginLeft:'auto'}}>🔍 Search Flights</button>
      </div>
    </div>

    {searched&&(
      <div style={{marginTop:28}}>
        {flights.length===0?(
          <div style={{textAlign:'center',padding:40,opacity:.45}}>
            <div style={{fontSize:48,marginBottom:12}}>✈️</div>
            <div>No direct flights found. Try a different route!</div>
          </div>
        ):(
          <>
            <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:18,flexWrap:'wrap',gap:10}}>
              <div style={{fontFamily:'Playfair Display,serif',fontSize:22,fontWeight:700}}>
                {DESTS.find(d=>d.name===from)?.emoji} {from} → {DESTS.find(d=>d.name===to)?.emoji} {to}
              </div>
              <div style={{fontSize:13,opacity:.5}}>{date?new Date(date).toLocaleDateString('en-IN',{weekday:'long',day:'numeric',month:'long',year:'numeric'}):''} · {guests} pax · {cls}</div>
            </div>
            <div className="flt-grid">
              {flights.map((f,i)=>(
                <div key={i} className="flt-card">
                  <div className="flt-airline">{f.logo} {f.name} · {f.code}{Math.floor(Math.random()*900+100)}</div>
                  <div className="flt-route">{f.from} → {f.to}</div>
                  <div className="flt-info">🕐 {f.dep} – {f.arr} · ⏱ {f.dur} · {f.stops}</div>
                  <div className="flt-price">₹{(f.price*guests).toLocaleString('en-IN')} <span style={{fontSize:13,opacity:.5}}>({guests} pax)</span></div>
                  <div style={{display:'flex',gap:8}}>
                    <button className="flt-btn" onClick={()=>book(f)}>Book on MakeMyTrip →</button>
                  </div>
                  {i===0&&<div style={{marginTop:8,fontSize:11,color:'var(--sage)',fontWeight:600}}>⭐ Best Price</div>}
                </div>
              ))}
            </div>
            <div style={{marginTop:16,padding:14,background:'rgba(201,168,76,.07)',borderRadius:12,fontSize:12,opacity:.6}}>
              ℹ️ Prices shown are estimates based on typical fares. Actual prices may vary. Click "Book" to see live prices on MakeMyTrip.
            </div>
          </>
        )}
      </div>
    )}
    {!searched&&(
      <div style={{textAlign:'center',padding:'50px 20px',opacity:.35}}>
        <div style={{fontSize:64,marginBottom:16}}>✈️</div>
        <div style={{fontSize:16,fontWeight:600,marginBottom:8}}>Ready to fly?</div>
        <div style={{fontSize:13}}>Select your origin, destination, date and click Search!</div>
      </div>
    )}
  </section></div>);
}

