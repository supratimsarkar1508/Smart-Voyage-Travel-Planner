// SmartVoyage – CabPage | Supratim Sarkar | VIT Chennai | 2026
import React from 'react'
import { useState } from 'react'
import { estimateCabPrice } from '../../api/client.js'

export default function CabPage({toast}){
  const [stops,setStops]=useState(['','']);
  const [prices,setPrices]=useState(null);
  const [calculated,setCalculated]=useState(false);

  const addStop=()=>setStops(s=>[...s,'']);
  const removeStop=i=>setStops(s=>s.filter((_,idx)=>idx!==i));
  const updateStop=(i,val)=>setStops(s=>s.map((x,idx)=>idx===i?val:x));

  const calculate=()=>{
    const filled=stops.filter(s=>s.trim());
    if(filled.length<2){toast('Please enter at least 2 locations','e');return;}
    const est=estimateCabPrice(filled);
    setPrices(est);setCalculated(true);
    toast(`Fare estimated for ${filled.length} stop${filled.length>1?'s':''}!`,'s');
  };

  const bookCab=(type)=>{
    const pickup=encodeURIComponent(stops[0]||'');
    const drop=encodeURIComponent(stops[stops.length-1]||'');
    const url=type.includes('Uber')?`https://m.uber.com/ul/?action=setPickup&pickup[formatted_address]=${pickup}&dropoff[formatted_address]=${drop}`:`https://book.olacabs.com/?pickup_name=${pickup}&drop_name=${drop}`;
    window.open(url,'_blank');
    toast(`Opening ${type}...`,'i');
  };

  const cabs=[
    {type:'Rapido Bike',ico:'🏍️',priceKey:'Rapido Bike',cap:'1 seat',mul:1},
    {type:'Auto Rickshaw',ico:'🛺',priceKey:'Auto Rickshaw',cap:'3 seats',mul:1},
    {type:'Ola Mini / Uber Go',ico:'🚗',priceKey:'Ola Mini / Uber Go',cap:'4 seats',mul:1},
    {type:'Ola Prime / Uber Premier',ico:'🚕',priceKey:'Ola Prime / Uber Premier',cap:'4 seats',mul:1},
    {type:'Ola XL / Uber XL',ico:'🚙',priceKey:'Ola XL / Uber XL',cap:'6 seats',mul:1},
  ];

  return(<div className="page"><section className="sec">
    <div className="stag">🚕 Ride Booking</div>
    <div className="stit">Book a <span className="gt">Cab</span></div>
    <div className="ssub">Add multiple stops for your route. Get estimated fare before booking Uber or Ola.</div>

    <div className="card" style={{marginTop:28,padding:26}}>
      <div style={{fontSize:14,fontWeight:700,marginBottom:18}}>📍 Enter Your Route</div>
      {stops.map((s,i)=>(
        <div key={i} className="stop-row">
          <div style={{display:'flex',alignItems:'center',gap:10,flex:1}}>
            <div style={{width:28,height:28,borderRadius:8,background:i===0?'var(--sage)':i===stops.length-1?'var(--coral)':'var(--gold)',display:'flex',alignItems:'center',justifyContent:'center',color:'var(--ink)',fontSize:11,fontWeight:700,flexShrink:0}}>
              {i===0?'A':i===stops.length-1?'B':String.fromCharCode(65+i)}
            </div>
            <input className="ifield" placeholder={i===0?'📍 Pickup location':i===stops.length-1?'🏁 Drop location':`📌 Stop ${i+1} (via)`} value={s} onChange={e=>updateStop(i,e.target.value)}/>
          </div>
          {stops.length>2&&i>0&&i<stops.length-1&&(
            <button className="stop-remove" onClick={()=>removeStop(i)} title="Remove stop">×</button>
          )}
        </div>
      ))}
      <div style={{display:'flex',gap:10,marginTop:12,flexWrap:'wrap'}}>
        <button className="btn-o" style={{fontSize:12,padding:'9px 16px'}} onClick={addStop}>+ Add Stop</button>
        <button className="btn-p" onClick={calculate}>📊 Estimate Fare</button>
      </div>
    </div>

    {/* Route preview */}
    {stops.filter(s=>s.trim()).length>=2&&(
      <div className="card" style={{marginTop:16,padding:20}}>
        <div style={{fontSize:12,opacity:.45,marginBottom:12,fontWeight:600}}>🗺️ Route Preview</div>
        <div style={{display:'flex',flexDirection:'column',gap:6}}>
          {stops.filter(s=>s.trim()).map((s,i,arr)=>(
            <React.Fragment key={i}>
              <div style={{display:'flex',alignItems:'center',gap:10}}>
                <div style={{width:24,height:24,borderRadius:6,background:i===0?'var(--sage)':i===arr.length-1?'var(--coral)':'var(--gold)',display:'flex',alignItems:'center',justifyContent:'center',color:'var(--ink)',fontSize:10,fontWeight:700,flexShrink:0}}>{String.fromCharCode(65+i)}</div>
                <span style={{fontSize:13,fontWeight:500}}>{s}</span>
              </div>
              {i<arr.length-1&&<div style={{marginLeft:12,fontSize:16,opacity:.3}}>↓</div>}
            </React.Fragment>
          ))}
        </div>
      </div>
    )}

    {/* Fare estimates */}
    {calculated&&prices&&(
      <div style={{marginTop:24}}>
        <div style={{fontSize:14,fontWeight:700,marginBottom:16}}>🚖 Estimated Fares for Your Route</div>
        <div className="cabgrid">
          {cabs.map(cab=>{
            const est=prices[cab.priceKey];
            return(
              <div key={cab.type} className="cabcard">
                <div style={{fontSize:34,marginBottom:8}}>{cab.ico}</div>
                <div style={{fontSize:14,fontWeight:600}}>{cab.type}</div>
                <div style={{fontSize:11,opacity:.45,margin:'4px 0 12px'}}>{cab.cap}</div>
                <div style={{fontSize:20,fontWeight:700,color:'var(--gold)',marginBottom:4}}>
                  {est?`₹${est.toLocaleString('en-IN')}`:'N/A'}
                </div>
                <div style={{fontSize:10,opacity:.35,marginBottom:10}}>Approx. estimate</div>
                <button className="cabbtn" onClick={()=>bookCab(cab.type)}>Book Now →</button>
              </div>
            );
          })}
        </div>
        <div style={{marginTop:14,padding:12,background:'rgba(201,168,76,.07)',borderRadius:11,fontSize:12,opacity:.55}}>
          ⚠️ Fares are approximate estimates. Actual price depends on traffic, surge pricing and exact distance. Always confirm on the app.
        </div>
      </div>
    )}
    {!calculated&&(
      <div style={{textAlign:'center',padding:'40px 20px',opacity:.35}}>
        <div style={{fontSize:48,marginBottom:12}}>🚕</div>
        <div style={{fontSize:14}}>Enter your pickup and drop locations above, then click "Estimate Fare"</div>
      </div>
    )}
  </section></div>);
}

