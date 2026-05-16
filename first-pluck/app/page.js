'use client';

import { useState, useEffect, useRef } from 'react';
import styles from './page.module.css';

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
      <div className={`container ${styles.navContainer}`}>
        <div style={{display:'flex',alignItems:'center'}}>
          <img src="/temitea.png" alt="Temi Tea Logo" style={{height: 44, width: 'auto'}} />
        </div>
        {/* centered links */}
        <div className={styles.navLinks}>
          {['Provenance','Our Story','Tasting Notes','Brew Guide'].map(s=>(
            <a key={s} href={'#'+s.toLowerCase().replace(' ','-')} style={{
              fontSize:12,letterSpacing:'0.22em',color:'var(--ink)',textTransform:'uppercase',fontWeight:500
            }}>{s}</a>
          ))}
        </div>
        {/* pill CTA right */}
        <div className={styles.navCta}>
          <a href={BUY_URL} target="_blank" rel="noreferrer" style={{
            fontSize:12,letterSpacing:'0.24em',textTransform:'uppercase',
            color:'#f6ecd6',background:'var(--wine)',
            padding:'18px 32px',fontWeight:500,
            borderRadius:999,
            border:'1px solid var(--wine)',
            whiteSpace: 'nowrap'
          }}>Order Special</a>
        </div>
      </div>
    </nav>
  );
}

/* -------------------------------------------------- PRODUCT STAGE (seal treatment) */
function ProductStage(){
  const litany = " ✦ TEMI TEA SPECIAL ✦ SIP THE LEAF ✦ HAND-PLUCKED SPRING FLUSH ✦ ORGANIC ORTHODOX BLACK TEA ✦ ";

  return (
    <div className={styles.heroStage}>
      <div style={{
        position:'absolute',
        width:'92%',height:'92%',
        borderRadius:'50%',
        background:'radial-gradient(circle at 32% 28%, rgba(247,189,57,0.34) 0%, rgba(247,189,57,0.14) 38%, rgba(247,189,57,0) 70%)',
        filter:'blur(2px)',
        pointerEvents:'none'
      }}/>

      <div style={{
        position:'absolute',
        width:'104%',height:'104%',
        borderRadius:'50%',
        border:'1px dashed rgba(42,31,18,0.16)',
        pointerEvents:'none'
      }}/>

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
        <div style={{
          position:'absolute',top:'50%',right:-5,transform:'translateY(-50%)',
          width:9,height:9,borderRadius:'50%',
          background:'var(--gold-bright)',
          boxShadow:'0 0 0 3px var(--paper)'
        }}/>
        <div style={{
          position:'absolute',top:'50%',left:-5,transform:'translateY(-50%)',
          width:9,height:9,borderRadius:'50%',
          background:'var(--wine)',
          boxShadow:'0 0 0 3px var(--paper)'
        }}/>
      </div>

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
        <svg width="42" height="42" viewBox="0 0 42 42" fill="none" style={{position:'relative'}}>
          <path d="M21 6 C 12 14, 10 26, 21 36 C 32 26, 30 14, 21 6 Z" fill="#f6ecd6"/>
          <path d="M21 10 L21 32" stroke="#2f5d3a" strokeWidth="1.2"/>
          <path d="M17 18 L21 22 M25 18 L21 22 M16 24 L21 28 M26 24 L21 28" stroke="#2f5d3a" strokeWidth="1"/>
        </svg>
      </div>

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
      <div style={{position:'absolute',top:-200,right:-200,width:900,height:900,
        background:'radial-gradient(circle, rgba(247,189,57,0.20), transparent 60%)',pointerEvents:'none'}}/>

      <div className="container" style={{position:'relative'}}>
        <div className={styles.heroGrid}>
          <div className={styles.heroHeader}>
            <div className={styles.heroBadges}>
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

            <h1 className={`serif ${styles.heroTitle}`} style={{
              fontSize:'clamp(64px, 8.4vw, 124px)',
              lineHeight:0.94,
              margin:'0 0 32px',
              fontWeight:500,
              letterSpacing:'-0.025em',
              color:'var(--ink)'
            }}>
              Temi Tea<br/>
               <em style={{color:'var(--wine)',fontStyle:'italic',fontWeight:500}}>First Pluck</em><br/>
              
            </h1>

            <div className="serif" style={{
              fontSize:34,fontStyle:'italic',color:'var(--ink-2)',
              margin:'0 0 36px',letterSpacing:'-0.01em',fontWeight:400,lineHeight:1.15
            }}>
              — The Taste of a Distant Saga
            </div>
          </div>

          <div className={styles.heroStageWrapper}>
            <ProductStage/>
          </div>

          <div className={styles.heroBody}>
            <p style={{
              fontSize:18,lineHeight:1.6,color:'var(--ink-2)',
              maxWidth:540,fontWeight:300,margin:'0 0 48px'
            }}>
              At 5,500 feet in the mist-draped Himalayas of Sikkim, India's only certified organic
              estate tea is hand-plucked, chemical-free since 2008. Every cup carries the heritage
              of the last Himalayan kingdom — a refined golden liquor with a light floral finish.
            </p>

            <div className={styles.heroCtas}>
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
        </div>
      </div>
    </section>
  );
}


