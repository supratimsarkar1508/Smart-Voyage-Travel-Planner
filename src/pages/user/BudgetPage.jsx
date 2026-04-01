// SmartVoyage – BudgetPage | Supratim Sarkar | VIT Chennai | 2026
import { useState } from 'react'
import { TODAYSTR } from '../../data/constants.js'

export default function BudgetPage({toast}){
  const [b,setB]=useState({total:50000,transport:8000,hotel:16000,food:8000,activities:6000,misc:3000});
  const [expenses,setExpenses]=useState([
    {id:1,cat:'food',desc:'Restaurant dinner',amt:1200,date:'2026-04-01'},
    {id:2,cat:'transport',desc:'Auto rickshaw',amt:120,date:'2026-04-01'},
    {id:3,cat:'activities',desc:'Museum ticket',amt:300,date:'2026-04-02'},
  ]);
  const [newExp,setNewExp]=useState({cat:'food',desc:'',amt:'',date:TODAYSTR});
  const [showAddExp,setShowAddExp]=useState(false);
  const [tripDays,setTripDays]=useState(5);

  const spent=b.transport+b.hotel+b.food+b.activities+b.misc;
  const actualSpent=expenses.reduce((s,e)=>s+e.amt,0);
  const rem=b.total-spent;const over=spent>b.total;const pct=Math.min((spent/b.total)*100,100);
  const cats=[{k:'transport',l:'Transport ✈️🚕',c:'#c9a84c'},{k:'hotel',l:'Hotel / Stay 🏨',c:'#4a90d9'},{k:'food',l:'Food & Drinks 🍽️',c:'#5a8a6a'},{k:'activities',l:'Activities & Entry 🎭',c:'#7b68b0'},{k:'misc',l:'Shopping & Misc 🛍️',c:'#d96b4a'}];
  const tot=cats.reduce((s,c)=>s+b[c.k],0)||1;const R=80,CIRC=2*Math.PI*R;let off=0;
  const catMap={food:'#5a8a6a',transport:'#c9a84c',hotel:'#4a90d9',activities:'#7b68b0',misc:'#d96b4a'};
  const addExp=()=>{if(!newExp.desc||!newExp.amt){toast('Fill in all fields','e');return;}setExpenses(e=>[...e,{...newExp,id:Date.now(),amt:+newExp.amt}]);setNewExp({cat:'food',desc:'',amt:'',date:TODAYSTR});setShowAddExp(false);toast('Expense added!','s');};
  const removeExp=id=>setExpenses(e=>e.filter(x=>x.id!==id));
  const dailyBudget=Math.round(b.total/tripDays);
  const perCatPerDay=Math.round(b.food/tripDays);

  return(<div className="page"><section className="sec">
    <div className="stag">💰 Financial Planning</div>
    <div className="stit">Budget <span className="gt">Tracker</span></div>
    <div className="ssub">Plan your trip budget by category. Track actual expenses. Get alerts when you overspend.</div>

    {/* Top summary cards */}
    <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(160px,1fr))',gap:14,marginTop:28}}>
      {[
        {ico:'💳',lbl:'Total Budget',val:`₹${b.total.toLocaleString('en-IN')}`,c:'var(--gold)'},
        {ico:'📤',lbl:'Planned Spend',val:`₹${spent.toLocaleString('en-IN')}`,c:over?'var(--coral)':'var(--sage)'},
        {ico:'📥',lbl:'Remaining',val:`₹${Math.abs(rem).toLocaleString('en-IN')}`,c:rem>=0?'var(--sage)':'var(--coral)'},
        {ico:'📅',lbl:'Per Day',val:`₹${dailyBudget.toLocaleString('en-IN')}`,c:'#7b68b0'},
        {ico:'🧾',lbl:'Actual Spent',val:`₹${actualSpent.toLocaleString('en-IN')}`,c:'#4a90d9'},
      ].map(c=>(
        <div key={c.lbl} className="card" style={{padding:18,textAlign:'center'}}>
          <div style={{fontSize:24,marginBottom:8}}>{c.ico}</div>
          <div style={{fontSize:18,fontWeight:700,color:c.c}}>{c.val}</div>
          <div style={{fontSize:11,opacity:.45,marginTop:4}}>{c.lbl}</div>
        </div>
      ))}
    </div>

    <div className="bgrid" style={{marginTop:28}}>
      {/* Left: chart + categories */}
      <div className="card" style={{padding:28}}>
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:14}}>
          <div style={{fontSize:14,fontWeight:700}}>Spend Breakdown</div>
          <div style={{fontSize:12,color:over?'var(--coral)':'var(--sage)',fontWeight:600}}>{pct.toFixed(0)}% used</div>
        </div>
        <div className="pbr" style={{height:8,marginBottom:20}}><div className="pfill" style={{width:`${pct}%`,background:over?'var(--coral)':'linear-gradient(90deg,var(--gold),var(--sage))'}}/></div>

        <div style={{display:'flex',justifyContent:'center',margin:'10px 0 20px',position:'relative'}}>
          <svg width="180" height="180" viewBox="0 0 200 200" style={{transform:'rotate(-90deg)'}}>
            <circle cx="100" cy="100" r={R} fill="none" stroke="rgba(255,255,255,.05)" strokeWidth="22"/>
            {cats.map(cat=>{const frac=b[cat.k]/tot;const dash=frac*CIRC;const seg=<circle key={cat.k} cx="100" cy="100" r={R} fill="none" stroke={cat.c} strokeWidth="22" strokeDasharray={`${dash} ${CIRC-dash}`} strokeDashoffset={-off*CIRC} strokeLinecap="butt"/>;off+=frac;return seg;})}
          </svg>
          <div style={{position:'absolute',top:'50%',left:'50%',transform:'translate(-50%,-50%)',textAlign:'center'}}>
            <div style={{fontFamily:'Playfair Display,serif',fontSize:20,fontWeight:700,color:rem>=0?'var(--gold)':'var(--coral)'}}>₹{Math.abs(rem).toLocaleString('en-IN')}</div>
            <div style={{fontSize:10,opacity:.45,marginTop:2}}>{rem>=0?'Remaining':'Over!'}</div>
          </div>
        </div>

        <div style={{display:'flex',flexDirection:'column',gap:10}}>
          {cats.map(cat=>{
            const pct2=Math.min((b[cat.k]/b.total)*100,100);
            return(
              <div key={cat.k}>
                <div style={{display:'flex',alignItems:'center',gap:8,marginBottom:4}}>
                  <div style={{width:9,height:9,borderRadius:'50%',background:cat.c,flexShrink:0}}/>
                  <div style={{flex:1,fontSize:12}}>{cat.l}</div>
                  <div style={{fontSize:12,fontWeight:700}}>₹{b[cat.k].toLocaleString('en-IN')}</div>
                  <div style={{fontSize:10,opacity:.4}}>{pct2.toFixed(0)}%</div>
                </div>
                <div className="pbr" style={{height:4}}><div className="pfill" style={{width:`${pct2}%`,background:cat.c}}/></div>
              </div>
            );
          })}
        </div>
        {over&&<div style={{marginTop:16,background:'rgba(217,107,74,.1)',border:'1px solid rgba(217,107,74,.3)',borderRadius:11,padding:'12px 16px',fontSize:13,color:'var(--coral)',display:'flex',gap:8,alignItems:'center'}}>⚠️ Over budget by ₹{Math.abs(rem).toLocaleString('en-IN')}!</div>}
      </div>

      {/* Right: Set limits + per-day + tip */}
      <div style={{display:'flex',flexDirection:'column',gap:14}}>
        <div className="card" style={{padding:24}}>
          <div style={{fontSize:14,fontWeight:700,marginBottom:16}}>⚙️ Set Budget Limits</div>
          <div style={{display:'flex',flexDirection:'column',gap:10}}>
            <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:10}}>
              <div className="igrp"><div className="ilbl">Total Budget (₹)</div><input className="ifield" type="number" value={b.total} onChange={e=>setB({...b,total:+e.target.value})}/></div>
              <div className="igrp"><div className="ilbl">Trip Duration (days)</div><input className="ifield" type="number" min={1} max={30} value={tripDays} onChange={e=>setTripDays(Math.max(1,+e.target.value))}/></div>
            </div>
            {cats.map(cat=>(
              <div key={cat.k} className="igrp">
                <div className="ilbl" style={{display:'flex',justifyContent:'space-between'}}><span>{cat.l}</span><span style={{color:'var(--gold)',fontWeight:600}}>~₹{Math.round(b[cat.k]/tripDays).toLocaleString('en-IN')}/day</span></div>
                <input className="ifield" type="number" value={b[cat.k]} onChange={e=>setB({...b,[cat.k]:+e.target.value})}/>
                <div className="pbr"><div className="pfill" style={{width:`${Math.min((b[cat.k]/b.total)*100,100)}%`,background:cat.c}}/></div>
              </div>
            ))}
            <button className="btn-p" style={{marginTop:6}} onClick={()=>toast('Budget saved!','s')}>💾 Save Budget</button>
          </div>
        </div>

        <div className="card" style={{padding:20}}>
          <div style={{fontSize:14,fontWeight:700,marginBottom:12}}>💡 Travel Tip</div>
          <div style={{display:'flex',gap:10,fontSize:13,opacity:.7}}><span>💵</span><span>Carry ₹2,000 cash — not all places accept UPI</span></div>
        </div>
      </div>
    </div>

    {/* Expense Logger */}
    <div style={{marginTop:32}}>
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:18,flexWrap:'wrap',gap:10}}>
        <div>
          <div style={{fontSize:18,fontWeight:700}}>🧾 Expense Log</div>
          <div style={{fontSize:12,opacity:.45,marginTop:3}}>Track every rupee you spend. Total logged: ₹{actualSpent.toLocaleString('en-IN')}</div>
        </div>
        <button className="btn-p" style={{fontSize:13,padding:'10px 20px'}} onClick={()=>setShowAddExp(true)}>+ Add Expense</button>
      </div>
      {expenses.length===0?(
        <div style={{textAlign:'center',padding:32,opacity:.35,fontSize:13}}>No expenses logged yet. Click "Add Expense" to start tracking!</div>
      ):(
        <div style={{display:'flex',flexDirection:'column',gap:10}}>
          {expenses.map(e=>(
            <div key={e.id} style={{background:'var(--glass)',border:'1px solid rgba(255,255,255,.07)',borderRadius:12,padding:'14px 18px',display:'flex',alignItems:'center',gap:14}}>
              <div style={{width:10,height:10,borderRadius:'50%',background:catMap[e.cat]||'var(--gold)',flexShrink:0}}/>
              <div style={{flex:1}}>
                <div style={{fontSize:14,fontWeight:600}}>{e.desc}</div>
                <div style={{fontSize:11,opacity:.4,marginTop:2}}>{e.cat} · {new Date(e.date).toLocaleDateString('en-IN',{day:'numeric',month:'short'})}</div>
              </div>
              <div style={{fontSize:16,fontWeight:700,color:'var(--gold)'}}>₹{e.amt.toLocaleString('en-IN')}</div>
              <button onClick={()=>removeExp(e.id)} style={{background:'none',border:'none',color:'var(--coral)',fontSize:18,cursor:'pointer',opacity:.6,padding:'0 4px'}}>×</button>
            </div>
          ))}
          <div style={{padding:'12px 18px',background:'rgba(201,168,76,.07)',borderRadius:11,display:'flex',justifyContent:'space-between',fontSize:14,fontWeight:700}}>
            <span style={{opacity:.6}}>Total Spent</span>
            <span style={{color:'var(--gold)'}}>₹{actualSpent.toLocaleString('en-IN')}</span>
          </div>
        </div>
      )}
    </div>

    {showAddExp&&(<div className="moverlay" onClick={()=>setShowAddExp(false)}><div className="modal" onClick={e=>e.stopPropagation()}>
      <div style={{display:'flex',justifyContent:'space-between',marginBottom:18}}>
        <div style={{fontFamily:'Playfair Display,serif',fontSize:20,fontWeight:700}}>Add Expense</div>
        <span style={{fontSize:22,cursor:'pointer',opacity:.5}} onClick={()=>setShowAddExp(false)}>×</span>
      </div>
      <div style={{display:'flex',flexDirection:'column',gap:12}}>
        <div className="igrp"><div className="ilbl">Category</div>
          <select className="ifield" value={newExp.cat} onChange={e=>setNewExp({...newExp,cat:e.target.value})}>
            <option value="food">Food & Drinks 🍽️</option><option value="transport">Transport ✈️🚕</option>
            <option value="hotel">Hotel / Stay 🏨</option><option value="activities">Activities 🎭</option><option value="misc">Shopping & Misc 🛍️</option>
          </select>
        </div>
        <div className="igrp"><div className="ilbl">Description</div><input className="ifield" placeholder="e.g. Lunch at local dhaba" value={newExp.desc} onChange={e=>setNewExp({...newExp,desc:e.target.value})}/></div>
        <div className="igrp"><div className="ilbl">Amount (₹)</div><input className="ifield" type="number" placeholder="e.g. 450" value={newExp.amt} onChange={e=>setNewExp({...newExp,amt:e.target.value})}/></div>
        <div className="igrp"><div className="ilbl">Date</div><input className="ifield" type="date" value={newExp.date} onChange={e=>setNewExp({...newExp,date:e.target.value})}/></div>
      </div>
      <div style={{display:'flex',gap:10,marginTop:20}}>
        <button className="btn-o" style={{flex:1}} onClick={()=>setShowAddExp(false)}>Cancel</button>
        <button className="btn-p" style={{flex:1}} onClick={addExp}>Add Expense</button>
      </div>
    </div></div>)}
  </section></div>);
}

