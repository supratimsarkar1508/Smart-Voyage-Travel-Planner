// SmartVoyage – PackingPage | Supratim Sarkar | VIT Chennai | 2026
import { useState } from 'react'
import { DESTS, PACKING } from '../../data/constants.js'

export default function PackingPage({toast}){
  const [checked,setChecked]=useState({});
  const [dest,setDest]=useState('Goa');

  /* ── Destination packing profiles ─────────────────────────────────── */
  const DEST_PROFILES={
    // Beach / Coastal
    Goa:           {climate:'hot_humid',terrain:'beach',intl:false,tags:['beach','nightlife','water_sports']},
    Kerala:        {climate:'tropical',terrain:'backwater_hills',intl:false,tags:['beach','nature','ayurveda']},
    Andaman:       {climate:'tropical',terrain:'beach_island',intl:false,tags:['beach','diving','island']},
    Lakshadweep:   {climate:'tropical',terrain:'beach_island',intl:false,tags:['beach','diving','island']},
    Pondicherry:   {climate:'hot_humid',terrain:'beach_city',intl:false,tags:['beach','heritage','cycling']},
    Alleppey:      {climate:'tropical',terrain:'backwater',intl:false,tags:['houseboat','nature','beach']},
    Maldives:      {climate:'tropical',terrain:'beach_island',intl:true,tags:['beach','diving','luxury']},
    Bali:          {climate:'tropical',terrain:'beach_hills',intl:true,tags:['beach','culture','temple']},
    Thailand:      {climate:'tropical',terrain:'beach_city',intl:true,tags:['beach','nightlife','temple']},
    Mauritius:     {climate:'tropical',terrain:'beach_island',intl:true,tags:['beach','luxury','diving']},
    // Snow / Mountain
    Manali:        {climate:'cold',terrain:'mountain_snow',intl:false,tags:['snow','trekking','adventure']},
    Kashmir:       {climate:'cold',terrain:'mountain_snow',intl:false,tags:['snow','houseboat','gardens']},
    Ladakh:        {climate:'extreme_cold',terrain:'high_altitude',intl:false,tags:['adventure','desert','monasteries']},
    Shimla:        {climate:'cold',terrain:'mountain',intl:false,tags:['hill_station','snow','heritage']},
    'Spiti Valley':{climate:'extreme_cold',terrain:'high_altitude',intl:false,tags:['adventure','monasteries','camping']},
    Sikkim:        {climate:'cold',terrain:'mountain',intl:false,tags:['nature','trekking','monasteries']},
    Uttarakhand:   {climate:'cold',terrain:'mountain',intl:false,tags:['pilgrimage','trekking','nature']},
    Meghalaya:     {climate:'rainy',terrain:'hills_caves',intl:false,tags:['nature','caves','waterfalls']},
    Dharamshala:   {climate:'cold',terrain:'mountain',intl:false,tags:['spiritual','trekking','nature']},
    Darjeeling:    {climate:'cold',terrain:'hill_station',intl:false,tags:['tea','nature','trekking']},
    Ooty:          {climate:'moderate',terrain:'hill_station',intl:false,tags:['nature','tea','gardens']},
    Nepal:         {climate:'cold',terrain:'himalaya',intl:true,tags:['trekking','adventure','spiritual']},
    Bhutan:        {climate:'cold',terrain:'mountain',intl:true,tags:['culture','trekking','spiritual']},
    Switzerland:   {climate:'cold',terrain:'mountain_snow',intl:true,tags:['snow','luxury','scenic']},
    Canada:        {climate:'cold',terrain:'mountain_city',intl:true,tags:['nature','snow','adventure']},
    // Desert
    Rajasthan:     {climate:'hot_dry',terrain:'desert_heritage',intl:false,tags:['heritage','desert','camel']},
    Jaisalmer:     {climate:'hot_dry',terrain:'desert',intl:false,tags:['desert','heritage','camel']},
    'Rann of Kutch':{climate:'hot_dry',terrain:'desert_salt',intl:false,tags:['desert','nature','culture']},
    Dubai:         {climate:'hot_dry',terrain:'city_desert',intl:true,tags:['luxury','desert','shopping']},
    Qatar:         {climate:'hot_dry',terrain:'city_desert',intl:true,tags:['luxury','culture','desert']},
    // Heritage / Culture / City
    Varanasi:      {climate:'hot_humid',terrain:'city_river',intl:false,tags:['spiritual','heritage','ghat']},
    Hampi:         {climate:'hot_dry',terrain:'ruins_rocks',intl:false,tags:['heritage','ruins','trekking']},
    Agra:          {climate:'hot_humid',terrain:'city',intl:false,tags:['heritage','mughal','architecture']},
    Amritsar:      {climate:'moderate',terrain:'city',intl:false,tags:['spiritual','heritage','culture']},
    Kolkata:       {climate:'hot_humid',terrain:'city',intl:false,tags:['culture','heritage','food']},
    Mumbai:        {climate:'hot_humid',terrain:'city_coast',intl:false,tags:['city','food','nightlife']},
    'Tamil Nadu':  {climate:'hot_humid',terrain:'city_temple',intl:false,tags:['temples','heritage','food']},
    Mysore:        {climate:'moderate',terrain:'city',intl:false,tags:['heritage','palace','culture']},
    Coorg:         {climate:'tropical',terrain:'hills_forest',intl:false,tags:['nature','coffee','trekking']},
    'Arunachal Pradesh':{climate:'moderate',terrain:'forest_mountain',intl:false,tags:['tribal','nature']},
    // International City
    Singapore:     {climate:'tropical',terrain:'city_island',intl:true,tags:['city','shopping','food']},
    Japan:         {climate:'moderate',terrain:'city_mountain',intl:true,tags:['culture','city','nature']},
    London:        {climate:'cold_rainy',terrain:'city',intl:true,tags:['culture','city','heritage']},
    France:        {climate:'moderate',terrain:'city_countryside',intl:true,tags:['culture','food','romance']},
    Amsterdam:     {climate:'cold_rainy',terrain:'city',intl:true,tags:['culture','cycling','museums']},
    Istanbul:      {climate:'moderate',terrain:'city',intl:true,tags:['culture','heritage','food']},
    Moscow:        {climate:'extreme_cold',terrain:'city',intl:true,tags:['heritage','culture','city']},
    'New York':    {climate:'moderate',terrain:'city',intl:true,tags:['city','shopping','culture']},
    Beijing:       {climate:'moderate',terrain:'city',intl:true,tags:['culture','heritage','city']},
    Sydney:        {climate:'moderate',terrain:'city_beach',intl:true,tags:['city','beach','nature']},
    Melbourne:     {climate:'moderate',terrain:'city',intl:true,tags:['culture','food','city']},
    Vietnam:       {climate:'tropical',terrain:'city_nature',intl:true,tags:['culture','food','nature']},
    'Sri Lanka':   {climate:'tropical',terrain:'beach_hills',intl:true,tags:['culture','beach','nature']},
  };

  /* ── Smart packing generator ───────────────────────────────────────── */
  const getSmartPackingList=(destName)=>{
    const profile=DEST_PROFILES[destName]||{climate:'moderate',terrain:'city',intl:false,tags:[]};
    const {climate,terrain,intl,tags}=profile;
    const isCold=climate==='cold'||climate==='extreme_cold'||climate==='cold_rainy';
    const isHot=climate==='hot_humid'||climate==='hot_dry'||climate==='tropical';
    const isRainy=climate==='rainy'||climate==='cold_rainy'||climate==='tropical';
    const isHighAlt=climate==='extreme_cold'||terrain==='high_altitude'||terrain==='himalaya';
    const isBeach=tags.includes('beach')||tags.includes('diving')||terrain.includes('beach')||terrain.includes('island');
    const isTrekking=tags.includes('trekking')||tags.includes('adventure');
    const isSpiritual=tags.includes('spiritual')||tags.includes('pilgrimage')||tags.includes('temple');
    const isLuxury=tags.includes('luxury');
    const isNightlife=tags.includes('nightlife');
    const isDesert=tags.includes('desert')||terrain.includes('desert');
    const isCulture=tags.includes('culture')||tags.includes('heritage')||tags.includes('museums');
    const isHouseboat=tags.includes('houseboat');
    const isDiving=tags.includes('diving');

    const list={};

    // ─── CLOTHING ──────────────────────────────────────────────────────
    const clothing=[];
    if(isCold){
      if(isHighAlt){
        clothing.push('Thermal inner wear (top & bottom) × 3','Heavy winter jacket (−10°C rated)','Fleece mid-layer','Waterproof windcheater','Heavy woolen sweater × 2','Thick woolen socks × 4','Balaclava / face mask','Warm gloves (waterproof)','Snow boots','Woolen cap / beanie × 2','Thermal tights / long johns','Neck gaiter / scarf');
      } else {
        clothing.push('Thermal inner wear × 2','Winter jacket / down jacket','Woolen sweater × 2','Fleece hoodie','Jeans / warm trousers × 2','Woolen socks × 3','Light gloves','Woolen cap / beanie','Scarf','Casual T-shirts × 2 (for indoors)');
      }
    } else if(isHot && isBeach){
      clothing.push('Light cotton T-shirts × 5','Shorts × 3','Swimwear / swim trunks × 2','Beach coverup / sarong','Casual summer dress / linen shirt','Comfortable capris / trousers × 2','Flip flops','UV protection shirt (for water sports)');
    } else if(isHot && isDesert){
      clothing.push('Loose cotton full-sleeve shirts × 4 (sun protection)','Light cotton trousers × 2','Comfortable shorts × 2','Breathable innerwear × 4','Traditional attire (ethnic wear) for culture sites','Light shawl / dupatta (temples & evenings)','Cap or wide-brim hat (mandatory)','Cotton socks × 3');
    } else if(isRainy){
      clothing.push('Quick-dry T-shirts × 4','Waterproof rain jacket','Light warm layer','Comfortable trousers × 2','Rain-friendly shorts','Extra undergarments × 4');
    } else if(isCulture||isSpiritual){
      clothing.push('Modest full-sleeve shirts × 3','Conservative trousers × 2','Ethnic Indian wear (kurta / salwar)','Casual T-shirts × 2','Comfortable walking shoes outfit','Dupatta / shawl (for temples & mosques)');
    } else {
      clothing.push('T-shirts × 4','Casual shirts × 2','Comfortable trousers / jeans × 2','Shorts × 1','Smart casuals (dinner / evening)');
    }
    if(intl && isLuxury) clothing.push('Formal outfit × 1 (fine dining)','Smart blazer / jacket');
    if(isNightlife) clothing.push('Party outfit × 1','Stylish footwear');
    list['Clothing 👕']={icon:'👕',items:clothing};

    // ─── FOOTWEAR ──────────────────────────────────────────────────────
    const footwear=[];
    if(isHighAlt||isHouseboat){
      footwear.push('High-ankle trekking boots (waterproof)','Woolen socks × 4 (merino preferred)','Camp slippers / sandals','Microspikes / crampons (if winter trek)');
    } else if(isTrekking){
      footwear.push('Trekking shoes / hiking boots','Comfortable walking shoes','Sandals / flip flops (rest days)','Moisture-wicking trekking socks × 3');
    } else if(isBeach){
      footwear.push('Flip flops / beach sandals','Comfortable walking shoes / sneakers','Water shoes (for snorkeling / reef walking)','Waterproof sandals');
    } else if(isDesert){
      footwear.push('Closed-toe walking shoes (sand & rocks)','Comfortable sandals','Socks × 3 (keep sand out)');
    } else {
      footwear.push('Comfortable walking shoes / sneakers','Casual sandals','Formal shoes (if needed)','Socks × 3');
    }
    list['Footwear 👟']={icon:'👟',items:footwear};

    // ─── ESSENTIALS ────────────────────────────────────────────────────
    const essentials=[];
    essentials.push('Aadhaar Card / Passport','Trip booking confirmations printout','Emergency contact list','Health insurance card');
    if(intl) essentials.push('Valid Passport (6+ months validity)','Visa (if required)','Foreign exchange / forex card','International SIM or roaming plan','Power adapter (universal)');
    if(isHighAlt) essentials.push('Altitude sickness medicine (Diamox — consult doctor)','Oximeter (pulse & SpO2 monitor)','Portable oxygen can');
    if(isBeach||isDiving) essentials.push('Sunscreen SPF 50+ (water-resistant)','Waterproof sunscreen for water sports','Lip balm with SPF');
    else if(isHot||isDesert) essentials.push('Sunscreen SPF 50+','Lip balm');
    essentials.push('Personal medicines & prescriptions','Paracetamol, Antacid, ORS packets','Hand sanitizer × 2','Mosquito repellent'+(isHot||isTrekking?' (mandatory)':''),'Toothbrush & toothpaste','Face wash suitable for climate','Moisturizer'+(isCold?' (heavy, for dry skin)':''),'Shampoo & conditioner','Razor & shaving kit','Wet wipes');
    if(isRainy||isTrekking) essentials.push('Quick-dry towel');
    if(isLuxury) essentials.push('Cologne / perfume');
    list['Essentials 🧴']={icon:'🧴',items:essentials};

    // ─── ELECTRONICS ───────────────────────────────────────────────────
    const electronics=[];
    electronics.push('Smartphone + charger','Power bank (20,000 mAh recommended)','Earphones / AirPods');
    if(intl) electronics.push('Universal travel adapter','Voltage converter (if needed)');
    if(isTrekking||isBeach||isHighAlt) electronics.push('Action camera (GoPro) + mounts','Waterproof phone pouch');
    else electronics.push('Camera + spare batteries');
    electronics.push('Memory card × 2 (spare)','USB charging cable (Type-C & Lightning)');
    if(isHighAlt||isTrekking) electronics.push('Offline maps downloaded (Google Maps / Maps.me)','Satellite communicator / GPS device (for remote areas)');
    if(isCold) electronics.push('Hand warmer (electric rechargeable)');
    list['Electronics 📱']={icon:'📱',items:electronics};

    // ─── DOCUMENTS ─────────────────────────────────────────────────────
    const docs=[];
    if(intl){
      docs.push('Passport (original + 2 photocopies)','Visa (printout + digital copy)','Travel insurance policy (international)','Return flight tickets (printout)','Hotel booking confirmations','Foreign exchange receipt','Emergency embassy contact','Yellow fever / vaccination certificate (if required)');
    } else {
      docs.push('Aadhaar Card (original + photocopy)','Voter ID / PAN (backup ID)','Train / flight e-tickets','Hotel booking confirmations','Travel insurance (domestic)','Vehicle RC & driving licence (if driving)');
    }
    if(isHighAlt) docs.push('Inner Line Permit / restricted area permit (Ladakh, Arunachal Pradesh etc.)');
    if(isSpiritual) docs.push('Temple / mosque dress code note','Donation envelopes');
    list['Documents 📄']={icon:'📄',items:docs};

    // ─── DESTINATION-SPECIFIC EXTRAS ───────────────────────────────────
    const extras=[];
    if(isBeach||isDiving){
      extras.push('Snorkeling mask & fins (or rent)','Rash guard / UV swimsuit','After-sun lotion / aloe vera gel','Waterproof bag / dry bag','Beach towel × 2','Waterproof watch');
    }
    if(isTrekking||isHighAlt){
      extras.push('Trekking poles / walking stick','Headlamp + extra batteries','First aid kit (blister pads, bandages, antiseptic)','Energy bars / trail mix','Water purification tablets','Reusable water bottle (1L insulated)','Trash bag (leave no trace)','Sunglasses (UV400 or polarized)');
    }
    if(isDesert){
      extras.push('Camel leather pouch / small backpack','Desert scarf (protects from sandstorm)','Electrolyte sachets / ORS (dehydration prevention)','Reusable water bottle (2L minimum)','Sunglasses (wraparound UV protection)','Camel / horse riding gloves');
    }
    if(isSpiritual){
      extras.push('Dupatta / shawl (cover head at shrines)','Small cash for offerings / donations','Reusable cloth bag (no plastic at many temples)','Comfortable slip-on footwear (removed at temples)');
    }
    if(isRainy){
      extras.push('Compact umbrella (wind-resistant)','Waterproof rain jacket','Waterproof backpack cover','Waterproof shoe covers','Ziplock bags for electronics','Quick-dry towel');
    }
    if(intl && isCulture){
      extras.push('Phrasebook / translation app offline','Currency converter app','Local city map (pocket-sized)','Museum / attraction entry pre-booked (save queue time)');
    }
    if(isHouseboat){
      extras.push('Mosquito net (some houseboats basic)','Insect repellent (strong)','Seasickness tablets (if prone)','Lightweight binoculars (bird watching)');
    }
    if(isLuxury||intl){
      extras.push('Sunglasses (UV protection)','Good quality luggage lock','Luggage tag with contact info','Portable luggage scale (airline weight check)');
    }
    if(extras.length>0) list[`${destName} Specials ✨`]={icon:'✨',items:extras};

    // ─── FOOD & SNACKS ─────────────────────────────────────────────────
    const food=[];
    if(isHighAlt||isTrekking){
      food.push('Energy bars / granola bars × 10','Dry fruits & mixed nuts (almonds, cashews, raisins)','Instant noodles × 5 (for remote areas)','Electrolyte powder sachets','Instant oats packets','Dark chocolate (energy boost)','Tea / coffee sachets','Glucose biscuits');
    } else if(intl){
      food.push('Indian snacks (chakli, mathri, namkeen) for homesickness','Instant noodles / cup noodles × 3','Protein bars × 5','Pickle sachets (single use)','Dry fruits','Tea bags (if you prefer Indian chai)');
    } else if(isDesert||isHot){
      food.push('Dry fruits & nuts','Glucose biscuits','ORS / electrolyte sachets × 5','Buttermilk powder / lassi mix','Light snacks');
    } else {
      food.push('Dry fruits & mixed nuts','Light snacks / biscuits','Water bottle','Mint gum');
    }
    list['Food & Snacks 🍿']={icon:'🍿',items:food};

    return list;
  };

  const [packingList,setPackingList]=useState(()=>PACKING);
  const [generated,setGenerated]=useState(false);
  const [genLabel,setGenLabel]=useState('');

  const toggle=(cat,item)=>setChecked(c=>({...c,[`${cat}:${item}`]:!c[`${cat}:${item}`]}));
  const currentList=generated?packingList:PACKING;
  const total=Object.values(currentList).reduce((s,c)=>s+c.items.length,0);
  const done=Object.values(checked).filter(Boolean).length;

  const autoGen=()=>{
    const smart=getSmartPackingList(dest);
    setPackingList(smart);
    setGenerated(true);
    setGenLabel(dest);
    setChecked({});
    const d=DESTS.find(x=>x.name===dest);
    toast(`Smart list ready for ${dest} ${d?.emoji||''}!`,'s');
  };

  return(<div className="page"><section className="sec">
    <div className="stag">🎒 Packing Assistant</div>
    <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-end',flexWrap:'wrap',gap:14}}>
      <div>
        <div className="stit">Smart <span className="gt">Packing List</span></div>
        <div className="ssub">
          {generated
            ? `Custom list for ${genLabel} — based on climate, terrain & activities`
            : 'Select your destination and click Auto-Generate for a smart, personalised packing list'}
        </div>
      </div>
      <div style={{display:'flex',gap:10,flexWrap:'wrap',alignItems:'flex-end'}}>
        <div style={{display:'flex',flexDirection:'column',gap:4}}>
          <span style={{fontSize:10,opacity:.45,fontWeight:700,letterSpacing:1,textTransform:'uppercase'}}>Destination</span>
          <select className="ifield" value={dest} onChange={e=>setDest(e.target.value)} style={{width:'auto',minWidth:160,padding:'9px 13px'}}>
            {DESTS.map(d=><option key={d.id} value={d.name}>{d.emoji} {d.name}</option>)}
          </select>
        </div>
        <button className="btn-p" onClick={autoGen}>✨ Auto-Generate</button>
      </div>
    </div>

    {/* Progress bar */}
    <div className="card" style={{marginTop:24,padding:'18px 24px',display:'flex',alignItems:'center',gap:20,flexWrap:'wrap'}}>
      <div style={{flex:1}}>
        <div style={{display:'flex',justifyContent:'space-between',marginBottom:6,fontSize:13}}>
          <span style={{fontWeight:600}}>Packing Progress</span>
          <span style={{color:'var(--gold)',fontWeight:700}}>{done}/{total} items</span>
        </div>
        <div className="pbr" style={{height:7}}>
          <div className="pfill" style={{width:`${total>0?(done/total)*100:0}%`,background:'linear-gradient(90deg,var(--gold),var(--sage))'}}/>
        </div>
      </div>
      {generated&&(
        <div style={{display:'flex',alignItems:'center',gap:8,background:'rgba(201,168,76,.1)',border:'1px solid rgba(201,168,76,.25)',borderRadius:10,padding:'8px 14px'}}>
          <span style={{fontSize:18}}>{DESTS.find(d=>d.name===genLabel)?.emoji||'📍'}</span>
          <div><div style={{fontSize:12,fontWeight:700,color:'var(--gold2)'}}>{genLabel}</div><div style={{fontSize:10,opacity:.45}}>Smart list active</div></div>
        </div>
      )}
      <button className="btn-o" style={{fontSize:12,padding:'8px 16px'}} onClick={()=>{setChecked({});setGenerated(false);setPackingList(PACKING);setGenLabel('');toast('Reset!','i');}}>🔄 Reset</button>
    </div>

    {/* Packing categories */}
    <div className="pgrid" style={{marginTop:24}}>
      {Object.entries(currentList).map(([cat,{icon,items}])=>(
        <div key={cat} className="pcat">
          <div style={{display:'flex',alignItems:'center',gap:10,marginBottom:14}}>
            <span style={{fontSize:22}}>{icon}</span>
            <span style={{fontWeight:600,fontSize:14}}>{cat}</span>
            <span style={{marginLeft:'auto',fontSize:11,opacity:.38}}>{items.filter(i=>checked[`${cat}:${i}`]).length}/{items.length}</span>
          </div>
          <div style={{display:'flex',flexDirection:'column',gap:2}}>
            {items.map(item=>(
              <div key={item} className={`pitem${checked[`${cat}:${item}`]?' done':''}`} onClick={()=>toggle(cat,item)}>
                <div className="pchk">{checked[`${cat}:${item}`]&&'✓'}</div><span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>

    {/* Info note */}
    {generated&&(
      <div style={{marginTop:20,padding:'14px 20px',background:'rgba(74,144,217,.07)',border:'1px solid rgba(74,144,217,.2)',borderRadius:12,fontSize:13,opacity:.7,display:'flex',gap:10,alignItems:'flex-start'}}>
        <span style={{fontSize:18,flexShrink:0}}>ℹ️</span>
        <span>This list is tailored for <strong style={{color:'var(--gold2)'}}>{genLabel}</strong> — climate: <em>{DEST_PROFILES[genLabel]?.climate?.replace(/_/g,' ')||'moderate'}</em>, terrain: <em>{DEST_PROFILES[genLabel]?.terrain?.replace(/_/g,' ')||'varies'}</em>. Add or uncheck items as per your personal preference.</span>
      </div>
    )}
  </section></div>);
}

