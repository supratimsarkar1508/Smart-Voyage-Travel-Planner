// SmartVoyage – ProfilePage | Supratim Sarkar | VIT Chennai | 2026
import { useState } from 'react'

export default function ProfilePage({toast}){
  const [edit,setEdit]=useState(false);
  const [p,setP]=useState({
    name:'Supratim Sarkar',
    email:'supratimsarkar1508@gmail.com',
    phone:'6291067536',
    city:'Kolkata, West Bengal',
    dob:'2006-08-15',
    gender:'Male',
    college:'VIT Chennai',
    year:'2nd Year',
    bio:'Passionate traveller and tech enthusiast. Love exploring new places on a budget!',
    trips:3,countries:1,reviews:2,
    instagram:'@supratim_s',
  });
  const hist=[
    {dest:'Goa',emoji:'🏖️',date:'Dec 2024',r:'⭐⭐⭐⭐⭐',nights:5},
    {dest:'Manali',emoji:'🏔️',date:'Jun 2024',r:'⭐⭐⭐⭐',nights:4},
    {dest:'Darjeeling',emoji:'🍵',date:'Oct 2023',r:'⭐⭐⭐⭐⭐',nights:3},
  ];
  const S=(k,v)=>setP(prev=>({...prev,[k]:v}));
  const fi=(k,ph,type='text')=>(
    <div className="igrp">
      <div className="ilbl">{ph}</div>
      {type==='textarea'
        ?<textarea className="ifield" rows={3} style={{resize:'vertical'}} value={p[k]||''} onChange={e=>S(k,e.target.value)}/>
        :<input className="ifield" type={type} value={p[k]||''} onChange={e=>S(k,e.target.value)} placeholder={ph}/>
      }
    </div>
  );

  const PROJECT_DESC=`Developed a comprehensive travel planning web application as part of my second-year college project with my other 2 teammates. SmartVoyage streamlines the entire travel experience by integrating multiple features into a single platform, including intelligent itinerary planning, real-time budget tracking, packing checklist management, and currency conversion.

The application also offers advanced functionalities such as multi-stop cab booking and flight search, enabling users to efficiently organize and manage their trips from start to finish.

— Supratim Sarkar`;
  const TECH_STACK=['ReactJS','HTML5','CSS3','JavaScript'];

  return(<div className="page"><section className="sec">
    <div className="stag">👤 Travel Profile</div>
    <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-end',flexWrap:'wrap',gap:14}}>
      <div className="stit">My <span className="gt">Profile</span></div>
      <button className="btn-p" style={{fontSize:12,padding:'9px 18px'}} onClick={()=>{setEdit(!edit);if(edit)toast('Profile saved!','s');}}>
        {edit?'✅ Save Changes':'✏️ Edit Profile'}
      </button>
    </div>

    {/* Profile Card */}
    <div className="pcard">
      <div className="pavatar">🧳</div>
      <div style={{flex:1}}>
        {edit?(
          <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:10}}>
            {fi('name','Full Name')}
            {fi('email','Email','email')}
            {fi('phone','Phone Number')}
            {fi('city','City, State')}
            {fi('dob','Date of Birth','date')}
            <div className="igrp">
              <div className="ilbl">Gender</div>
              <select className="ifield" value={p.gender} onChange={e=>S('gender',e.target.value)}>
                <option>Male</option><option>Female</option><option>Other</option><option>Prefer not to say</option>
              </select>
            </div>
            {fi('college','College / University')}
            <div className="igrp">
              <div className="ilbl">Year of Study</div>
              <select className="ifield" value={p.year} onChange={e=>S('year',e.target.value)}>
                <option>1st Year</option><option>2nd Year</option><option>3rd Year</option><option>4th Year</option><option>Graduated</option>
              </select>
            </div>
            <div style={{gridColumn:'1/-1'}}>{fi('bio','Bio / About Me','textarea')}</div>
            {fi('instagram','Instagram Handle')}
          </div>
        ):(
          <>
            <div style={{fontFamily:'Playfair Display,serif',fontSize:22,fontWeight:700}}>{p.name}</div>
            <div style={{fontSize:13,opacity:.45,marginTop:3}}>{p.email} · 📞 {p.phone}</div>
            <div style={{fontSize:13,opacity:.45,marginTop:2}}>📍 {p.city}</div>
            <div style={{fontSize:13,opacity:.45,marginTop:2}}>🎓 {p.college} · {p.year}{p.dob?` · Born ${new Date(p.dob).toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'})}`:''}</div>
            {p.bio&&<div style={{fontSize:13,opacity:.6,marginTop:8,fontStyle:'italic'}}>"{p.bio}"</div>}
            <div style={{marginTop:10,display:'flex',gap:7,flexWrap:'wrap'}}>
              {['Budget Traveler','College Student','Weekend Tripper','Foodie'].map(t=><span key={t} className="tag" style={{fontSize:11,padding:'4px 11px'}}>{t}</span>)}
              {p.instagram&&<span className="tag" style={{fontSize:11,padding:'4px 11px'}}>📷 {p.instagram}</span>}
            </div>
          </>
        )}
      </div>
      {!edit&&(
        <div style={{display:'flex',gap:28,flexWrap:'wrap',flexShrink:0}}>
          {[['Trips',p.trips],['Countries',p.countries],['Reviews',p.reviews]].map(([l,v])=>(
            <div key={l} style={{textAlign:'center'}}>
              <div style={{fontFamily:'Playfair Display,serif',fontSize:22,fontWeight:700,color:'var(--gold)'}}>{v}</div>
              <div style={{fontSize:11,opacity:.4,marginTop:2}}>{l}</div>
            </div>
          ))}
        </div>
      )}
      {edit&&(
        <div style={{display:'flex',flexDirection:'column',gap:10,flexShrink:0,minWidth:120}}>
          <div className="igrp"><div className="ilbl">Trips</div><input className="ifield" type="number" value={p.trips} onChange={e=>S('trips',+e.target.value)} style={{width:80}}/></div>
          <div className="igrp"><div className="ilbl">Countries</div><input className="ifield" type="number" value={p.countries} onChange={e=>S('countries',+e.target.value)} style={{width:80}}/></div>
          <div className="igrp"><div className="ilbl">Reviews</div><input className="ifield" type="number" value={p.reviews} onChange={e=>S('reviews',+e.target.value)} style={{width:80}}/></div>
        </div>
      )}
    </div>

    {/* Trip History */}
    <div style={{marginTop:36}}>
      <div style={{fontSize:14,fontWeight:700,marginBottom:16}}>🗂️ Trip History</div>
      <div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:14}}>
        {hist.map((t,i)=>(<div key={i} className="card" style={{padding:18,cursor:'pointer'}}>
          <div style={{fontSize:28,marginBottom:8}}>{t.emoji}</div>
          <div style={{fontSize:14,fontWeight:600}}>{t.dest}</div>
          <div style={{fontSize:11,opacity:.38,marginTop:3}}>{t.date} · {t.nights} nights</div>
          <div style={{marginTop:10,fontSize:13,color:'var(--gold)'}}>{t.r}</div>
        </div>))}
      </div>
    </div>

    {/* About This Project – fixed, non-editable */}
    <div className="card" style={{marginTop:24,padding:28,borderColor:'rgba(201,168,76,.18)'}}>
      <div style={{fontSize:14,fontWeight:700,marginBottom:16}}>📝 About This Project</div>
      <div style={{fontSize:13,lineHeight:1.9,opacity:.7,whiteSpace:'pre-line'}}>{PROJECT_DESC}</div>
      <div style={{marginTop:20,display:'flex',gap:8,flexWrap:'wrap'}}>
        {TECH_STACK.map(t=><span key={t} style={{background:'rgba(201,168,76,.09)',border:'1px solid rgba(201,168,76,.22)',color:'var(--gold2)',fontSize:11,padding:'4px 12px',borderRadius:100}}>{t}</span>)}
      </div>
      <div style={{marginTop:14,fontSize:12,opacity:.38}}>📅 2026 – Supratim Sarkar, VIT Chennai</div>
    </div>

  </section></div>);
}

/* ─── APP ─────────────────────────────────────────────────────────────── */
