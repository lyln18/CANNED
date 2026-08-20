"use client";

import { useEffect, useRef } from "react";
import type { CSSProperties, MouseEvent as ReactMouseEvent, PointerEvent as ReactPointerEvent } from "react";

const trailImages = [
  "/assets/consciousness-loop.png", "/assets/glass-girl.png", "/assets/resentment-core.png",
  "/assets/green-sun.png", "/assets/seventeen-eyes.png",
];

const chapters = [
  { number:"01", tag:"THE CLOSED PLANET", title:"应许-7", english:"PROMISE-7", image:"/assets/promise-7.png", copy:"联合矿业发现的第七颗类地行星。对外是由矿产、土地与永生承诺构成的新家园；实际是一套依赖辐射、意识备份与人造身体维持的封闭劳工系统。", fact:"A NEW HOME / A CLOSED LABOR SYSTEM" },
  { number:"02", tag:"THE BODY FACTORY", title:"罐头身体", english:"THE CONSCIOUSNESS LOOP", image:"/assets/consciousness-loop.png", copy:"死亡意识被怨藻捕获，再植入光藻培养的人造身体。记忆保留，使矿工相信自己仍是同一个人——而每一次复活，都让死亡成为可以重复消耗的生产资料。", fact:"DEATH → CAPTURE → TRANSFER → LABOR" },
  { number:"03", tag:"TWO IMPOSTORS", title:"玻璃房里的女孩", english:"SEVENTEEN × ISIS", image:"/assets/glass-girl.png", copy:"一个借英雄之名求生的矿工，与一颗被制造成人的怨藻果实隔着玻璃初次相遇。两个人都在撒谎；她先看穿他，后来帮助他看穿自己。", fact:"STRANGER / CURIOSITY / TRUST / UNFINISHED" },
  { number:"04", tag:"THE PLANETARY NERVOUS SYSTEM", title:"大怨藻", english:"THE GREAT RESENTMENT ALGAE", image:"/assets/resentment-core.png", copy:"它不是神，也不是怪物。它是覆盖星球的黑紫色植物神经网络，接收、储存并转发意识。被取走核心后，持续开采的痛苦把普通矿石转化成月光矿。", fact:"NOT A GOD / NOT A MACHINE / A LIVING NETWORK" },
  { number:"05", tag:"THE RIGHT TO REFUSE", title:"绿色太阳", english:"A FUTURE RETURNED", image:"/assets/green-sun.png", copy:"终局不提供永生答案，只终止自动强制捕获。伊希斯在仍可离开的前提下自愿回归；矿民把道路托到她脚下，却不替她决定。绿色太阳，是生态恢复被物理兑现的瞬间。", fact:"TO CHOOSE IS TO LIVE" },
];

const characters = [
  ["017","十七","THE IMPOSTOR","一个没有名字的人，先借英雄的名字逃命，最终用自己的名字承担。"],
  ["ISIS","伊希斯","THE MOVABLE CORE","一颗被切下、被制造成人的果实；她学习人性，最终选择超越单一人形。"],
  ["DGR","达格","THE LAST SOVEREIGNTY","真达格证明死亡可以是选择；假达格检验记忆是否等于一个人。"],
  ["LMR","拉梅尔","THE ARCHITECT","为了被称作人，她抛弃身体、背叛族人，并把自己变成由受害者意识组成的监狱。"],
  ["KANE","凯恩","THE WARDEN","他把失去的恐惧包装成爱，把囚禁误认为保护。"],
];

const spores = Array.from({ length: 24 }, (_, index) => ({
  angle: `${index * 15}deg`,
  distance: `${112 + (index % 5) * 18}px`,
  size: `${2 + (index % 4) * 1.2}px`,
  delay: `${-(index % 9) * 0.31}s`,
  duration: `${3.2 + (index % 6) * 0.42}s`,
}));

const glitchSlices = Array.from({ length: 7 });

