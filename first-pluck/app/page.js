'use client';

import { useState, useEffect } from 'react';

const BUY_URL = "https://temiteaestate.com/collections/bs/products/firstpluck-nat";

const Diamond = ({size=8})=>(
  <span style={{display:'inline-block',width:size,height:size,background:'var(--gold)',transform:'rotate(45deg)'}}/>
);

const Flourish = ({w=180, color='var(--gold)'}) => (
  <svg width={w} height="14" viewBox="0 0 180 14" fill="none" style={{display:'block',margin:'0 auto',color}}>
    <path d="M2 7 H72" stroke="currentColor" strokeWidth="0.8"/>
    <path d="M108 7 H178" stroke="currentColor" strokeWidth="0.8"/>
    <path d="M75 7 q5 -5 10 0 q5 5 10 0" stroke="currentColor" strokeWidth="0.8" fill="none"/>
    <circle cx="90" cy="7" r="1.4" fill="currentColor"/>
  </svg>
);

/* -------------------------------------------------- NAV */
function Nav(){
  const [scrolled, setScrolled] = useState(false);
  useEffect(()=>{
    const on=()=>setScrolled(window.scrollY>20);
    window.addEventListener('scroll',on); return ()=>window.removeEventListener('scroll',on);
  },[]);
  return (
    <nav style={{
      position:'fixed',top:0,left:0,right:0,zIndex:50,
      padding:'22px 0',
      background: scrolled ? 'rgba(246,236,214,0.92)' : 'transparent',
      backdropFilter: scrolled ? 'blur(12px)' : 'none',
      borderBottom: scrolled ? '1px solid var(--line)' : '1px solid transparent',
      transition:'all 0.4s ease'
    }}>
      <div className="container" style={{display:'grid',gridTemplateColumns:'1fr auto 1fr',alignItems:'center',gap:24}}>
        {/* logo */}
        <div style={{display:'flex',alignItems:'baseline',gap:12}}>
          <span className="serif" style={{fontSize:32,color:'var(--gold)',letterSpacing:'-0.01em',fontWeight:500,fontStyle:'italic'}}>TemiTea</span>
          <span className="mono" style={{color:'var(--muted)',fontSize:9}}>EST. 1969</span>
        </div>
        {/* centered links */}
        <div style={{display:'flex',alignItems:'center',gap:44,justifyContent:'center'}}>
          {['Provenance','Our Story','Tasting Notes','Brew Guide'].map(s=>(
            <a key={s} href={'#'+s.toLowerCase().replace(' ','-')} style={{
              fontSize:12,letterSpacing:'0.22em',color:'var(--ink)',textTransform:'uppercase',fontWeight:500
            }}>{s}</a>
          ))}
        </div>
        {/* pill CTA right */}
        <div style={{display:'flex',justifyContent:'flex-end'}}>
          <a href={BUY_URL} target="_blank" rel="noreferrer" style={{
            fontSize:12,letterSpacing:'0.24em',textTransform:'uppercase',
            color:'#f6ecd6',background:'var(--wine)',
            padding:'18px 32px',fontWeight:500,
            borderRadius:999,
            border:'1px solid var(--wine)'
          }}>Order Special</a>
        </div>
      </div>
    </nav>
  );
}

