import { useId, useLayoutEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { motion, useReducedMotion } from 'framer-motion'
import { coupleConfig, welcomeText } from '../../config/wedding'

export { welcomeText }
const assets = import.meta.env.BASE_URL + 'scenes/03-welcome/'
type Props = {
  first?: string
  second?: string
  onLight?: () => void
  onRevealed?: () => void
  onNext?: () => void
}
const pathLights = [
  [15.3,77.65],[14.5,78.55],[13.3,79.7],[11.7,81.5],[9.9,83.8],
  [25.3,77.9],[30.2,78.5],[35.1,79.15],[41.6,80.15],[48.5,81.25],
  [55.7,82.35],[63.5,83.4],[71.5,84.7],[81.7,86.25],[92.8,87.8]
]
function Logo() {
  return <span aria-hidden="true" className="lw-initials flex justify-center"><img className="lw-logo block w-auto max-w-none select-none pointer-events-none" src={import.meta.env.BASE_URL + 'branding/ak-logo.webp'} alt="" draggable={false}/></span>
}

export default function LanternWelcome({first=coupleConfig.first,second=coupleConfig.second,onLight,onRevealed,onNext}:Props) {
  const root = useRef<HTMLElement>(null)
  const note = useRef<HTMLDivElement>(null)
  const button = useRef<HTMLButtonElement>(null)
  const fired = useRef(false)
  const [lit,setLit] = useState(false)
  const [readable,setReadable] = useState(false)
  const reduce = useReducedMotion()
  const id = useId()
  const callbacks = useRef({onRevealed})
  callbacks.current.onRevealed = onRevealed
  const text = welcomeText

  useLayoutEffect(() => {
    if (!lit) return
    const el = root.current!
    const q = gsap.utils.selector(el)
    const ctx = gsap.context(() => {
      const tl = gsap.timeline()
      const finish = () => {
        if (!fired.current) {
          fired.current = true
          setReadable(true)
          callbacks.current.onRevealed?.()
        }
      }
      if (reduce || fired.current) {
        tl.set(q('.lw-before, .lw-hint'),{autoAlpha:0})
          .set(q('.lw-illumination, .lw-spark, .lw-row, .lw-sign'),{autoAlpha:1})
          .set(q('.lw-garden'),{scale:1,filter:'none'})
          .set(q('.lw-deck'),{xPercent:-28,yPercent:7.5,scale:.46})
          .call(finish)
        return
      }
      // The brass, bulb, rose and pool of light share a single local coordinate system.
      tl.to(q('.lw-before, .lw-hint'),{autoAlpha:0,duration:.43,ease:'sine.inOut'},0)
        .to(q('.lw-illumination'),{opacity:1,duration:.52,ease:'power2.out'},0)
        .fromTo(q('.lw-bloom'),{scale:.32},{scale:1.16,duration:.62,ease:'power2.out'},0)
        .to(q('.lw-bloom'),{scale:1,duration:.66,ease:'sine.inOut'},.62)
        .to(q('.lw-deck'),{scale:.46,xPercent:-28,yPercent:7.5,duration:2.16,ease:'power2.inOut'},.45)
        .to(q('.lw-garden'),{scale:1,filter:'blur(0px)',duration:2.35,ease:'power2.inOut'},.42)
        .to(q('.lw-spark'),{opacity:1,duration:.67,ease:'sine.out',stagger:.081},.84)
        .fromTo(q('.lw-row'),{opacity:0,y:12},{opacity:1,y:0,stagger:.22,duration:.8,ease:'power2.out'},1.56)
        .fromTo(q('.lw-sign'),{clipPath:'inset(0% 100% 0% 0%)',opacity:1},
          {clipPath:'inset(0% 0% 0% 0%)',duration:1.05,ease:'sine.inOut'},2.78)
        .call(finish)
    }, el)
    return () => ctx.revert()
  },[lit,reduce])

  // Transfer focus only when the control itself had focus, never on a later section.
  useLayoutEffect(() => {
    if (readable && button.current === document.activeElement) note.current?.focus({preventScroll:true})
  },[readable])

  return <section ref={root} className="lw-stage relative mx-auto w-full max-w-[620px] isolate overflow-hidden text-center text-[#fff0ce]"
      data-light={readable?'welcome':lit?'lighting':'waiting'} aria-label={text.heading}>
    <div className="lw-garden pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true">
      <img alt="" className="pointer-events-none block h-full w-full max-w-none select-none" src={assets+'garden.webp'} draggable={false}/>
      {pathLights.map(([x,y],i)=><i key={i} className="lw-spark absolute aspect-square w-[6%] -translate-x-1/2 -translate-y-1/2 opacity-0 mix-blend-screen"
        style={{left:x+'%',top:y+'%'}}/>)}
    </div>
    <img alt="" className="lw-spray pointer-events-none absolute -top-[0.6%] -right-[1.1%] z-[2] block w-[28%] max-w-none select-none" src={assets+'branch.webp'} draggable={false}/>

    <div className="lw-before absolute m-0 w-full text-[#ffefcb]" aria-hidden={lit}>
      <Logo/>
      <h2 className="wj-intro">{text.title.map(line=><span key={line} className="block">{line}</span>)}</h2>
    </div>

    <div className="wj-focus pointer-events-none absolute inset-0 origin-[50%_84%]" aria-hidden="true"><div className="lw-deck pointer-events-none absolute inset-0 h-full w-full origin-[50%_84%]">
      <img alt="" className="lw-stone pointer-events-none absolute top-[79.8%] -left-[80%] block h-[30%] w-[320%] max-w-none select-none brightness-75 saturate-[0.85]" src={assets+'terrace.webp'} draggable={false}/>
      <div className="lw-fixture absolute bottom-[16%] left-1/2 aspect-[1/2] -translate-x-1/2">
        <i className="lw-illumination lw-spill absolute -bottom-[8%] -left-[70%] h-[26%] w-[240%] opacity-0 mix-blend-screen"/>
        <i className="lw-shadow"/>
        <img className="lw-flower pointer-events-none absolute left-[90%] -bottom-[8%] block w-[61%] max-w-none select-none [filter:drop-shadow(1px_4px_3px_#1a0603ae)]" alt="" src={assets+'rose.webp'} draggable={false}/>
        <img alt="" className="lw-brass pointer-events-none absolute inset-0 block h-full w-full max-w-none select-none [filter:drop-shadow(0_2px_2px_#2d120983)]" src={assets+'brass.webp'} draggable={false}/>
        <span aria-hidden="true" className="lw-initials absolute left-0 top-[84.4%] flex w-full justify-center"><img className="lw-logo block max-w-none select-none pointer-events-none" src={import.meta.env.BASE_URL + 'branding/ak-logo.webp'} alt="" draggable={false}/></span>
        <div className="lw-illumination lw-light pointer-events-none absolute inset-0 h-full w-full opacity-0 mix-blend-screen">
          <i className="lw-bulb absolute top-[59%] left-[49.9%] block aspect-square w-[27%] -translate-x-1/2 -translate-y-1/2 rounded-full"/>
          <i className="lw-bloom absolute top-[59%] left-[49.9%] block aspect-square w-[156%] -translate-x-1/2 -translate-y-1/2 rounded-full"/>
          <i className="lw-glint absolute top-[59%] left-[49.9%] block h-[2.6%] w-[94%] -translate-x-1/2 -translate-y-1/2 rounded-full"/>
        </div>
      </div>
    </div>

    </div>
    <button ref={button} type="button" className="lw-touch absolute top-[32%] right-[18%] bottom-[2%] left-[18%] z-[4] m-0 block cursor-pointer border-0 bg-transparent p-0 text-[#ffedc9] touch-manipulation [-webkit-tap-highlight-color:transparent] focus-visible:rounded-[14px] focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-[#f8cf87]" aria-label={text.cue}
      aria-controls={id} aria-expanded={readable} aria-disabled={lit} tabIndex={lit?-1:0}
      onClick={() => { if (!lit) {setLit(true); onLight?.()} }}>
      <span className="wj-hint"><span className="lw-hint absolute left-0 w-full">
        <motion.svg aria-hidden="true" viewBox="0 0 40 21" fill="none" initial={false} className="block text-[#ffda96]"
          animate={reduce||lit?{y:0}:{y:[0,-4,0]}}
          transition={reduce||lit?{duration:0}:{duration:2.2,repeat:Infinity,ease:'easeInOut'}}>
          <path d="M2 20 20 2 38 20" stroke="currentColor" strokeWidth="2.25"/>
        </motion.svg>
        <span>{text.cue}</span>
      </span></span>
    </button>
    <div id={id} ref={note} className="lw-note absolute m-0 w-full text-[#ffefcb] outline-0" aria-hidden={!readable} tabIndex={-1}>
      <div data-date-copy="">
        <h2 className="lw-row opacity-0 tracking-normal">{text.heading}</h2>
        <div className="lw-divider lw-row flex items-center justify-center text-[#e7ac59] opacity-0" aria-hidden="true"><i className="rotate-45 bg-current"/></div>
        {text.message.map((verse,i)=><p key={i} className="lw-row opacity-0">{verse.map(line=>
          <span key={line} className="block">{line}{' '}</span>)}</p>)}
        <div className="lw-close lw-row opacity-0">{text.closing}</div>
        <div className="lw-sign opacity-0">{first} &amp; {second}</div>
      </div>
    </div>
    <button type="button" data-date-copy="" className="lw-next-cue absolute bottom-0 left-0 z-[5] flex h-[10.5%] w-full cursor-pointer flex-col items-center justify-center border-0 text-[#fff1d4] touch-manipulation [-webkit-tap-highlight-color:transparent] focus-visible:outline-1 focus-visible:-outline-offset-[6px] focus-visible:outline-[#f7da91]"
      aria-label="Continue to Save the Date" aria-hidden={!readable}
      tabIndex={readable?0:-1} onClick={()=>onNext?.()}>
      <span className="tracking-[-0.02em]">Save the Date</span>
      <svg viewBox="0 0 24 12" width="21" height="11" aria-hidden="true">
        <path d="M2 1.5 12 10 22 1.5" stroke="currentColor" strokeWidth="1.4" fill="none"/>
      </svg>
    </button>
  </section>
}