function LightGate({ end=false }:{ end?:boolean }) {
  return <section className={`light-gate ${end ? "light-gate-end" : ""}`} aria-label={end ? "Return transition" : "Green sun transition"}>
    <div className="light-sticky"><div className="light-orb" aria-hidden="true"><div className="solar-core"/><div className="spore-field">{spores.map((spore,index)=><i key={index} style={{"--spore-angle":spore.angle,"--spore-distance":spore.distance,"--spore-size":spore.size,"--spore-delay":spore.delay,"--spore-duration":spore.duration} as CSSProperties}/>)}</div></div><p>{end ? "THE CYCLE IS A CHOICE NOW" : "A GREEN SUN RISES"}</p></div>
  </section>;
}

export function CannedExperience() {
  const trailLayer=useRef<HTMLDivElement>(null), trailIndex=useRef(0), lastPoint=useRef({x:-100,y:-100}), cursor=useRef<HTMLDivElement>(null), coordinateLabel=useRef<HTMLOutputElement>(null), glitchTimer=useRef(0), unlockTimer=useRef(0), transitionTimer=useRef(0);

  useEffect(()=>{
    const gateStates=Array.from(document.querySelectorAll<HTMLElement>(".light-gate")).map((gate)=>({gate,current:0,target:0}));
    const root=document.documentElement;
    root.classList.add("experience-locked");
    if(location.hash) history.replaceState(null,"",`${location.pathname}${location.search}`);
    const previousScrollBehavior=root.style.scrollBehavior;
    root.style.scrollBehavior="auto";
    window.scrollTo(0,0);
    window.requestAnimationFrame(()=>{root.style.scrollBehavior=previousScrollBehavior;});
    let frame=0,lastTime=performance.now();
    const updateTargets=()=>{ const max=document.documentElement.scrollHeight-window.innerHeight; document.documentElement.style.setProperty("--page-progress",`${max ? window.scrollY/max : 0}`); gateStates.forEach((state)=>{ const rect=state.gate.getBoundingClientRect(); const travel=Math.max(1,rect.height-window.innerHeight); const progress=Math.max(0,Math.min(1,-rect.top/travel)); const eased=progress*progress*(3-2*progress); state.target=state.gate.classList.contains("light-gate-end") ? 1-eased : eased; state.gate.style.setProperty("--gate-progress",progress.toFixed(4)); }); };
    const animate=(time:number)=>{ const elapsed=Math.min(64,time-lastTime); lastTime=time; const ease=1-Math.pow(.965,elapsed/16.67); gateStates.forEach((state)=>{ const delta=state.target-state.current; if(Math.abs(delta)>.0001){state.current+=delta*ease;state.gate.style.setProperty("--gate-bloom",state.current.toFixed(4));}else if(state.current!==state.target){state.current=state.target;state.gate.style.setProperty("--gate-bloom",state.current.toFixed(4));} }); frame=window.requestAnimationFrame(animate); };
    const move=(event:PointerEvent)=>{ if(cursor.current) cursor.current.style.transform=`translate3d(${event.clientX}px,${event.clientY}px,0)`; };
    updateTargets(); frame=window.requestAnimationFrame(animate); window.addEventListener("scroll",updateTargets,{passive:true}); window.addEventListener("resize",updateTargets,{passive:true}); window.addEventListener("pointermove",move,{passive:true});
    return()=>{root.classList.remove("experience-locked","experience-transitioning","experience-entered");if(frame) window.cancelAnimationFrame(frame);if(glitchTimer.current) window.clearTimeout(glitchTimer.current);if(unlockTimer.current) window.clearTimeout(unlockTimer.current);if(transitionTimer.current) window.clearTimeout(transitionTimer.current);window.removeEventListener("scroll",updateTargets);window.removeEventListener("resize",updateTargets);window.removeEventListener("pointermove",move);};
  },[]);

  function leaveImage(x:number,y:number){
    const distance=Math.hypot(x-lastPoint.current.x,y-lastPoint.current.y);
    if(distance<74 || !trailLayer.current) return;
    lastPoint.current={x,y}; const image=document.createElement("img"); image.src=trailImages[trailIndex.current%trailImages.length]; image.alt=""; image.className="trail-frame"; image.style.left=`${x}px`; image.style.top=`${y}px`; image.style.setProperty("--tilt",`${((trailIndex.current%5)-2)*2.2}deg`); trailLayer.current.appendChild(image); trailIndex.current+=1; window.setTimeout(()=>image.remove(),1200);
  }

  function trackHero(event:ReactPointerEvent<HTMLElement>){
    const bounds=event.currentTarget.getBoundingClientRect(), x=event.clientX-bounds.left, y=event.clientY-bounds.top;
    event.currentTarget.style.setProperty("--hero-x",`${x}px`); event.currentTarget.style.setProperty("--hero-y",`${y}px`);
    if(coordinateLabel.current) coordinateLabel.current.value=`X ${Math.round(x).toString().padStart(4,"0")} / Y ${Math.round(y).toString().padStart(4,"0")}`;
    leaveImage(event.clientX,event.clientY);
  }

  function corruptFeed(event:ReactMouseEvent<HTMLElement>){
    if((event.target as HTMLElement).closest("a,button")) return;
    const hero=event.currentTarget; hero.classList.remove("hero-glitching"); void hero.offsetWidth; hero.classList.add("hero-glitching");
    if(document.documentElement.classList.contains("experience-locked")){
      hero.classList.add("hero-unlocking");
      if(unlockTimer.current) window.clearTimeout(unlockTimer.current);
      if(transitionTimer.current) window.clearTimeout(transitionTimer.current);
      unlockTimer.current=window.setTimeout(()=>document.documentElement.classList.add("experience-transitioning"),720);
      transitionTimer.current=window.setTimeout(()=>{const root=document.documentElement;root.classList.add("experience-entered");root.classList.remove("experience-locked");hero.classList.remove("hero-unlocking");hero.classList.add("hero-unlocked");const previous=root.style.scrollBehavior;root.style.scrollBehavior="auto";window.scrollTo(0,0);window.requestAnimationFrame(()=>window.requestAnimationFrame(()=>{root.style.scrollBehavior=previous;root.classList.remove("experience-transitioning");}));},1470);
    }
    if(glitchTimer.current) window.clearTimeout(glitchTimer.current); glitchTimer.current=window.setTimeout(()=>hero.classList.remove("hero-glitching"),1050);
  }

  function returnToOrigin(event:ReactMouseEvent<HTMLAnchorElement>){
    event.preventDefault();
    const root=document.documentElement;
    root.classList.add("experience-transitioning");
    if(transitionTimer.current) window.clearTimeout(transitionTimer.current);
    transitionTimer.current=window.setTimeout(()=>{root.classList.add("experience-locked");root.classList.remove("experience-entered");const hero=document.getElementById("origin");hero?.classList.remove("hero-unlocked","hero-unlocking","hero-glitching");const previous=root.style.scrollBehavior;root.style.scrollBehavior="auto";window.scrollTo(0,0);window.requestAnimationFrame(()=>window.requestAnimationFrame(()=>{root.style.scrollBehavior=previous;root.classList.remove("experience-transitioning");hero?.focus({preventScroll:true});}));},760);
  }

  return <main>
    <div className="entry-curtain" aria-hidden="true"/><div className="cursor" ref={cursor} aria-hidden="true"/><div className="progress-rail" aria-hidden="true"><span/></div>
    <section id="origin" className="hero" onPointerMove={trackHero} onClick={corruptFeed} onKeyDown={(event)=>{if(event.key==="Enter"||event.key===" "){event.preventDefault();corruptFeed(event as unknown as ReactMouseEvent<HTMLElement>);}}} role="button" tabIndex={0} aria-label="Click to decode CANNED and unlock the archive">
      <div className="hero-backdrop"/><div className="hero-vignette"/><div className="trail-layer" ref={trailLayer} aria-hidden="true"/>
      <div className="coordinate-grid" aria-hidden="true"><i className="axis-x"/><i className="axis-y"/><output ref={coordinateLabel}>X 0000 / Y 0000</output></div>
      <div className="glitch-field" aria-hidden="true">{glitchSlices.map((_,index)=><i key={index}/>)}<b>017 / MEMORY OFFSET / PROMISE-7 / SIGNAL CORRUPTED</b></div>
      <header className="masthead"><span>CANNED / 罐头</span><span>ORIGINAL MUSICAL · 116 MIN</span><span>PROMISE-7 ARCHIVE</span></header>
      <div className="hero-copy"><p className="eyebrow">A SCIENCE-FICTION MUSICAL ABOUT THE RIGHT TO REFUSE</p><p className="logline">在把人当作“罐头”反复复活、压榨的矿星应许-7，矿工十七与从怨藻果实中诞生的伊希斯，必须在真相、失去与选择之间，把不属于人类的东西还给星球。</p></div>
      <h1>CANNED</h1><div className="hero-footer"><span className="entry-state"><i>MOVE TO REVEAL / CLICK TO DECODE</i><b>ARCHIVE UNLOCKED / ENTERING</b></span><span className="scroll-mark"><i>CLICK REQUIRED</i><b>DESCEND ↓</b></span></div>
    </section>
    <LightGate/>
    <section className="manifesto section-shell"><div className="section-index">00 / PREMISE</div><p className="manifesto-lead">永生如果不能拒绝，<br/>就只是另一种终身监禁。</p><div className="manifesto-grid"><p>人之所以是人，不在于身体是否原装、记忆是否完整，而在于能够知情地选择，并承担选择对他人造成的后果。</p><dl><div><dt>FORM</dt><dd>原创中文科幻音乐剧</dd></div><div><dt>STRUCTURE</dt><dd>两幕 / 34场</dd></div><div><dt>RUNNING TIME</dt><dd>约116分钟</dd></div><div><dt>LOCATION</dt><dd>应许-7矿星</dd></div></dl></div></section>
    <section className="characters section-shell"><header className="section-heading"><span>01 / SUBJECTS</span><h2>PERSONNEL<br/>ARCHIVE</h2><p>角色不是完成任务，而是在终局做出与开场不同的选择。</p></header><div className="character-list">{characters.map(([code,name,role,copy])=><article className="character-row" key={code}><span>{code}</span><h3>{name}</h3><strong>{role}</strong><p>{copy}</p></article>)}</div></section>
    <section className="story section-shell"><header className="section-heading story-heading"><span>02 / WORLD FILES</span><h2>FIVE<br/>SIGNALS</h2><p>沿着图像进入应许-7。每一张档案都把“永生”的表面福利翻转为一个选择问题。</p></header><div className="chapter-flow">{chapters.map((chapter,index)=><article className="chapter" key={chapter.number}><div className="chapter-meta"><span>{chapter.number}</span><small>{chapter.tag}</small></div><figure className={index%2 ? "chapter-figure figure-right":"chapter-figure"}><img src={chapter.image} alt={`${chapter.title}概念图`} loading={index>0?"lazy":"eager"}/><figcaption>{chapter.fact}</figcaption></figure><div className="chapter-copy"><p>{chapter.english}</p><h3>{chapter.title}</h3><div>{chapter.copy}</div></div></article>)}</div></section>
    <section className="eyes-finale" id="seventeen-gaze"><video autoPlay muted loop playsInline poster="/assets/seventeen-eyes.png" aria-label="Seventeen's determined gaze"><source src="/assets/seventeen-eyes.mp4" type="video/mp4"/></video><div className="eyes-overlay"><span>017 / NO BORROWED NAME</span><h2>谁还愿意<br/>承担后果？</h2><p>没有英雄血统。没有永生保证。只有知情之后，仍然愿意作出的选择。</p></div></section>
    <LightGate end/>
    <section className="return-hero"><div className="return-image"/><p>THE ARCHIVE CLOSES / THE CHOICE REMAINS</p><h2>CANNED</h2><a href="#origin" onClick={returnToOrigin}>RETURN TO ORIGIN ↗</a></section>
  </main>;
}