/* -------------------------------------------------- PRODUCT STAGE (seal treatment) */
function ProductStage(){
  // tagline litany — rides the ring (long enough to wrap the perimeter ~2x)
  const litany = " ✦ TEMI TEA SPECIAL ✦ SIP THE LEAF ✦ HAND-PLUCKED SPRING FLUSH ✦ ORGANIC ORTHODOX BLACK TEA ✦ ";

  return (
    <div style={{
      position:'relative',
      width:'min(720px, 95%)',
      height:'min(720px, 82vh)',
      margin:'0 auto',
      display:'grid',
      placeItems:'center'
    }}>
      {/* 1 — INNER GLOW DISC */}
      <div style={{
        position:'absolute',
        width:'92%',height:'92%',
        borderRadius:'50%',
        background:'radial-gradient(circle at 32% 28%, rgba(247,189,57,0.34) 0%, rgba(247,189,57,0.14) 38%, rgba(247,189,57,0) 70%)',
        filter:'blur(2px)',
        pointerEvents:'none'
      }}/>

      {/* 2a — DASHED OUTER HINT RING (very faint, fixed) */}
      <div style={{
        position:'absolute',
        width:'104%',height:'104%',
        borderRadius:'50%',
        border:'1px dashed rgba(42,31,18,0.16)',
        pointerEvents:'none'
      }}/>

      {/* 2 — HAIRLINE RING + dots (rotates) */}
      <div style={{
        position:'absolute',
        width:'100%',height:'100%',
        animation:'spin 60s linear infinite',
        pointerEvents:'none'
      }}>
        <div style={{
          position:'absolute',inset:0,
          borderRadius:'50%',
          border:'1px solid rgba(42,31,18,0.28)'
        }}/>
        {/* 3 o'clock dot — bright gold */}
        <div style={{
          position:'absolute',top:'50%',right:-5,transform:'translateY(-50%)',
          width:9,height:9,borderRadius:'50%',
          background:'var(--gold-bright)',
          boxShadow:'0 0 0 3px var(--paper)'
        }}/>
        {/* 9 o'clock dot — wine */}
        <div style={{
          position:'absolute',top:'50%',left:-5,transform:'translateY(-50%)',
          width:9,height:9,borderRadius:'50%',
          background:'var(--wine)',
          boxShadow:'0 0 0 3px var(--paper)'
        }}/>
      </div>

      {/* 3 — CURVED TEXT RING (rotates) */}
      <svg viewBox="0 0 600 600" style={{
        position:'absolute',width:'100%',height:'100%',
        animation:'spin 60s linear infinite',
        pointerEvents:'none',
        overflow:'visible'
      }}>
        <defs>
          <path id="sealCircle"
            d="M 300,300 m -284,0 a 284,284 0 1,1 568,0 a 284,284 0 1,1 -568,0" />
        </defs>
        <text fill="var(--ink)"
          style={{
            fontFamily:'JetBrains Mono, monospace',
            fontSize:'12px',
            letterSpacing:'0.34em',
            textTransform:'uppercase',
            fontWeight:500
          }}>
          <textPath href="#sealCircle" startOffset="0">{litany.repeat(2)}</textPath>
        </text>
      </svg>

      {/* 4 — PRODUCT IMAGE (top, tilted) */}
      <img src="/assets/first-pluck-pack-v2.png" alt="Temi Tea First Pluck packaging"
        style={{
          position:'relative',
          zIndex:5,
          maxHeight:'88%',
          maxWidth:'66%',
          width:'auto',
          height:'auto',
          transform:'rotate(6deg)',
          filter:'drop-shadow(-14px 22px 32px rgba(42,31,18,0.26)) drop-shadow(0 60px 80px rgba(42,31,18,0.18))'
        }}/>

      {/* 5 — SIKKIM ORGANIC SEAL — overlaps top-left of rim */}
      <div style={{
        position:'absolute',
        top:'4%', left:'6%',
        zIndex:7,
        width:120, height:120,
        borderRadius:'50%',
        background:'#2f5d3a',
        color:'#f6ecd6',
        display:'flex',alignItems:'center',justifyContent:'center',
        boxShadow:'0 12px 30px rgba(42,31,18,0.25), 0 0 0 4px var(--paper)',
        textAlign:'center'
      }}>
        <svg viewBox="0 0 120 120" style={{position:'absolute',inset:0,width:'100%',height:'100%'}}>
          <defs>
            <path id="orgRing" d="M 60 60 m -42 0 a 42 42 0 1 1 84 0 a 42 42 0 1 1 -84 0"/>
          </defs>
          <text fill="#f6ecd6" style={{fontFamily:'JetBrains Mono, monospace',fontSize:'8px',letterSpacing:'0.28em',fontWeight:600}}>
            <textPath href="#orgRing" startOffset="0">{'SIKKIM TEA ✦ ORGANIC ✦ SIKKIM TEA ✦ ORGANIC ✦ '}</textPath>
          </text>
        </svg>
        {/* center leaf glyph */}
        <svg width="42" height="42" viewBox="0 0 42 42" fill="none" style={{position:'relative'}}>
          <path d="M21 6 C 12 14, 10 26, 21 36 C 32 26, 30 14, 21 6 Z" fill="#f6ecd6"/>
          <path d="M21 10 L21 32" stroke="#2f5d3a" strokeWidth="1.2"/>
          <path d="M17 18 L21 22 M25 18 L21 22 M16 24 L21 28 M26 24 L21 28" stroke="#2f5d3a" strokeWidth="1"/>
        </svg>
      </div>

      {/* 6 — Tiny fixed labels along the rim (don't rotate) */}
      <div className="mono" style={{
        position:'absolute', top:'50%', right:-14, transform:'translateY(-50%)',
        color:'var(--ink-2)', background:'var(--paper)',
        padding:'4px 8px', fontSize:10, letterSpacing:'0.2em', zIndex:6
      }}>100G &nbsp;·&nbsp; MRP ₹650</div>

      <div className="mono" style={{
        position:'absolute', bottom:'6%', left:'50%', transform:'translateX(-50%)',
        color:'var(--ink-2)', background:'var(--paper)',
        padding:'4px 10px', fontSize:10, letterSpacing:'0.22em', zIndex:6
      }}>USDA &nbsp;·&nbsp; JAS &nbsp;·&nbsp; FAIR TRADE</div>
    </div>
  );
}

