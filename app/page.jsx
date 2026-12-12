'use client';
import {useEffect,useRef,useState} from 'react';
import Image from 'next/image';
import {categories} from './menu';

const ig=process.env.NEXT_PUBLIC_INSTAGRAM_URL||'https://www.instagram.com/14beans_/';
const maps='https://www.google.com/maps/search/?api=1&query=14Beans%20College%20Veng%20Aizawl';
const phone='tel:+919612610800';
const links=[['Our menu','#menu'],['The rooftop','#rooftop'],['Our space','#space'],['Visit us','#visit']];
const scenes=[
 {name:'Daylight',time:'01 / Daylight',file:'garden',alt:'Sunny garden seating at 14beans',title:'A little sunshine.',copy:'Take your coffee outside, sit amongst the greenery and look out over the hills.'},
 {name:'Golden hour',time:'02 / Golden hour',file:'sunset',alt:'Warm sunset sky over Aizawl and rooftop string lights',title:'Stay for the sunset.',copy:'The light softens, the city slows, and the sky puts on a different show.'},
 {name:'After dark',time:'03 / After dark',file:'night',alt:'Coffee and desserts overlooking the illuminated Aizawl hillside',title:'A city full of stars.',copy:'The hills light up, the café glows, and there is always time for another cup.'}
];
const menuImages={'Hot coffee':'latte','Iced coffee':'brunch','Matcha & tea':'brunch','Refreshers':'brunch','Sandwiches & toast':'brunch','Kitchen & sweets':'waffle','Add-ons':'brunch'};
function Photo({name,alt,priority=false,sizes='(max-width: 760px) 100vw, 50vw'}){return <Image src={'/images/'+name+'.jpg'} alt={alt} fill sizes={sizes} priority={priority}/>}
function Logo(){return <img className="brand-logo" src="/brand.svg" alt="14beans" width="84" height="84"/>}
function Arrow({down=false}){return <span aria-hidden="true">{down?'↓':'↗'}</span>}
function Bean(){return <svg aria-hidden="true" viewBox="0 0 70 68" fill="none"><ellipse cx="35" cy="34" rx="22" ry="30" transform="rotate(35 35 34)" stroke="currentColor" strokeWidth="1.7"/><path d="M47 9C25 18 45 38 23 59" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"/></svg>}
function dateInIndia(){const p=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Kolkata',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date());const v=t=>p.find(x=>x.type===t)?.value;return [v('year'),v('month'),v('day')].join('-')}
export default function Home(){
 const [nav,setNav]=useState(false),[category,setCategory]=useState(categories[0].name),[query,setQuery]=useState(''),[scene,setScene]=useState(0),[date,setDate]=useState('');
 const journey=useRef(null),hero=useRef(null),progress=useRef(null),sceneRef=useRef(0);
 const [motion,setMotion]=useState(false);
 useEffect(()=>{
  setDate(dateInIndia());
  const mq=window.matchMedia('(prefers-reduced-motion: reduce)');
  let frame=0,observer;
  const clamp=(v)=>Math.min(1,Math.max(0,v));
  const update=()=>{
   frame=0;
   const y=window.scrollY,h=window.innerHeight;
   if(progress.current)progress.current.style.transform='scaleX('+clamp(y/Math.max(1,document.documentElement.scrollHeight-h))+')';
   if(mq.matches)return;
   if(hero.current){const rect=hero.current.getBoundingClientRect();hero.current.style.setProperty('--hero-travel',clamp(-rect.top/Math.max(1,rect.height)));}
   if(journey.current){const r=journey.current.getBoundingClientRect();const sticky=journey.current.firstElementChild;const distance=Math.max(1,r.height-sticky.offsetHeight);const top=parseFloat(getComputedStyle(sticky).top)||0;const v=clamp((top-r.top)/distance);journey.current.style.setProperty('--journey-progress',v);
   if(r.top<=top+2&&r.bottom>=top+sticky.offsetHeight-2){const i=Math.min(2,Math.floor(v*3));if(i!==sceneRef.current){sceneRef.current=i;setScene(i)}}}
  };
  const schedule=()=>{if(!frame)frame=requestAnimationFrame(update)};
  const configure=()=>{
   setMotion(!mq.matches);
   if(observer)observer.disconnect();
   const nodes=document.querySelectorAll('[data-motion]');
   if(mq.matches||!('IntersectionObserver' in window)){nodes.forEach(n=>n.classList.add('is-visible'));return}
   observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('is-visible');observer.unobserve(e.target)}}),{threshold:.12});
   nodes.forEach(n=>observer.observe(n));schedule();
  };
  configure();window.addEventListener('scroll',schedule,{passive:true});window.addEventListener('resize',schedule);mq.addEventListener('change',configure);
  return()=>{cancelAnimationFrame(frame);observer?.disconnect();window.removeEventListener('scroll',schedule);window.removeEventListener('resize',schedule);mq.removeEventListener('change',configure)};
 },[]);
 function chooseScene(i){
  sceneRef.current=i;setScene(i);
  if(!motion||!journey.current)return;
  const el=journey.current,sticky=el.firstElementChild,top=parseFloat(getComputedStyle(sticky).top)||0;
  const range=Math.max(0,el.offsetHeight-sticky.offsetHeight);
  window.scrollTo({top:window.scrollY+el.getBoundingClientRect().top-top+range*(i===0?0:i===1?.5:1),behavior:'smooth'});
 }
 useEffect(()=>{if(!nav)return;const esc=e=>{if(e.key==='Escape')setNav(false)};window.addEventListener('keydown',esc);return()=>window.removeEventListener('keydown',esc)},[nav]);
 const q=query.trim().toLowerCase();
 const shown=categories.filter(c=>q||c.name===category).map(c=>({...c,items:c.items.filter(n=>n.toLowerCase().includes(q))})).filter(c=>c.items.length);
 const holiday=date>='2026-12-01'&&date<'2027-01-11';
 const active=scenes[scene];
 return <>
 <a className="skip" href="#menu">Skip to menu</a>
 <header className="header"><div className="header-inner"><a className="logo-link" href="#home" aria-label="14beans home"><Logo/></a><div className="header-location"><span>A ROOFTOP CAFÉ</span><span>COLLEGE VENG, AIZAWL</span></div><nav className={nav?'navigation open':'navigation'} aria-label="Main navigation">{links.map(([n,h])=><a key={h} href={h} onClick={()=>setNav(false)}>{n}</a>)}<a className="mobile-instagram" href={ig} target="_blank" rel="noreferrer">Instagram <Arrow/></a></nav><a className="header-visit" href={maps} target="_blank" rel="noreferrer">Find us <Arrow/></a><button className="nav-toggle" aria-expanded={nav} aria-label={nav?'Close menu':'Open menu'} onClick={()=>setNav(!nav)}>{nav?'Close':'Menu'} <span>{nav?'×':'☰'}</span></button></div></header>
 <main id="home">
 <div ref={progress} className="reading-progress" aria-hidden="true"/>
 <section className="cinema" ref={hero} aria-labelledby="hero-title">
  <div className="cinema-image"><Photo name="blue-hour" alt="Aizawl's illuminated hillside and rooftop café at blue hour" priority sizes="100vw"/></div>
  <div className="cinema-shade"/>
  <div className="cinema-content wrap">
   <div className="cinema-top"><span><i/> COLLEGE VENG · AIZAWL</span><span>23° N / 92° E</span></div>
   <div className="cinema-type"><p className="cinema-kicker">A ROOFTOP CAFÉ IN THE HILLS</p><h1 id="hero-title"><span><b>Above the</b></span><span><b><em>ordinary.</em></b></span></h1><div className="cinema-bottom"><p>Good coffee. A slower pace.<br/>An entire city at your feet.</p><a href="#menu" className="cinema-cta">Explore the menu <Arrow down/></a></div></div>
   <div className="cinema-credit"><a href="#rooftop"><span className="scroll-icon"><i/></span> Discover the view</a><span>14BEANS / AIZAWL AFTER DARK</span></div>
  </div>
  <div className="cinema-card" aria-hidden="true"><div><Photo name="night" alt="" sizes="220px"/></div><span>01 / A cup with a view</span></div>
 </section>
 <div className="brand-ribbon" aria-hidden="true"><div>{[0,1].map(i=><span key={i}>GOOD COFFEE <b>✳</b> GOOD COMPANY <b>✳</b> AIZAWL AFTER DARK <b>✳</b> GOOD COFFEE <b>✳</b> GOOD COMPANY <b>✳</b> AIZAWL AFTER DARK <b>✳</b> </span>)}</div></div>
 <section className="signature wrap" data-motion><div className="signature-copy"><span className="kicker">A LITTLE ABOVE THE CITY</span><h2>Come for a cup.<br/><em>Stay for the sky.</em></h2><p>From the first sip to the last light, 14beans is a place to slow down and take in Aizawl.</p><a href="#rooftop" className="text-link">Experience the rooftop <Arrow/></a></div><figure className="signature-photo"><div className="photo"><Photo name="latte" alt="Two cups of coffee overlooking Aizawl"/></div><figcaption>COFFEE WITH A VIEW / 14BEANS</figcaption></figure><div className="signature-stamp" aria-hidden="true"><Bean/><span>MADE FOR<br/>SLOW MOMENTS</span></div></section>
 {holiday&&<aside className="holiday wrap"><span>December notice</span><p>Last day of business: 22 Dec 2026. Back on 11 Jan 2027.</p><a href={ig} target="_blank" rel="noreferrer">Latest updates <Arrow/></a></aside>}
 <section className="menu-section" id="menu"><div className="wrap"><div className="menu-heading" data-motion><div><span className="kicker">THE 14BEANS MENU</span><h2>Something<br/> <em>for your mood.</em></h2></div><p>From a classic espresso to matcha, sourdough toast and sweet little things. Take a look at what we serve.</p></div><div className="menu-layout"><div className="menu-nav"><label className="search"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><circle cx="10" cy="10" r="6"/><path d="m15 15 5 5"/></svg><input placeholder="Search the menu" aria-label="Search the menu" value={query} onChange={e=>setQuery(e.target.value)}/>{query&&<button onClick={()=>setQuery('')} aria-label="Clear search">×</button>}</label><div className="categories" role="group" aria-label="Menu categories">{categories.map((c,i)=><button key={c.name} aria-pressed={!q&&category===c.name} onClick={()=>{setQuery('');setCategory(c.name)}}><span className="category-number">0{i+1}</span><span>{c.name}</span><span aria-hidden="true">→</span></button>)}</div></div><div className="menu-content" aria-live="polite">{shown.length?shown.map(c=><div className="menu-group" key={c.name+":"+q}><div className="menu-label"><h3>{c.name}</h3><span>{c.items.length} selections</span></div><ul className="menu-items">{c.items.map((n,i)=><li key={n} style={{"--item-delay":Math.min(i,9)*32+"ms"}}>{n}</li>)}</ul></div>):<p className="no-results">No items found. Try another search.</p>}<p className="menu-note">Menu selections and availability may change. Please check with the café for the latest menu and prices.</p></div><div className="menu-visual"><div key={category} className="menu-photo photo"><Photo name={menuImages[category]} alt="Food and coffee photographed at 14beans" sizes="(max-width: 1050px) 40vw, 25vw"/></div><div className="menu-photo-caption"><Bean/><span>Made for<br/>good moments.</span></div></div></div></div></section>
 <section id="rooftop" className="journey" ref={journey}><div className="journey-sticky">
  <div className="journey-frames">{scenes.map((s,i)=><div className={'journey-frame '+(i===scene?'current':'')} key={s.file} aria-hidden={i!==scene}><Photo name={s.file} alt={s.alt} sizes="100vw"/></div>)}</div><div className="journey-shade"/>
  <div className="journey-inner wrap"><div className="journey-top"><span>THE 14BEANS ROOFTOP</span><span>0{scene+1} / 03</span></div><div className="journey-story" key={active.name}><span className="journey-kicker">{active.time}</span><h2>{active.title}</h2><p>{active.copy}</p></div><div className="journey-bottom"><div role="group" aria-label="Choose rooftop view" className="journey-tabs">{scenes.map((s,i)=><button key={s.name} aria-pressed={scene===i} onClick={()=>chooseScene(i)}><span>0{i+1}</span>{s.name}</button>)}</div><div className="journey-meter" aria-hidden="true"><i/></div><p className="journey-hint">{motion?'Scroll to see the day change':'Choose a rooftop view'} <Arrow down/></p></div></div>
 </div></section>
 <section className="space wrap" id="space"><div className="space-title" data-motion><span className="kicker">A LITTLE MORE THAN COFFEE</span><h2>Come as you are.<br/><em>Stay a little longer.</em></h2></div><div className="space-story"><figure className="space-feature" data-motion><div className="photo"><Photo name="interior" alt="Warm pendant lights and cosy indoor seating"/></div><figcaption>01 / The cosy inside</figcaption></figure><div className="space-text" data-motion><Bean/><p>Warm lights, plants, and little corners for a conversation. Whether you're visiting Mizoram or just around the corner, there's a reason to slow down here.</p><a href={ig} className="text-link" target="_blank" rel="noreferrer">More moments on Instagram <Arrow/></a></div><figure className="space-detail" data-motion><div className="photo"><Photo name="waffle" alt="Fruit-topped waffle on a wooden café table"/></div><figcaption>02 / Something sweet</figcaption></figure></div></section>
 <section className="visit" id="visit"><div className="wrap visit-inner"><div className="visit-title"><Logo/><span className="kicker">YOUR NEXT STOP IN MIZORAM</span><h2>See you<br/><em>at 14beans.</em></h2><a href={maps} target="_blank" rel="noreferrer" className="cream-button">Get directions <Arrow/></a></div><div className="visit-info"><div><span className="kicker">FIND US</span><p>College Veng<br/>Aizawl, Mizoram 796001</p></div><div><span className="kicker">OPENING HOURS</span>{holiday?<p>Mon–Thu: 11 AM–9 PM<br/>Fri–Sat: 11 AM–10 PM<br/><small>Last order times · Closed after 22 Dec; reopens 11 Jan.</small></p>:<p>Check Instagram for current opening hours.</p>}</div><div><span className="kicker">SAY HELLO</span><p><a href={phone}>+91 96126 10800</a><br/><a href={ig} target="_blank" rel="noreferrer">@14beans_ <Arrow/></a></p><small>Contact details from earlier listing; confirm before visiting.</small></div></div></div></section>
 </main><footer className="wrap footer"><span>14beans · Aizawl, Mizoram</span><a href={ig} target="_blank" rel="noreferrer">Instagram <Arrow/></a><a href="https://byraju.in" target="_blank" rel="noreferrer">Designed & developed by <b>byraju.</b></a><small>Independent website concept · Pending café approval.</small></footer>
 <div className="mobile-actions"><a href="#menu">Our menu <Arrow down/></a><a href={maps} target="_blank" rel="noreferrer">Directions <Arrow/></a></div>
 </>;
}