/* -------------------------------------------------- HERITAGE */
function Heritage(){
  return (
    <section id="the-estate" className={`${styles.section} ${styles.heritageSection}`} style={{background:'var(--paper-2)',position:'relative',borderTop:'1px solid var(--line)'}}>
      <div className="container">
        <div className={styles.heritageGrid}>
          <div className={styles.heritageYear} style={{position:'sticky',top:120}}>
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
  const [isExpanded, setIsExpanded] = useState(false);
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
    <section id="first-pluck" className={styles.section} style={{background:'var(--paper)',position:'relative'}}>
      <div className="container">
        <div className={styles.gardenGrid}>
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
              position:'relative',
              overflow:'hidden'
            }}>
              {/* IMAGE PLACEHOLDER REPLACEMENT */}
              <img src="/assets/garden-mist.png" alt="Misty rows at first light - Temi, South Sikkim" className={styles.placeholderImage} style={{ position: 'absolute', inset: 0 }} />
              
              {[[0,0,'tl'],[0,1,'tr'],[1,0,'bl'],[1,1,'br']].map(([y,x,id])=>(
                <span key={id} style={{position:'absolute',width:18,height:18,
                  borderTop: y===0?'1px solid var(--gold)':'none',
                  borderBottom: y===1?'1px solid var(--gold)':'none',
                  borderLeft: x===0?'1px solid var(--gold)':'none',
                  borderRight: x===1?'1px solid var(--gold)':'none',
                  top:y===0?-1:'auto',bottom:y===1?-1:'auto',
                  left:x===0?-1:'auto',right:x===1?-1:'auto', zIndex: 10}}/>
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

            <div className={styles.gardenFacts}>
              {facts.map(([k,v],i)=>(
                <div key={k} className={`${styles.gardenFactItem} ${(!isExpanded && i >= 3) ? styles.mobileHidden : ''}`}>
                  <div className="mono" style={{color:'var(--gold)',marginBottom:6,fontSize:9.5}}>{k}</div>
                  <div className="serif" style={{fontSize:18,color:'var(--ink)',fontStyle:'italic',fontWeight:500,letterSpacing:'-0.01em'}}>{v}</div>
                </div>
              ))}
            </div>

            <button 
              onClick={() => setIsExpanded(!isExpanded)}
              className={`${styles.showMoreBtn} mono`}
            >
              {isExpanded ? 'Show Less' : `Show ${facts.length - 3} More Details`}
              <span className={isExpanded ? styles.rotate180 : ''}>↓</span>
            </button>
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
    <section id="tasting" className={styles.section} style={{background:'var(--paper-2)',position:'relative',borderTop:'1px solid var(--line)'}}>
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

        <div className={styles.tastingGrid}>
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

          <div style={{maxWidth: 440, margin: '0 auto', width: '100%'}}>
            <div className="mono" style={{color:'var(--gold)',marginBottom:24,textAlign:'center'}}>Liquor · Pale amber · Bright</div>
            <div style={{position:'relative',aspectRatio:'1/1',display:'flex',alignItems:'center',justifyContent:'center',width:'100%'}}>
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
                const r = 44; // Reduced from 48 to prevent cutting
                const x = 50 + r*Math.cos(angle*Math.PI/180);
                const y = 50 + r*Math.sin(angle*Math.PI/180);
                return (
                  <div key={lbl} className="mono" style={{
                    position:'absolute',left:`${x}%`,top:`${y}%`,transform:'translate(-50%,-50%)',
                    color:'var(--gold)',background:'var(--paper-2)',padding:'4px 8px',
                    whiteSpace: 'nowrap',
                    fontSize: '9px'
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
  const scrollRef = useRef(null);
  const scroll = (dir) => {
    if (scrollRef.current) {
      const scrollAmount = scrollRef.current.clientWidth * 0.8;
      scrollRef.current.scrollBy({ left: dir === 'next' ? scrollAmount : -scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <section id="brewing" className={styles.section} style={{background:'var(--paper)',position:'relative'}}>
      <div className="container">
        <div className={styles.ritualTop}>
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

        <div style={{position:'relative'}}>
          <div className={styles.ritualGrid} ref={scrollRef}>
            {steps.map(([n,t,d],i)=>(
              <div key={n} className={styles.ritualStep} style={{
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
          
          <button onClick={()=>scroll('prev')} className={`${styles.scrollArrow} ${styles.prevArrow}`} aria-label="Previous step">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M15 18l-6-6 6-6"/></svg>
          </button>
          <button onClick={()=>scroll('next')} className={`${styles.scrollArrow} ${styles.nextArrow}`} aria-label="Next step">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M9 18l6-6-6-6"/></svg>
          </button>
        </div>

        <div className={styles.ritualStats}>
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
      <div style={{display:'flex',gap:48,animation:'scroll 25s linear infinite',whiteSpace:'nowrap'}}>
        {row.map((s,i)=>(
          <span key={i} className="mono" style={{color:'var(--ink)',fontSize:11.5,letterSpacing:'0.22em',flexShrink:0}}>
            {s} <span style={{color:'var(--gold)',marginLeft:48}}>·</span>
          </span>
        ))}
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
          fontSize:'clamp(60px, 8vw, 124px)',lineHeight:0.95,margin:'0 auto 48px',
          color:'var(--ink)',fontWeight:500,letterSpacing:'-0.025em',maxWidth:1100
        }}>
          The season's first leaf, <br/>
          <em style={{color:'var(--gold)',fontWeight:500}}>now in your hands.</em>
        </h2>

        <div style={{marginBottom: 64, display: 'flex', justifyContent: 'center', perspective: '1000px'}}>
          <img src="/assets/first-pluck-pack-v2.png" alt="Temi Tea Packaging" style={{
            height: 'clamp(280px, 25vw, 420px)',
            width: 'auto',
            filter: 'drop-shadow(0 40px 80px rgba(42,31,18,0.22))',
            transform: 'rotate(-4deg) translateY(0px)',
            transition: 'transform 0.4s ease'
          }} />
        </div>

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
           // ['Free shipping','orders over ₹1,200'],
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
        <div className={styles.footerGrid}>
          <div>
            <img src="/temitea.png" alt="Temi Tea Logo" style={{height: 48, width: 'auto', marginBottom: 12}} />
            <div className="mono" style={{color:'rgba(246,239,224,0.65)',marginBottom:20}}>The Taste of a Distant Saga</div>
            <p style={{fontSize:13.5,lineHeight:1.6,color:'rgba(246,239,224,0.7)',maxWidth:340,fontWeight:300, marginBottom: 40}}>
              Temi Tea Estate · P.O. Temi, Namchi · South Sikkim · India · 737126. The only tea estate of
              Sikkim. Government of Sikkim enterprise since 1969.
            </p>

            <div style={{borderTop: '1px solid rgba(246,239,224,0.1)', paddingTop: 40}}>
              <div className="mono" style={{color:'var(--gold-bright)',marginBottom:16, fontSize: 10, letterSpacing: '0.1em', textTransform: 'uppercase'}}>Marketed by</div>
              <div style={{display: 'flex', alignItems: 'center', gap: 16, marginBottom: 16}}>
                <div style={{background: '#fff', padding: '10px 14px', borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                  <img src="/MRC_LOGO.png" alt="MRC Agrotech Logo" style={{height: 42, width: 'auto'}} />
                </div>
                <div className="serif" style={{fontSize:20, color:'var(--paper)', fontWeight:500}}>MRC Agrotech Ltd.</div>
              </div>
              <div className="mono" style={{fontSize: 11, color: 'var(--gold)', marginBottom: 12, letterSpacing: '0.05em'}}>BSE SCRIP: 540809 · MRCAGRO</div>
              <div style={{fontSize:12.5, color:'rgba(246,239,224,0.6)', lineHeight:1.6, fontWeight: 300}}>
                Block No. 404, 4th Floor, Sagar Tech Plaza,<br/>
                Sakinaka, Andheri-Kurla Road, Andheri (E),<br/>
                Mumbai, Maharashtra – 400072<br/>
                <a href="mailto:info@mrcagro.com" style={{color:'var(--gold-bright)', textDecoration:'none', borderBottom: '1px solid rgba(247,189,57,0.3)', marginTop: 12, display: 'inline-block'}}>info@mrcagro.com</a>
              </div>
            </div>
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
      <CTA/>
      <Footer/>
    </>
  );
}

export default App;