/* -------------------------------------------------- HERO */
function Hero(){
  return (
    <section style={{position:'relative',minHeight:'100vh',paddingTop:130,paddingBottom:60,overflow:'hidden'}}>
      {/* warm ambient light */}
      <div style={{position:'absolute',top:-200,right:-200,width:900,height:900,
        background:'radial-gradient(circle, rgba(247,189,57,0.20), transparent 60%)',pointerEvents:'none'}}/>

      <div className="container" style={{position:'relative'}}>
        <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:48,alignItems:'start'}}>
          {/* LEFT */}
          <div style={{paddingTop:24}}>
            {/* pill badges */}
            <div style={{display:'flex',flexWrap:'wrap',gap:14,marginBottom:48}}>
              <span style={{
                display:'inline-flex',alignItems:'center',gap:10,
                padding:'10px 18px',borderRadius:999,
                border:'1px solid var(--line-strong)',
                fontSize:11,letterSpacing:'0.2em',textTransform:'uppercase',color:'var(--ink)',fontWeight:500
              }}>
                <span style={{width:6,height:6,borderRadius:'50%',background:'var(--gold-bright)'}}/>
                EST. 1969 · SIKKIM, INDIA
              </span>
              <span style={{
                display:'inline-flex',alignItems:'center',
                padding:'10px 18px',borderRadius:999,
                border:'1px solid var(--line-strong)',
                fontSize:11,letterSpacing:'0.2em',textTransform:'uppercase',color:'var(--ink)',fontWeight:500
              }}>
                India's Only Certified Organic Estate Tea
              </span>
            </div>

            {/* Headline */}
            <h1 className="serif" style={{
              fontSize:'clamp(64px, 8.4vw, 124px)',
              lineHeight:0.94,
              margin:'0 0 32px',
              fontWeight:500,
              letterSpacing:'-0.025em',
              color:'var(--ink)'
            }}>
              The Taste of<br/>
              a <em style={{color:'var(--wine)',fontStyle:'italic',fontWeight:500}}>Distant</em><br/>
              Saga.
            </h1>

            <div className="serif" style={{
              fontSize:34,fontStyle:'italic',color:'var(--ink-2)',
              margin:'0 0 36px',letterSpacing:'-0.01em',fontWeight:400,lineHeight:1.15
            }}>
              — Temi Tea First Pluck, Loose Leaf —
            </div>

            <p style={{
              fontSize:18,lineHeight:1.6,color:'var(--ink-2)',
              maxWidth:540,fontWeight:300,margin:'0 0 48px'
            }}>
              At 5,500 feet in the mist-draped Himalayas of Sikkim, India's only certified organic
              estate tea is hand-plucked, chemical-free since 2008. Every cup carries the heritage
              of the last Himalayan kingdom — a refined golden liquor with a light floral finish.
            </p>

            {/* pill CTAs */}
            <div style={{display:'flex',gap:14,alignItems:'center',flexWrap:'wrap'}}>
              <a href={BUY_URL} target="_blank" rel="noreferrer" style={{
                display:'inline-flex',alignItems:'center',gap:14,
                background:'var(--wine)',color:'#f6ecd6',
                padding:'22px 36px',borderRadius:999,
                fontSize:12,letterSpacing:'0.24em',textTransform:'uppercase',fontWeight:500,
                border:'1px solid var(--wine)'
              }}>
                Order First Pluck <span style={{fontSize:14}}>→</span>
              </a>
              <a href="#the-estate" style={{
                display:'inline-flex',alignItems:'center',
                color:'var(--ink)',
                padding:'22px 36px',borderRadius:999,
                fontSize:12,letterSpacing:'0.24em',textTransform:'uppercase',fontWeight:500,
                border:'1px solid var(--line-strong)'
              }}>
                Visit the Estate
              </a>
            </div>
          </div>

          {/* RIGHT */}
          <ProductStage/>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------- HERITAGE */
