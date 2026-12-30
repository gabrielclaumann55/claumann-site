import { useEffect, useRef, useState } from 'react'
import logo from './assets/logo.png'
import './Cinema.css'

const clamp = (n:number) => Math.min(1, Math.max(0,n))
function ease(n:number,a:number,b:number){
  const t=clamp((n-a)/(b-a))
  return t*t*(3-2*t)
}

export default function Cinema(){
 const root=useRef<HTMLElement>(null)
 const [paused,setPaused]=useState(false)
 useEffect(()=>{
  const scene=root.current!
  const find=(selector:string)=>scene.querySelector<HTMLElement>(selector)!
  const art=find('.art'), stack=find('.stack'), upper=find('.top'),lower=find('.bottom')
  const copy=find('.copy'),hint=find('.hint'),name=find('.signature'),stage=find('.stage')
  const rings=scene.querySelectorAll<HTMLElement>('.orbit')
  const gentle=matchMedia('(prefers-reduced-motion:reduce)')
  const mobile=matchMedia('(max-width:850px)')
  let frame=0, last=0, camera=0, px=0,py=0,tx=0,ty=0
  let start:number|undefined
  const landscape=matchMedia('(max-height:520px) and (orientation:landscape)')
  function update(){if(!frame)frame=requestAnimationFrame(draw)}
  function pointer(e:PointerEvent){
   if(e.pointerType!=='mouse'||gentle.matches)return
   tx=12*(e.clientX/innerWidth-.5)
   ty=9*(.5-e.clientY/innerHeight)
  }
  function measureStage(){
   const rect=scene.getBoundingClientRect()
   const width=art.offsetWidth, height=stage.offsetHeight
   return {
    top:rect.top+window.scrollY, height:rect.height, span:rect.height-height,
    w:stack.offsetWidth,width,
    centreX:stage.clientWidth/2-art.offsetLeft-width/2,
    centreY:Math.min(innerHeight,height)*.48-art.offsetTop-art.offsetHeight/2
   }
  }
  let geometry=measureStage()
  function refreshStage(){geometry=measureStage();update()}
  const sizes=new ResizeObserver(refreshStage)
  sizes.observe(scene)
  sizes.observe(stage)
  function draw(now:number){
   frame=0
   const {top,height,span,w,width,centreX,centreY}=geometry
   const offset=window.scrollY-top
   if(offset>=height||offset < -innerHeight){last=0;return}
   const target=!paused&&span>2?clamp(offset/span):0
   const phone=mobile.matches||landscape.matches
   start??=now
   const dt=Math.max(0,now-last)
   const lag=(target-camera)*Math.exp(-dt/(phone?26:40))
   camera=(!last||gentle.matches||Math.abs(lag)>.35)?target:target-Math.max(-.06,Math.min(.06,lag))
   last=now
   const time=Math.max(0,(now-start)/1000)
   const orbit=ease(camera,0,.56), dive=ease(camera,.5,1), leave=ease(camera,.01,.32)
   const intro=paused?1:ease(time,0,phone?1.75:1.9)
   const entrance=(1-intro)*(1-ease(camera,0,.28))*(gentle.matches?.13:1)
   const zoom=phone&&!paused&&!gentle.matches?Math.sin(intro*Math.PI)*(1-orbit):0
   const drift=paused?0:Math.sin(time*1.32)*(gentle.matches?.10:1)
   const sway=paused||gentle.matches?0:Math.sin(time*.92)
   const fit=phone?1:Math.min(1,innerHeight*.64/width)
   px+=(tx-px)*.08
   py+=(ty-py)*.08
   const gap=w*(.22+.19*orbit-.33*dive+.068*drift+.28*entrance+.11*zoom)
   upper.style.transform='translateZ('+gap+'px)'
   lower.style.transform='translateZ('+(-gap)+'px)'
   const pitch=55+12*orbit-67*dive-31*entrance+(py+drift*7)*(1-dive)
   const roll=-40+68*orbit-68*dive-(phone?106:64)*entrance+(px+sway*15)*(1-dive)
   stack.style.transform='rotateX('+pitch+'deg) rotateZ('+roll+'deg)'
   const arc=(paused||gentle.matches?0:time*7)+orbit*47
   rings[0].style.transform='rotate('+(-24+arc)+'deg)'
   rings[1].style.transform='rotate('+(27-arc)+'deg)'
   const scale=1+(fit-.81)*orbit+.68*Math.sin(dive*Math.PI)-.27*dive-.36*entrance+.22*zoom
   art.style.transform='translate3d('+(centreX*orbit)+'px, '+(centreY*orbit+width*(drift*.027+.08*entrance))+'px,0) scale('+scale+')'
   name.style.opacity=String(ease(camera,.78,1))
   copy.style.transform='translate3d('+(-32*leave)+'%, '+(20*entrance-80*leave)+'px,0)'
   copy.style.opacity=String((1-leave)*(1-.55*entrance))
   copy.style.visibility=leave>=1?'hidden':''
   hint.style.opacity=String(1-leave)
   if(!paused&&(!gentle.matches||intro<1))update()
  }
  function resume(e:PageTransitionEvent){if(e.persisted){last=0;start=undefined}refreshStage()}
  update()
  window.addEventListener('pageshow',resume)
  window.visualViewport?.addEventListener('resize',refreshStage)
  window.addEventListener('resize',refreshStage)
  window.addEventListener('scroll',update,{passive:true})
  window.addEventListener('pointermove',pointer)
  gentle.addEventListener('change',update)
  return ()=>{
   cancelAnimationFrame(frame)
   sizes.disconnect()
   window.removeEventListener('pageshow',resume)
   window.visualViewport?.removeEventListener('resize',refreshStage)
   window.removeEventListener('resize',refreshStage)
   window.removeEventListener('scroll',update)
   window.removeEventListener('pointermove',pointer)
   gentle.removeEventListener('change',update)
  }
 },[paused])

 useEffect(()=>{
  if(paused)return
  const reduced=matchMedia('(prefers-reduced-motion:reduce)')
  const selector='.hero-heading,.hero-product,.hero-footer,.product-copy,.video-panel,.feature,.section-heading,.plan-card,.plans-footnote,.contact-card,.footer-grid > div,.footer-bottom'
  let frame=0, lastFrame=0
  const cardSelector='.hero-product,.video-panel,.feature,.plan-card,.contact-card'
  // Track the actual row, so a single-column phone layout never waits for a neighbour.
  function measure(){
   const items=Array.from(document.querySelectorAll<HTMLElement>(selector))
   const rows=new Map<HTMLElement,Map<number,number>>()
   return items.map((el,i)=>{
    let top=0
    for(let parent:HTMLElement|null=el;parent;parent=parent.offsetParent as HTMLElement|null)top+=parent.offsetTop
    const card=el.matches(cardSelector)
    let column=0, side=i%2?1:-1
    if(card&&el.parentElement){
     const parent=el.parentElement
     const row=rows.get(parent)??new Map<number,number>()
     column=row.get(top)??0
     row.set(top,column+1)
     rows.set(parent,row)
     side=Array.prototype.indexOf.call(parent.children,el)%2===0?-1:1
    }
    return {el,top,height:el.offsetHeight,card,column,side,small:el.matches('.feature'),video:el.querySelector('video'),progress:NaN}
   })
  }
  let items=measure()
  function render(now:number){
   frame=0
   const y=window.scrollY,h=innerHeight,remaining=Math.max(0,document.documentElement.scrollHeight-y-h)
   const mobile=innerWidth<=850
   const blend=1-Math.exp(-(now-lastFrame)/48)
   lastFrame=now
   for(const item of items){
    const {el,top,height,card,column,side,small,video}=item
    const offset=top-y
    if(offset>h+100||offset+height< -100){
     item.progress=NaN
     continue
    }
    const fixed=el.matches(':focus-within')||(video&&!video.paused)
    const stagger=card&&!reduced.matches?Math.min(64,h*.072)*column:0
    const range=card?Math.min(h*.46,small?215:height*.58+95):Math.min(h*.32,height*.6+80)
    const enter=(1-ease(h-offset,stagger,stagger+range))*ease(remaining,0,150)
    // Leave tall cards readable down to their last button.
    const exit=1-ease(offset+height,42,Math.min(h*.23,height*.52+65))
    const target=fixed?0:enter-exit
    const delta=target-item.progress
    if(!card||fixed||reduced.matches||!Number.isFinite(delta)||Math.abs(delta)>.48||Math.abs(delta)<.003){
     item.progress=target
    }else{
     item.progress+=delta*blend
     schedule()
    }
    const progress=item.progress
    const strength=Math.abs(progress)
    if(strength<.001){
     if(el.style.transform||el.style.opacity){
      el.style.removeProperty('transform')
      el.style.removeProperty('opacity')
     }
     continue
    }
    const motion=reduced.matches?0:progress
    const angle=card?(small?24:32):8
    const x=card?side*motion*(mobile?32:54):0
    const rise=motion*(card?(small?50:76):24)
    const depth=card?(small?95:150):30
    el.style.transform='perspective(1050px) translate3d('+x+'px,'+rise+'px,'+(-Math.abs(motion)*depth)+'px) rotateY('+(-side*motion*angle)+'deg) rotateX('+(motion*(card?14:4))+'deg) rotateZ('+(card?side*motion*3:0)+'deg)'
    el.style.opacity=String(1-strength*(reduced.matches?.22:card?1:.52))
   }
  }
  function schedule(){if(!frame)frame=requestAnimationFrame(render)}
  function refresh(){items=measure();schedule()}
  const sizes=new ResizeObserver(refresh)
  sizes.observe(document.body)
  const plans=document.querySelector('.plan-grid')
  const changes=new MutationObserver(refresh)
  if(plans)changes.observe(plans,{childList:true})
  window.addEventListener('scroll',schedule,{passive:true})
  window.addEventListener('resize',refresh)
  document.addEventListener('play',schedule,true)
  document.addEventListener('pause',schedule,true)
  document.addEventListener('focusin',schedule)
  document.addEventListener('focusout',schedule)
  reduced.addEventListener('change',schedule)
  schedule()
  return ()=>{
   cancelAnimationFrame(frame)
   sizes.disconnect()
   changes.disconnect()
   window.removeEventListener('scroll',schedule)
   window.removeEventListener('resize',refresh)
   document.removeEventListener('play',schedule,true)
   document.removeEventListener('pause',schedule,true)
   document.removeEventListener('focusin',schedule)
   document.removeEventListener('focusout',schedule)
   reduced.removeEventListener('change',schedule)
   for(const {el} of items){
    el.style.removeProperty('transform')
    el.style.removeProperty('opacity')
   }
  }
 },[paused])
 return <section id="inicio" ref={root} className={paused?'cinema paused':'cinema'}>
 <div className="stage">
 <div className="copy"><div className="tag">Software de gestão</div>
 <h1>Sua operação<br/>em <em>movimento.</em></h1>
 <p>Organize a manutenção da sua indústria ou acompanhe as vendas da sua revenda de veículos com a Claumann.</p>
 <a className="cta" href="#solucoes">Explorar soluções <b>↓</b></a></div>
 <div className="art" aria-hidden="true"><div className="aura"/><div className="orbit"/><div className="orbit second"/><div className="stack">
 <div className="layer bottom"/><div className="layer mid"/><div className="layer top"><img src={logo} alt=""/></div></div></div>
 <div aria-hidden="true" className="signature">Claumann<small>Sistemas Integrados</small></div>
 <button className="motion" aria-label={paused?'Ativar animações':'Pausar animações'} onClick={()=>{setPaused(!paused);window.scrollTo({top:0,behavior:'instant'})}}>{paused?'▶':'Ⅱ'}</button>
 <div className="hint"><u/> Role para explorar</div></div></section>
}
