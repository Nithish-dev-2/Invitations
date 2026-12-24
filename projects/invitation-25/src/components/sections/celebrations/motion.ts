import {gsap} from 'gsap'
import type {MotionValue} from 'framer-motion'
import {duration,glints,papers} from './layout'

export function makeTimeline(root:HTMLElement,clock:MotionValue<number>) {
  const pick=(s:string)=>root.querySelector<HTMLElement>(s)!
  const part=(s:string)=>pick('[data-piece="'+s+'"]')
  const tl=gsap.timeline({paused:true, defaults:{ease:'power3.out'}})
  const counter={time:0}
  tl.to(counter,{time:duration,duration,ease:'none',onUpdate:()=>clock.set(counter.time)},0)

  // Pin the strings to the top. A damped cosine returns each bell to rest.
  root.querySelectorAll<HTMLElement>('[data-bell]').forEach((el,i)=>{
    const state={u:0}
    const dir=i===0?1:-1
    const turn=gsap.quickSetter(el,'rotation','deg')
    tl.set(el,{rotation:dir*5.1,opacity:0,transformOrigin:'50% 0%'},0)
      .to(el,{opacity:1,duration:.68},.04+.085*i)
      .to(state,{u:6.35,duration:6.35,ease:'none',onUpdate:()=>{
        const t=state.u, safety=Math.min(1,(6.35-t)*3)
        turn(dir*5.1*Math.cos(t*2*Math.PI/(2.02+i*.12))*Math.exp(-.68*t)*safety)
      }},.04+i*.08)
      .set(el,{rotation:0},6.56)
  })

  // Reveal the intact text node. Extra room preserves the calligraphic flourishes.
  tl.fromTo(pick('[data-heading]'),{clipPath:'inset(-50% 112% -50% -14%)',opacity:0},
    {clipPath:'inset(-50% -14% -50% -14%)',opacity:1,ease:'power1.inOut',duration:2.11},.19)
    .set(pick('[data-heading]'),{clipPath:'none'},2.31)
  // The leaves fan from a shared hinge behind the arch.
  tl.fromTo(pick('[data-stack]'),{opacity:0,yPercent:3.4,scale:.95},
    {opacity:1,yPercent:0,scale:1,duration:1.48,transformOrigin:'50% 81%',ease:'power2.out'},.52)
  papers.forEach((name,i)=>{
    const dir=i%2 ? -1:1, depth=Math.floor(i/2)
    tl.fromTo(part(name),{rotation:dir*(6.8-depth*1.52),xPercent:dir*4.3,opacity:0,
        transformOrigin:(dir>0?'102.35%':'-2.12%')+' 94.4%'},
      {opacity:1,rotation:0,xPercent:0,duration:1.44,ease:'power2.inOut'},.88+(.14*(2-depth))+.045*(i%2))
  })
  tl.fromTo(part('bougainvillea'),{'--bloom':'0%'},{'--bloom':'123%',duration:1.51,ease:'sine.inOut'},1.22)
    .fromTo(part('couple'),{opacity:0,yPercent:2.8},{opacity:1,yPercent:0,duration:1.44,ease:'power2.out'},2.12)
    .fromTo(part('seal'),{opacity:0,scale:.9},{opacity:1,scale:1,duration:.82},3.16)
    .fromTo(part('kk-original'),{opacity:0,scale:.82},{opacity:1,scale:1,duration:1.04,ease:'power2.out'},3.42)
  // The seal's rim and the birds catch light. The original KK file receives no colour treatment.
  root.querySelectorAll('[data-tail-light]').forEach((el,i)=>{
    tl.fromTo(el,{x:0,xPercent:-112},{x:0,xPercent:115,duration:1.32,ease:'sine.inOut'},3.35+.16*i)
  })
  const stars=root.querySelectorAll('[data-fleck]')
  glints.forEach(([, ,at],i)=>{
    tl.fromTo(stars[i],{opacity:0,scale:.16,rotation:-28,xPercent:-50,yPercent:-50},
      {opacity:.91,scale:1,rotation:0,duration:.23,ease:'sine.out'},at)
      .to(stars[i],{opacity:0,scale:.13,rotation:22,duration:.48,ease:'sine.in'},at+.23)
  })
  for(const [i,name] of ['petal-left','petal-right'].entries()){
    const el=part(name), dir=i===0?1:-1
    tl.fromTo(el,{opacity:0,xPercent:dir*35,yPercent:-268,rotation:dir*85},
      {opacity:1,xPercent:-dir*27,yPercent:-122,rotation:-dir*26,duration:1.03,ease:'sine.inOut'},3.18+i*.31)
      .to(el,{xPercent:0,yPercent:0,rotation:0,duration:1.28,ease:'sine.inOut'},4.21+i*.31)
  }
  const arrow=part('chevron')
  tl.to(arrow,{yPercent:30,repeat:3,yoyo:true,duration:.41,ease:'sine.inOut'},4.92)
  return tl
}