function Heritage(){
  return (
    <section id="the-estate" style={{padding:'140px 0',background:'var(--paper-2)',position:'relative',borderTop:'1px solid var(--line)'}}>
      <div className="container">
        <div style={{display:'grid',gridTemplateColumns:'auto 1fr',gap:80,alignItems:'start'}}>
          <div style={{position:'sticky',top:120}}>
            <div className="serif" style={{
              fontSize:140,lineHeight:0.95,color:'var(--gold)',fontStyle:'italic',fontWeight:400,letterSpacing:'-0.03em'
            }}>1969</div>
            <div className="mono" style={{color:'var(--muted)',marginTop:12}}>· Founded under the<br/>last Chogyal of Sikkim ·</div>
          </div>

          <div style={{maxWidth:680}}>
            <div className="mono" style={{color:'var(--gold)',marginBottom:18}}>I · Origin</div>
            <h2 className="serif" style={{fontSize:60,lineHeight:1.04,margin:'0 0 28px',color:'var(--ink)',fontWeight:500,letterSpacing:'-0.02em'}}>
              A royal garden, carved from <em style={{color:'var(--gold)'}}>ancient forest</em>, fed by Himalayan mist.
            </h2>
            <p style={{fontSize:18,lineHeight:1.7,color:'var(--ink-2)',margin:'0 0 22px',fontWeight:300}}>
              In 1969, the erstwhile king of Sikkim — Chogyal Palden Thondup Namgyal — commissioned a tea
              garden on the gentle slopes of the Tendong hills. The land was cleared from forest so ancient
              that dynamite was needed to lift its roots. The first plants came from Darjeeling; the first
              hands were Tibetan refugees building a new life in the mountains.
            </p>
            <p style={{fontSize:18,lineHeight:1.7,color:'var(--ink-2)',margin:'0 0 40px',fontWeight:300}}>
              Fifty-seven springs later, Temi remains the only tea estate in Sikkim and the only one
              owned by the Government of Sikkim — 440 acres of single-origin terroir, fully organic
              since 2008, still plucked entirely by hand.
            </p>

            <Flourish/>

            <blockquote style={{margin:'56px 0 0',padding:'0 0 0 28px',borderLeft:'1px solid var(--gold)'}}>
              <p className="serif" style={{fontSize:30,lineHeight:1.35,color:'var(--ink)',fontStyle:'italic',fontWeight:400,margin:0}}>
                "Among the rarest teas in the world — a refined golden liquor, with a light floral finish
                and a hint of the high country."
              </p>
              <div className="mono" style={{color:'var(--gold)',marginTop:18}}>— Temi Tea Estate, est. 1969</div>
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------- GARDEN */
function Garden(){
  const facts = [
    ['Estate', 'Temi Tea Garden, South Sikkim'],
    ['Location', 'Namchi · Tendong Hill range'],
    ['Elevation', '1,400 – 2,000 m above sea'],
    ['Area', '177 hectares · 440 acres'],
    ['Soil', 'Loamy, slope 30–50°'],
    ['Cultivar', 'Camellia sinensis · clonal'],
    ['Method', 'Orthodox · hand-plucked'],
    ['Organic since', '2008 · IMO Switzerland']
  ];
  return (
    <section id="first-pluck" style={{padding:'140px 0',background:'var(--paper)',position:'relative'}}>
      <div className="container">
        <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:80}}>
          <div style={{position:'relative'}}>
            <div style={{
              aspectRatio:'4/5',
              background:`
                repeating-linear-gradient(135deg,
                  rgba(184,134,46,0.10) 0px,
                  rgba(184,134,46,0.10) 2px,
                  transparent 2px,
                  transparent 14px),
                linear-gradient(180deg, var(--paper-3) 0%, var(--paper-2) 100%)`,
              border:'1px solid var(--line)',
              display:'flex',alignItems:'center',justifyContent:'center',
              position:'relative'
            }}>
              <div style={{textAlign:'center'}}>
                <div className="mono" style={{color:'var(--gold)',marginBottom:8}}>[ image · 4×5 ]</div>
                <div className="serif" style={{fontSize:22,color:'var(--ink-2)',fontStyle:'italic'}}>Misty rows at first light<br/>— Temi, South Sikkim</div>
              </div>
              {[[0,0,'tl'],[0,1,'tr'],[1,0,'bl'],[1,1,'br']].map(([y,x,id])=>(
                <span key={id} style={{position:'absolute',width:18,height:18,
                  borderTop: y===0?'1px solid var(--gold)':'none',
                  borderBottom: y===1?'1px solid var(--gold)':'none',
                  borderLeft: x===0?'1px solid var(--gold)':'none',
                  borderRight: x===1?'1px solid var(--gold)':'none',
                  top:y===0?-1:'auto',bottom:y===1?-1:'auto',
                  left:x===0?-1:'auto',right:x===1?-1:'auto'}}/>
              ))}
            </div>
            <div className="mono" style={{marginTop:14,color:'var(--muted)',letterSpacing:'0.18em'}}>
              FIG. I — The garden faces the Kanchenjunga range, blanketed in cherry blossom each November.
            </div>
          </div>

          <div>
            <div className="mono" style={{color:'var(--gold)',marginBottom:18}}>II · The Garden</div>
            <h2 className="serif" style={{fontSize:54,lineHeight:1.05,margin:'0 0 18px',color:'var(--ink)',fontWeight:500,letterSpacing:'-0.02em'}}>
              One hill. <em style={{color:'var(--gold)'}}>One garden.</em><br/>One season's first leaf.
            </h2>
            <p style={{fontSize:17,lineHeight:1.65,color:'var(--ink-2)',margin:'0 0 40px',fontWeight:300,maxWidth:520}}>
              The first flush is the spring awakening — only the two youngest leaves and the unopened bud
              of each shoot, picked across a four-week window in late March and early April. Cool nights,
              long shadows, and slow-growing tips give First Pluck its signature light gold liquor and floral
              top notes.
            </p>

            <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:0,border:'1px solid var(--line)',background:'var(--paper)'}}>
              {facts.map(([k,v],i)=>(
                <div key={k} style={{
                  padding:'22px 24px',
                  borderRight: i%2===0 ? '1px solid var(--line)' : 'none',
                  borderTop: i>=2 ? '1px solid var(--line)' : 'none'
                }}>
                  <div className="mono" style={{color:'var(--gold)',marginBottom:6,fontSize:9.5}}>{k}</div>
                  <div className="serif" style={{fontSize:18,color:'var(--ink)',fontStyle:'italic',fontWeight:500,letterSpacing:'-0.01em'}}>{v}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------- TASTING */
function Tasting(){
  const notes = [
    {n:'Floral',  v:92,  d:'Magnolia, wild orchid'},
    {n:'Muscatel',v:78,  d:'Soft grape, stone fruit'},
    {n:'Honey',   v:64,  d:'Wild Himalayan honey'},
    {n:'Brisk',   v:71,  d:'Bright, clean astringency'},
    {n:'Woody',   v:38,  d:'Cedar, distant hearth'},
    {n:'Sweet finish',v:84,d:'Lingering, mineral'}
  ];
  return (
    <section id="tasting" style={{padding:'140px 0',background:'var(--paper-2)',position:'relative',borderTop:'1px solid var(--line)'}}>
      <div className="container">
        <div style={{maxWidth:720,marginBottom:80}}>
          <div className="mono" style={{color:'var(--gold)',marginBottom:18}}>III · The Cup</div>
          <h2 className="serif" style={{fontSize:60,lineHeight:1.04,margin:'0 0 22px',color:'var(--ink)',fontWeight:500,letterSpacing:'-0.02em'}}>
            Light as held breath. <em style={{color:'var(--gold)'}}>Gold as evening sun.</em>
          </h2>
          <p style={{fontSize:18,lineHeight:1.65,color:'var(--ink-2)',fontWeight:300,margin:0}}>
            First Pluck steeps to a pale amber. The aroma opens floral and slightly sweet; the cup is brisk
            but never sharp, with a clean, mineral finish that lingers long after the second sip.
          </p>
        </div>

        <div style={{display:'grid',gridTemplateColumns:'1.1fr 1fr',gap:80,alignItems:'start'}}>
          <div>
            <div className="mono" style={{color:'var(--gold)',marginBottom:24}}>Flavour Profile · panel of six</div>
            <div style={{display:'flex',flexDirection:'column',gap:22}}>
              {notes.map(({n,v,d})=>(
                <div key={n}>
                  <div style={{display:'flex',justifyContent:'space-between',alignItems:'baseline',marginBottom:8}}>
                    <span className="serif" style={{fontSize:22,color:'var(--ink)',fontStyle:'italic',fontWeight:500}}>{n}</span>
                    <span className="mono" style={{color:'var(--muted)'}}>{d}</span>
                  </div>
                  <div style={{height:1,background:'var(--line)',position:'relative'}}>
                    <div style={{position:'absolute',top:-1,left:0,height:3,width:`${v}%`,background:'var(--gold)'}}/>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="mono" style={{color:'var(--gold)',marginBottom:24}}>Liquor · Pale amber · Bright</div>
            <div style={{position:'relative',aspectRatio:'1/1',display:'flex',alignItems:'center',justifyContent:'center'}}>
              {[0.95,0.78,0.6,0.42].map((s,i)=>(
                <div key={i} style={{
                  position:'absolute',
                  width:`${s*100}%`,height:`${s*100}%`,
                  borderRadius:'50%',
                  border:'1px solid var(--line)',
                  opacity: 0.4 + i*0.15
                }}/>
              ))}
              <div style={{
                width:'42%',height:'42%',borderRadius:'50%',
                background:'radial-gradient(circle at 35% 35%, #f6dc8f 0%, #e8b549 40%, #b88a25 90%)',
                boxShadow:'0 30px 80px rgba(184,134,46,0.32), inset -10px -20px 30px rgba(42,31,18,0.35)',
                position:'relative'
              }}>
                <div style={{position:'absolute',top:'15%',left:'22%',width:'30%',height:'15%',
                  borderRadius:'50%',background:'rgba(255,255,255,0.55)',filter:'blur(6px)'}}/>
              </div>
              {[
                ['12','Aroma'],['3','Body'],['6','Finish'],['9','Brightness']
              ].map(([pos,lbl],i)=>{
                const angle = i*90 - 90;
                const r = 48;
                const x = 50 + r*Math.cos(angle*Math.PI/180);
                const y = 50 + r*Math.sin(angle*Math.PI/180);
                return (
                  <div key={lbl} className="mono" style={{
                    position:'absolute',left:`${x}%`,top:`${y}%`,transform:'translate(-50%,-50%)',
                    color:'var(--gold)',background:'var(--paper-2)',padding:'4px 8px'
                  }}>{lbl}</div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------- RITUAL */
function Ritual(){
  const steps = [
    ['01','Warm the pot','Rinse a porcelain teapot with hot water. The first cup deserves a clean vessel.'],
    ['02','Measure 2.5 g','One slightly heaped teaspoon per 180 ml of water — no more. The leaves want room.'],
    ['03','85°C, not boiling','Let the kettle settle for sixty seconds after the boil. Boiling water bruises the bud.'],
    ['04','Three minutes','Steep covered. Pour clean. A second infusion will give you four further minutes of life.']
  ];
  return (
    <section id="brewing" style={{padding:'140px 0',background:'var(--paper)',position:'relative'}}>
      <div className="container">
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'end',marginBottom:80}}>
          <div style={{maxWidth:620}}>
            <div className="mono" style={{color:'var(--gold)',marginBottom:18}}>IV · The Ritual</div>
            <h2 className="serif" style={{fontSize:60,lineHeight:1.04,margin:0,color:'var(--ink)',fontWeight:500,letterSpacing:'-0.02em'}}>
              Four small acts of <em style={{color:'var(--gold)'}}>attention</em>.
            </h2>
          </div>
          <div className="mono" style={{color:'var(--muted)',maxWidth:220,textAlign:'right',lineHeight:1.6}}>
            · 100 g tin yields<br/>roughly 40 cups<br/>of the proper depth ·
          </div>
        </div>

        <div style={{display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:0,borderTop:'1px solid var(--line-strong)',borderBottom:'1px solid var(--line-strong)'}}>
          {steps.map(([n,t,d],i)=>(
            <div key={n} style={{
              padding:'40px 28px 44px',
              borderRight: i<3 ? '1px solid var(--line)' : 'none',
              minHeight:280
            }}>
              <div className="serif" style={{fontSize:18,color:'var(--gold)',fontStyle:'italic',marginBottom:36,fontWeight:500}}>· {n}</div>
              <div className="serif" style={{fontSize:30,lineHeight:1.15,color:'var(--ink)',fontWeight:500,letterSpacing:'-0.015em',marginBottom:16}}>{t}</div>
              <div style={{fontSize:14,lineHeight:1.65,color:'var(--ink-2)',fontWeight:300}}>{d}</div>
            </div>
          ))}
        </div>

        <div style={{marginTop:40,display:'flex',justifyContent:'center',gap:48}}>
          {[
            ['2.5g','per 180ml'],
            ['85°C','off the boil'],
            ['3:00','first steep'],
            ['×2','infusions']
          ].map(([a,b])=>(
            <div key={a} style={{textAlign:'center'}}>
              <div className="serif" style={{fontSize:42,color:'var(--gold)',fontWeight:500,fontStyle:'italic',lineHeight:1}}>{a}</div>
              <div className="mono" style={{color:'var(--muted)',marginTop:8}}>{b}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------- AWARDS */
function Awards(){
  const items = [
    'All India Quality Award · 1994',
    'All India Quality Award · 1995',
    'IMO Switzerland · Organic',
    'ISO 22000 Certified',
    'JAS · Japan',
    'OneCert · USDA NOP',
    'LACON GmbH',
    "Government of Sikkim",
    'Kolkata Auction · ₹10,250/kg',
    "Exported to Germany · Japan · France · Italy · Korea",
  ];
  const row = [...items, ...items];
  return (
    <section style={{padding:'40px 0',background:'var(--paper-3)',borderTop:'1px solid var(--line)',borderBottom:'1px solid var(--line)',overflow:'hidden'}}>
      <div style={{display:'flex',gap:48,animation:'scroll 60s linear infinite',whiteSpace:'nowrap'}}>
        {row.map((s,i)=>(
          <span key={i} className="mono" style={{color:'var(--ink)',fontSize:11.5,letterSpacing:'0.22em',flexShrink:0}}>
            {s} <span style={{color:'var(--gold)',marginLeft:48}}>·</span>
          </span>
        ))}
      </div>
    </section>
  );
}

/* -------------------------------------------------- JOURNAL */
function Journal(){
  const posts = [
    ['Notes from the Estate','On waiting for the bud to break','A diary kept across four spring mornings at 1,800 m, as the first leaf of 2026 begins to unfurl.','03.27.26'],
    ['Field Study','The Tendong terroir, mapped','Why mist, slope, and the long shadow of Kanchenjunga shape a cup unlike anything south of it.','03.14.26'],
    ['Ritual','Brewing First Pluck — a tasting','A side-by-side of three steeps, with timings and water temperatures we returned to.','03.02.26']
  ];
  return (
    <section id="journal" style={{padding:'140px 0',background:'var(--paper)'}}>
      <div className="container">
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'end',marginBottom:60}}>
          <div>
            <div className="mono" style={{color:'var(--gold)',marginBottom:18}}>V · Journal</div>
            <h2 className="serif" style={{fontSize:54,lineHeight:1.04,margin:0,color:'var(--ink)',fontWeight:500,letterSpacing:'-0.02em'}}>
              Dispatches from the <em style={{color:'var(--gold)'}}>garden</em>.
            </h2>
          </div>
          <a href="#" style={{color:'var(--ink)',fontSize:12.5,letterSpacing:'0.18em',textTransform:'uppercase',
            borderBottom:'1px solid var(--gold)',paddingBottom:4}}>Read the Journal →</a>
        </div>
        <div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:32}}>
          {posts.map(([k,t,d,date])=>(
            <a key={t} href="#" style={{display:'block',padding:'32px 28px',
              border:'1px solid var(--line)',background:'var(--paper-2)',
              transition:'all 0.3s', cursor:'pointer'
            }} onMouseEnter={e=>{e.currentTarget.style.borderColor='var(--gold)';e.currentTarget.style.background='var(--paper-3)'}} onMouseLeave={e=>{e.currentTarget.style.borderColor='var(--line)';e.currentTarget.style.background='var(--paper-2)'}}>
              <div className="mono" style={{color:'var(--gold)',marginBottom:32}}>{k} · {date}</div>
              <div className="serif" style={{fontSize:26,lineHeight:1.2,color:'var(--ink)',fontWeight:500,margin:'0 0 14px',letterSpacing:'-0.01em'}}>{t}</div>
              <div style={{fontSize:14,lineHeight:1.6,color:'var(--ink-2)',fontWeight:300,marginBottom:24}}>{d}</div>
              <div className="mono" style={{color:'var(--gold)'}}>Read · →</div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------- CTA */
function CTA(){
  return (
    <section style={{position:'relative',padding:'160px 0 140px',
      background:'linear-gradient(180deg, var(--paper-2) 0%, var(--paper-3) 100%)',
      borderTop:'1px solid var(--line)',overflow:'hidden'}}>
      <div className="ornament-bg"/>
      <div style={{position:'absolute',top:'50%',left:'50%',transform:'translate(-50%,-50%)',
        width:1200,height:1200,
        background:'radial-gradient(circle, rgba(247,189,57,0.22), transparent 55%)',
        pointerEvents:'none'}}/>

      <div className="container" style={{position:'relative',textAlign:'center'}}>
        <Flourish w={220}/>
        <div className="mono" style={{color:'var(--gold)',margin:'40px 0 28px'}}>· Spring 2026 · Limited to 480 tins ·</div>

        <h2 className="serif" style={{
          fontSize:'clamp(60px, 8vw, 124px)',lineHeight:0.95,margin:'0 auto 32px',
          color:'var(--ink)',fontWeight:500,letterSpacing:'-0.025em',maxWidth:1100
        }}>
          The season's first leaf, <br/>
          <em style={{color:'var(--gold)',fontWeight:500}}>now in your hands.</em>
        </h2>

        <p style={{fontSize:19,lineHeight:1.55,color:'var(--ink-2)',maxWidth:560,margin:'0 auto 48px',fontWeight:300}}>
          Each 100 g tin is sealed at the Temi factory and shipped within a week of pluck.
          When this lot is gone, the next one is twelve months away.
        </p>

        <div style={{display:'flex',gap:18,justifyContent:'center',alignItems:'center',flexWrap:'wrap'}}>
          <a href={BUY_URL} target="_blank" rel="noreferrer" style={{
            background:'var(--ink)',color:'var(--paper)',
            padding:'22px 44px',fontSize:13,letterSpacing:'0.22em',textTransform:'uppercase',
            fontWeight:500,border:'1px solid var(--ink)',
            display:'inline-flex',alignItems:'center',gap:18
          }}>
            Order First Pluck <span style={{display:'inline-block',width:7,height:7,background:'var(--gold-bright)',transform:'rotate(45deg)'}}/> 100g · ₹650
          </a>
          <a href="https://temiteaestate.com" target="_blank" rel="noreferrer" style={{
            color:'var(--ink)',fontSize:13,letterSpacing:'0.22em',textTransform:'uppercase',
            padding:'22px 32px',border:'1px solid var(--line-strong)',fontWeight:400
          }}>Explore the Estate</a>
        </div>

        <div style={{marginTop:80,display:'flex',justifyContent:'center',gap:56,flexWrap:'wrap'}}>
          {[
            ['Ships within','5–7 days'],
            ['Free shipping','orders over ₹1,200'],
            ['Direct from','Temi Estate, Sikkim']
          ].map(([k,v])=>(
            <div key={k} style={{textAlign:'center'}}>
              <div className="mono" style={{color:'var(--gold)',marginBottom:8}}>{k}</div>
              <div className="serif" style={{fontSize:20,color:'var(--ink)',fontStyle:'italic',fontWeight:500}}>{v}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------- FOOTER */
function Footer(){
  return (
    <footer style={{padding:'72px 0 48px',background:'var(--ink)',color:'var(--paper)',borderTop:'1px solid var(--line)'}}>
      <div className="container">
        <div style={{display:'grid',gridTemplateColumns:'2fr 1fr 1fr 1fr',gap:48,marginBottom:56}}>
          <div>
            <div className="serif" style={{fontSize:34,color:'var(--gold-bright)',fontStyle:'italic',fontWeight:500,letterSpacing:'-0.01em',marginBottom:8}}>TemiTea</div>
            <div className="mono" style={{color:'rgba(246,239,224,0.65)',marginBottom:20}}>The Taste of a Distant Saga</div>
            <p style={{fontSize:13.5,lineHeight:1.6,color:'rgba(246,239,224,0.7)',maxWidth:340,fontWeight:300}}>
              Temi Tea Estate · P.O. Temi, Namchi · South Sikkim · India · 737126. The only tea estate of
              Sikkim. Government of Sikkim enterprise since 1969.
            </p>
          </div>
          {[
            ['Shop',['First Pluck','Second Flush','Autumn Flush','Green & White','Gift Tins']],
            ['Estate',['Our Story','The Garden','Sustainability','Visit Temi','Press']],
            ['Help',['Brewing Guide','Shipping','Returns','Wholesale','Contact']]
          ].map(([h,items])=>(
            <div key={h}>
              <div className="mono" style={{color:'var(--gold-bright)',marginBottom:18}}>{h}</div>
              <ul style={{listStyle:'none',padding:0,margin:0,display:'flex',flexDirection:'column',gap:10}}>
                {items.map(i=>(
                  <li key={i} style={{fontSize:13.5,color:'rgba(246,239,224,0.8)',fontWeight:300}}>
                    <a href="#">{i}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div style={{borderTop:'1px solid rgba(246,239,224,0.15)',paddingTop:32,display:'flex',justifyContent:'space-between',alignItems:'center',flexWrap:'wrap',gap:16}}>
          <div className="mono" style={{color:'rgba(246,239,224,0.5)'}}>© 2026 Temi Tea Estate · Government of Sikkim · All rights reserved</div>
          <div className="mono" style={{color:'rgba(246,239,224,0.5)'}}>Privacy · Terms · Certifications</div>
        </div>
      </div>
    </footer>
  );
}

function App(){
  return (
    <>
      <Nav/>
      <Hero/>
      <Heritage/>
      <Garden/>
      <Tasting/>
      <Ritual/>
      <Awards/>
      <Journal/>
      <CTA/>
      <Footer/>
    </>
  );
}

export default App;
