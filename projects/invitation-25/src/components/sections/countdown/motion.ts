import { useInView } from 'framer-motion'
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'

// Damped rotation about a real suspension point. No independent motion on the type.
function swing(periods: number, damping: number) {
  return (t:number) => 1 - Math.cos(t * Math.PI * 2 * periods) * Math.exp(-damping * t) * (1 - t)
}

export function choreograph(scene: HTMLElement) {
  const find = gsap.utils.selector(scene)
  const tl = gsap.timeline({paused:true, defaults:{ease:'power3.out'}})
  tl.fromTo(find('.fc-preamble'), {opacity:0,yPercent:38}, {opacity:1,yPercent:0,duration:.95}, .06)
    .fromTo(find('.fc-forever'), {opacity:0,clipPath:'inset(-60% 109% -60% -10%)'},
      {opacity:1,clipPath:'inset(-60% -10% -60% -10%)',duration:1.42,ease:'power1.inOut'}, .24)
    .set(find('.fc-forever'), {clipPath:'none'}, 1.7)
    .fromTo(find('.fc-lotus path'), {strokeDashoffset:1,strokeDasharray:1,opacity:0},
      {strokeDashoffset:0,opacity:1,stagger:.085,duration:.9,ease:'sine.inOut'}, .73)
    .fromTo(find('.fc-lotus line'),{scaleX:0},{scaleX:1,duration:.76},1.15)
    .fromTo(find('.fc-lotus circle'),{opacity:0},{opacity:1,duration:.35},1.08)
    .fromTo(find('.fc-garland'), {yPercent:-24,opacity:0},
      {yPercent:0,opacity:1,duration:1.08,ease:'back.out(1.23)'},.52)
    .fromTo(find('.fc-garland-art'), {opacity:0,clipPath:'inset(-15% 50% -20% 50%)'},
      {opacity:1,clipPath:'inset(-15% -3% -20% -3%)',duration:1.1,ease:'power2.inOut'},.45)
    .set(find('.fc-garland-art'),{clipPath:'none'},1.6)
  find('.fc-bell').forEach((bell,i) => {
    const at = [1.28,.93,1.33][i]
    tl.fromTo(bell, {opacity:0,rotation:[-16,14,17][i]},
      {rotation:0,duration:3.2,ease:swing(3.4,2)},at)
      .to(bell,{opacity:1,duration:.3},at)
  })
  find('.fc-hanging').forEach((panel,i)=>{
    const at = 1.22 + i*.145
    const dir=i%2===0 ? -1 : 1
    const parts=gsap.utils.selector(panel)
    // Scale only the chain. Its lower ring and the rigid plaque travel together.
    const travel=i===0||i===3 ? 134/545 : 98/493
    const glide={duration:.95,ease:'back.out(1.28)'}
    tl.fromTo(panel,{opacity:0},{opacity:1,duration:.49,ease:'power1.inOut'},at)
      .fromTo(parts('.fc-chain'),{scaleY:.36},{scaleY:1,...glide},at)
      .fromTo(parts('.fc-drop'),{yPercent:-64*travel},{yPercent:0,...glide},at)
      .fromTo(parts('.fc-pendulum'),{rotation:dir*1.46},
        {rotation:0,duration:3.3,ease:swing(2.3,1.8)},at+.34)
      .fromTo(parts('.fc-fringe'),{rotation:-dir*7.5},
        {rotation:0,duration:2.96,ease:swing(3.8,1.95),stagger:.06},at+.64)
      .fromTo(parts('.fc-value'),{opacity:0,yPercent:18},
        {opacity:1,yPercent:0,duration:.63},at+.53)
      .fromTo(parts('.fc-unit'),{opacity:0,yPercent:25},
        {opacity:1,yPercent:0,duration:.63},at+.72)
      .fromTo(parts('.fc-jewel'),{scale:0,opacity:0,rotation:-40},
        {scale:1,opacity:1,rotation:15,repeat:1,yoyo:true,duration:.43,ease:'sine.inOut'},at+1.08)
  })
  tl.fromTo(find('.fc-dew'),{scale:.08,rotation:-55,opacity:0},
    {scale:1,rotation:15,opacity:.93,ease:'sine.inOut',duration:.38,repeat:1,yoyo:true,
      stagger:{each:.16,from:'center'}},1.1)
  tl.fromTo(find('.fc-footer'),{yPercent:15,opacity:0},
      {yPercent:0,opacity:1,duration:1.42,ease:'power2.out'},1.53)
    .fromTo(find('.fc-date'),{opacity:0,yPercent:32},{opacity:1,yPercent:0,duration:.9},2.45)
    .fromTo(find('.fc-action'),{opacity:0,yPercent:23},{opacity:1,yPercent:0,duration:.86},2.77)
    .fromTo(find('.fc-heart'),{scale:.83},{scale:1.13,duration:.48,yoyo:true,repeat:1},3.29)
    .fromTo(find('.fc-shine'),{x:0,xPercent:-105},{x:0,xPercent:105,duration:1.19,ease:'sine.inOut'},3.8)
    .fromTo(find('.fc-horn-light'),{scale:.1,opacity:0,rotation:0},
      {scale:1,opacity:.95,rotation:60,duration:.57,repeat:1,yoyo:true,ease:'sine.inOut'},3.03)
  find('.fc-petal').forEach((petal,i)=>{
    const direction = i===2 ? -1 : 1
    tl.fromTo(petal,{opacity:0,yPercent:-185,rotation:-45*direction},
      {opacity:1,yPercent:0,rotation:0,duration:2.45+i*.255,ease:'sine.out'},i*.23)
      .to(petal,{yPercent:80+i*15,xPercent:direction*55,rotation:direction*26,
        ease:'sine.inOut',duration:4.6+i*.45,yoyo:true,repeat:-1},3.8+i*.32)
  })
  find('.fc-chime').forEach((node,i)=>{
    tl.to(node,{rotation:i===1?-3.4:3.1,ease:'sine.inOut',repeat:-1,yoyo:true,
      duration:2+i*.31},3.9+i*.16)
  })
  return tl
}

