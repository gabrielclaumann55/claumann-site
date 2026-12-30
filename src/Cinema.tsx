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
  const start=performance.now()
  function update(){if(!frame)frame=requestAnimationFrame(draw)}
  function pointer(e:PointerEvent){
   if(e.pointerType!=='mouse'||gentle.matches)return
   tx=12*(e.clientX/innerWidth-.5)
   ty=9*(.5-e.clientY/innerHeight)
  }
  function draw(now:number){
   frame=0
   const rect=scene.getBoundingClientRect()
   if(rect.bottom<=0||rect.top>innerHeight){last=0;return}
   const w=stack.offsetWidth, width=art.offsetWidth, span=rect.height-stage.offsetHeight
   const target=span>0?clamp(-rect.top/span):0
   const dt=Math.max(0,now-last)
   const lag=(target-camera)*Math.exp(-dt/40)
   camera=(!last||gentle.matches||Math.abs(lag)>.35)?target:target-Math.max(-.06,Math.min(.06,lag))
   last=now
   const time=Math.max(0,(now-start)/1000)
   const orbit=ease(camera,0,.56), dive=ease(camera,.5,1), leave=ease(camera,.01,.32)
   const intro=paused||gentle.matches?1:1-Math.pow(1-clamp(time/1.9),4)
   const drift=paused||gentle.matches?0:Math.sin(time*1.12)
   const fit=mobile.matches?1:Math.min(1,innerHeight*.64/width)
   px+=(tx-px)*.08
   py+=(ty-py)*.08
   const gap=w*(.22+.19*orbit-.33*dive+.025*drift+.38*(1-intro))
   upper.style.transform='translateZ('+gap+'px)'
   lower.style.transform='translateZ('+(-gap)+'px)'
   const pitch=55+12*orbit-67*dive-29*(1-intro)+(py+drift*3)*(1-dive)
   const roll=-40+68*orbit-68*dive-64*(1-intro)+(px+drift*4)*(1-dive)
   stack.style.transform='rotateX('+pitch+'deg) rotateZ('+roll+'deg)'
   const arc=(paused||gentle.matches?0:time*2)+orbit*47
   rings[0].style.transform='rotate('+(-24+arc)+'deg)'
   rings[1].style.transform='rotate('+(27-arc)+'deg)'
   const scale=1+(fit-.81)*orbit+.68*Math.sin(dive*Math.PI)-.27*dive-.36*(1-intro)
   art.style.transform='translate3d('+(mobile.matches?0:-53.85*orbit)+'%, '+((mobile.matches?-67:0)*orbit+drift*1.6+14*(1-intro))+'%,0) scale('+scale+')'
   name.style.opacity=String(ease(camera,.78,1))
   copy.style.transform='translate3d('+(-32*leave)+'%, '+(20*(1-intro)-80*leave)+'px,0)'
   copy.style.opacity=String((1-leave)*(.4+.6*intro))
   copy.style.visibility=leave>=1?'hidden':''
   hint.style.opacity=String(1-leave)
   if(!paused&&!gentle.matches)update()
  }
  update()
  window.addEventListener('resize',update)
  window.addEventListener('scroll',update,{passive:true})
  window.addEventListener('pointermove',pointer)
  gentle.addEventListener('change',update)
  return ()=>{
   cancelAnimationFrame(frame)
   window.removeEventListener('resize',update)
   window.removeEventListener('scroll',update)
   window.removeEventListener('pointermove',pointer)
   gentle.removeEventListener('change',update)
  }
 },[paused])

 useEffect(()=>{
  if(paused||!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion:reduce)').matches)return
  const selector='.hero-heading,.hero-product,.hero-footer,.product-copy,.video-panel,.feature,.section-heading,.plan-card,.plans-footnote,.contact-card,.footer-grid > div,.footer-bottom'
  const animations=new Set<Animation>()
  const observer=new IntersectionObserver(entries=>{
   for(const entry of entries){
    if(!entry.isIntersecting)continue
    const el=entry.target
    observer.unobserve(el)
    if(entry.boundingClientRect.top<innerHeight*.16||el.matches(':focus-within'))continue
    const tilt=el.matches('.hero-product,.video-panel')?18:6
    const direction=el.closest('.auto')?-1:1
    const animation=el.animate([
     {opacity:.45,transform:'perspective(1100px) translateY(34px) rotateY('+tilt*direction+'deg) scale(.96)'},
     {opacity:1,transform:'perspective(1100px) translateY(0) rotateY(0) scale(1)'}
    ],{duration:tilt>10?740:520,easing:'cubic-bezier(.16,.78,.24,1)'})
    animations.add(animation)
    animation.onfinish=()=>animations.delete(animation)
   }
  },{threshold:0})
  const observe=()=>document.querySelectorAll(selector).forEach(el=>observer.observe(el))
  observe()
  const plans=document.querySelector('.plan-grid')
  const changes=new MutationObserver(()=>plans?.querySelectorAll('.plan-card').forEach(el=>observer.observe(el)))
  if(plans)changes.observe(plans,{childList:true})
  return ()=>{observer.disconnect();changes.disconnect();animations.forEach(a=>a.cancel())}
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
