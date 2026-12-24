import {gsap} from 'gsap'
import {driveRig} from '../scenes/02-hero/drive'

// Construct this only when the car has parked. It never scrubs against native scroll.
export function journeyMotion(el:HTMLElement) {
  const q=gsap.utils.selector(el)
  const paint=driveRig(el)
  const car={d:0}
  const labels=q('.fm-label')
  const names=q('.fm-name')
  const departure=gsap.timeline({paused:true,defaults:{ease:'sine.inOut'}})
  departure
    .to(q('.ra-title'),{opacity:0,yPercent:-9,duration:.85},0)
    .to(car,{d:1.06,duration:1.69,ease:(t:number)=>Math.pow(t,1.62),
      onUpdate:()=>paint(car.d)},.06)
    .to(q('.ra-light'),{opacity:.48,yoyo:true,repeat:1,duration:.28},.05)
    .to(q('.ra-depth'),{'--blend':0,duration:1.05},1.15)
    .to(q('.ra-depth'),{yPercent:48.5,scaleX:el.clientWidth<.54*el.clientHeight?1.018:1.064,transformOrigin:'left top',duration:2.05,ease:'power2.inOut'},1.55)
    .to(q('.ra-evening'),{opacity:1,duration:2.15},1.50)
    .to(q('.wj-flower'),{opacity:1,duration:1.35},1.85)
    // Choreographed velvet entrance for Our Families.
    .fromTo(q('.fm-screen'),{'--m0':'-35%','--m1':'0%'},{'--m0':'100%','--m1':'135%',duration:2.20,ease:'sine.inOut'},1.95)
    .fromTo(q('.fm-heading'),
      {opacity:0,y:18,scale:.96,filter:'blur(6px)'},
      {opacity:1,y:0,scale:1,filter:'blur(0px)',duration:1.35,ease:'power2.out'},2.15)
    .fromTo(q('.fm-invitation span'),
      {opacity:0,y:12,filter:'blur(4px)'},
      {opacity:1,y:0,filter:'blur(0px)',stagger:.22,duration:1.05,ease:'power2.out'},2.65)
    .fromTo(labels[0],
      {opacity:0,y:8,letterSpacing:'.30em'},
      {opacity:1,y:0,letterSpacing:'.16em',duration:1.05,ease:'power2.out'},3.15)
    .fromTo(names[0],
      {opacity:0,clipPath:'inset(-22% 100% -22% -4%)'},
      {opacity:1,clipPath:'inset(-22% -4% -22% -4%)',duration:1.40,ease:'sine.inOut'},3.42)
    .fromTo(q('.fm-rule i'),
      {opacity:0,scale:0},
      {opacity:1,scale:1,duration:.75,ease:'power2.out'},3.92)
    .fromTo(q('.fm-rule'),
      {'--draw':0},
      {'--draw':1,duration:1.05,ease:'power2.out'},4.02)
    .fromTo(labels[1],
      {opacity:0,y:8,letterSpacing:'.30em'},
      {opacity:1,y:0,letterSpacing:'.16em',duration:1.05,ease:'power2.out'},4.10)
    .fromTo(names[1],
      {opacity:0,clipPath:'inset(-22% 100% -22% -4%)'},
      {opacity:1,clipPath:'inset(-22% -4% -22% -4%)',duration:1.40,ease:'sine.inOut'},4.38)

  // Soft feathered mist reveal between Families and the Lantern terrace.
  // The welcome component retains exclusive ownership of its own lamp, text and garden animation.
  const terrace=gsap.timeline({paused:true,defaults:{ease:'sine.inOut'}})
  terrace
    .to(q('.fm-row'),{opacity:0,y:-12,stagger:.09,duration:.85,immediateRender:false},0)
    .to(q('.wj-flower'),{opacity:0,duration:1.10,immediateRender:false},.20)
    .to(q('.ra-depth'),{yPercent:31,filter:'blur(5px)',duration:1.65,immediateRender:false},.20)
    .to(q('.wj-next'),{autoAlpha:1,duration:1.45},.30)
    .fromTo(q('.wj-next'),{'--t0':'-40%','--t1':'0%'},{'--t0':'100%','--t1':'140%',duration:1.90,ease:'sine.inOut'},.35)
    .fromTo(q('.wj-next'),{scale:1.045},{scale:1,duration:2.25},.30)
    .fromTo(q('.wj-focus'),{yPercent:13,scale:.62},{yPercent:0,scale:1,duration:1.80},.55)
    .fromTo(q('.wj-intro'),{opacity:0,y:12},{opacity:1,y:0,duration:.90},1.65)
    .fromTo(q('.wj-hint'),{opacity:0},{opacity:1,duration:.70},2.05)
  return [departure,terrace] as const
}