export function useScene() {
  const root = useRef<HTMLDivElement>(null)
  const tl = useRef<gsap.core.Timeline | null>(null)
  const shown = useInView(root,{amount:.18})
  const [reduced, setReduced] = useState(()=>window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [visible, setVisible] = useState(!document.hidden)
  const [ready,setReady] = useState(false)
  const active = shown && visible

  useEffect(()=>{
    let alive = true
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const motionChanged=()=>setReduced(preference.matches)
    preference.addEventListener('change',motionChanged)
    const update = () => setVisible(!document.hidden)
    document.addEventListener('visibilitychange',update)
    const images = Array.from(root.current!.querySelectorAll('img'))
    Promise.allSettled([...images.map(img=>img.decode()),
      document.fonts.load('italic 32px "FC Garamond"'),document.fonts.load('400 32px "FC Garamond"'),
      document.fonts.load('600 32px "FC Garamond"'),document.fonts.load('400 72px "FC Script"')
    ]).then(()=>{ if(alive) setReady(true) })
    return ()=>{
      alive=false
      preference.removeEventListener('change',motionChanged)
      document.removeEventListener('visibilitychange',update)
    }
  },[])
  useLayoutEffect(()=>{
    if(reduced) return
    const ctx=gsap.context(()=>{tl.current=choreograph(root.current!).pause(0)},root)
    return ()=>{tl.current=null;ctx.revert()}
  },[reduced])
  useLayoutEffect(()=>{
    tl.current?.paused(!ready || !active)
  },[active,ready,reduced])
  function replay() {
    if (ready && active && !reduced) tl.current?.restart()
  }
  return {root,ready,active,reduced,replay}
}
