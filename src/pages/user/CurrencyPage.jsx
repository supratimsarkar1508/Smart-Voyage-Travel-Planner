// SmartVoyage – CurrencyPage | Supratim Sarkar | VIT Chennai | 2026
import { useState, useEffect } from 'react'
import { BASE_CURRENCIES } from '../../data/constants.js'

export default function CurrencyPage({toast}){
  const [amt,setAmt]=useState('1');
  const [to,setTo]=useState('USD');
  const [swapped,setSwapped]=useState(false);
  const [liveRates,setLiveRates]=useState({});
  const [rateLoading,setRateLoading]=useState(true);
  const [lastUpdated,setLastUpdated]=useState(null);
  const [apiSource,setApiSource]=useState('');

  // Build rates object from raw API rates (raw = 1 INR = X foreign)
  const buildRates=(raw)=>{
    const r={};
    Object.entries(BASE_CURRENCIES).forEach(([code,info])=>{
      const ratePerINR=raw[code];
      if(ratePerINR){
        r[code]={...info,ratePerINR:parseFloat(ratePerINR.toFixed(8)),inrPerUnit:parseFloat((1/ratePerINR).toFixed(4))};
      } else {
        r[code]={...info,ratePerINR:info.base,inrPerUnit:parseFloat((1/info.base).toFixed(2))};
      }
    });
    return r;
  };

  useEffect(()=>{
    setRateLoading(true);
    // Primary: frankfurter.app - free, no CORS issues, always current
    fetch('https://api.frankfurter.app/latest?from=INR&to=USD,EUR,GBP,AED,SGD,THB,JPY,AUD,MYR,QAR,MUR,RUB,CNY,CAD,CHF,NZD,LKR,IDR')
      .then(r=>r.json())
      .then(data=>{
        if(data.rates){
          setLiveRates(buildRates(data.rates));
          setLastUpdated(new Date());
          setApiSource('frankfurter.app');
          setRateLoading(false);
        } else { throw new Error('no rates'); }
      })
      .catch(()=>{
        // Fallback 1: exchangerate-api
        fetch('https://api.exchangerate-api.com/v4/latest/INR')
          .then(r=>r.json())
          .then(data=>{
            if(data.rates){ setLiveRates(buildRates(data.rates));setLastUpdated(new Date());setApiSource('exchangerate-api');setRateLoading(false);}
            else throw new Error('no rates');
          })
          .catch(()=>{
            // Fallback 2: open.er-api
            fetch('https://open.er-api.com/v6/latest/INR')
              .then(r=>r.json())
              .then(data=>{
                if(data.rates){setLiveRates(buildRates(data.rates));setLastUpdated(new Date());setApiSource('er-api');setRateLoading(false);}
                else throw new Error('no rates');
              })
              .catch(()=>{
                // Last resort: build from base values (rough)
                const fallback={};
                Object.entries(BASE_CURRENCIES).forEach(([code,info])=>{
                  fallback[code]={...info,ratePerINR:info.base,inrPerUnit:parseFloat((1/info.base).toFixed(2))};
                });
                setLiveRates(fallback);setRateLoading(false);setApiSource('offline');
                toast('Could not fetch live rates – using approximate rates','i');
              });
          });
      });
  },[]);

  const cur=liveRates[to]||{...BASE_CURRENCIES[to],ratePerINR:BASE_CURRENCIES[to]?.base||0.012,inrPerUnit:Math.round(1/(BASE_CURRENCIES[to]?.base||0.012))};
  const sym=cur.sym||'$';

  // swapped=false: user enters INR amount, converts to foreign
  // swapped=true: user enters foreign amount, converts to INR
  const result = swapped
    ? (parseFloat(amt||0) * cur.inrPerUnit).toFixed(2)
    : (parseFloat(amt||0) * cur.ratePerINR).toFixed(4)*1;

  const fromLabel = swapped ? (cur.name) : 'Indian Rupee (₹)';
  const toLabel   = swapped ? 'Indian Rupee (₹)' : cur.name;

  return(<div className="page"><section className="sec">
    <div className="stag">💱 Exchange Rates</div>
    <div style={{display:'flex',alignItems:'center',gap:14,flexWrap:'wrap',marginBottom:0}}>
      <div><div className="stit">Currency <span className="gt">Converter</span></div><div className="ssub">Live rates updated daily. 1 USD ≈ ₹{liveRates['USD']?.inrPerUnit||84} as of today.</div></div>
      <div style={{marginLeft:'auto'}}>
        {rateLoading?(
          <div style={{display:'flex',alignItems:'center',gap:6,fontSize:12,opacity:.6}}>⏳ Fetching live rates...</div>
        ):(
          <div className="live-badge">
            <span className="live-dot"/>LIVE
            {lastUpdated&&<span style={{marginLeft:4,opacity:.8}}>· {lastUpdated.toLocaleTimeString('en-IN',{hour:'2-digit',minute:'2-digit'})}</span>}
            {apiSource&&apiSource!=='offline'&&<span style={{marginLeft:4,opacity:.5,fontSize:9}}>via {apiSource}</span>}
            {apiSource==='offline'&&<span style={{marginLeft:4,color:'var(--coral)',fontSize:9}}>APPROX</span>}
          </div>
        )}
      </div>
    </div>

    <div className="cconv">
      <div style={{display:'flex',alignItems:'flex-end',gap:12}}>
        <div className="igrp" style={{flex:1}}>
          <div className="ilbl">{fromLabel}</div>
          <input className="ifield" type="number" min="0" value={amt} onChange={e=>setAmt(e.target.value)} placeholder="Enter amount"/>
        </div>
        <button className="cswap" onClick={()=>{setSwapped(s=>!s);}} title="Swap currencies">⇄</button>
        <div className="igrp" style={{flex:1}}>
          <div className="ilbl">{toLabel}</div>
          <select className="ifield" value={to} onChange={e=>setTo(e.target.value)}>
            {Object.entries(liveRates).length>0
              ? Object.entries(liveRates).map(([code,info])=><option key={code} value={code}>{info.flag} {code} – {info.name}</option>)
              : Object.entries(BASE_CURRENCIES).map(([code,info])=><option key={code} value={code}>{info.flag} {code} – {info.name}</option>)
            }
          </select>
        </div>
      </div>
      <div style={{height:1,background:'rgba(255,255,255,.06)',margin:'22px 0'}}/>
      <div style={{textAlign:'center',fontFamily:'Playfair Display,serif',fontSize:36,fontWeight:700,color:'var(--gold)'}}>
        {swapped ? `₹${Number(result).toLocaleString('en-IN')}` : `${sym} ${Number(result).toFixed(4)*1}`}
      </div>
      <div style={{textAlign:'center',fontSize:13,opacity:.5,marginTop:10}}>
        {swapped
          ? `1 ${to} = ₹${cur.inrPerUnit}`
          : `1 INR = ${sym} ${cur.ratePerINR}`
        }
      </div>
      <div style={{textAlign:'center',fontSize:10,opacity:.3,marginTop:6}}>
        {lastUpdated ? `Rates updated: ${lastUpdated.toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'})} ${lastUpdated.toLocaleTimeString('en-IN',{hour:'2-digit',minute:'2-digit'})}` : 'Fetching rates...'}
        {apiSource==='offline'&&' · Offline approximate rates'}
      </div>
    </div>

    {/* All rates grid – shows INR per 1 unit of foreign (more useful) */}
    <div style={{marginTop:36}}>
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:16,flexWrap:'wrap',gap:8}}>
        <div style={{fontSize:14,fontWeight:700}}>📊 All Rates (1 unit = ₹)</div>
        {!rateLoading&&<div style={{fontSize:11,opacity:.4}}>{apiSource!=='offline'?'Live market rates':'Approximate rates'}</div>}
      </div>
      {rateLoading?(
        <div style={{textAlign:'center',padding:32,opacity:.4,fontSize:13}}>⏳ Loading live exchange rates...</div>
      ):(
        <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(175px,1fr))',gap:12}}>
          {Object.entries(liveRates).map(([code,info])=>(
            <div key={code} className="card" style={{padding:'14px 18px',cursor:'pointer',transition:'all .2s'}} onClick={()=>{setTo(code);setSwapped(true);}}>
              <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
                <div>
                  <div style={{fontSize:13,fontWeight:700}}>{info.flag} {code}</div>
                  <div style={{fontSize:10,opacity:.38,marginTop:1}}>{info.name}</div>
                </div>
                <div style={{textAlign:'right'}}>
                  <div style={{fontSize:15,fontWeight:700,color:'var(--gold)'}}>₹{info.inrPerUnit}</div>
                  <div style={{fontSize:9,opacity:.3,marginTop:1}}>per 1 {code}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  </section></div>);
}

