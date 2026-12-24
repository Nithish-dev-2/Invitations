import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { useInView } from 'framer-motion'
import { gsap } from 'gsap'

const query = '(prefers-reduced-motion: reduce)'

export function useEntrance() {
  const root = useRef<HTMLDivElement>(null)
  const timeline = useRef<gsap.core.Timeline | null>(null)
  const [ready, setReady] = useState(false)
  const [visible, setVisible] = useState(!document.hidden)
  const [reduced, setReduced] = useState(() => window.matchMedia(query).matches)
  const inView = useInView(root, {amount: .16})
  useEffect(() => {
    let alive = true
    const preference = window.matchMedia(query)
    const update = () => setReduced(preference.matches)
    const visibility = () => setVisible(!document.hidden)
    preference.addEventListener('change', update)
    document.addEventListener('visibilitychange', visibility)
    const art = [...root.current!.querySelectorAll('img')].map(img => img.decode())
    Promise.allSettled([...art,document.fonts.load('400 42px "KK Calligraphy"'),
      ...[400,500,600].map(w => document.fonts.load(w+' 18px "KK Serif"'))])
      .then(() => { if (alive) setReady(true) })
    return () => {
      alive = false
      preference.removeEventListener('change', update)
      document.removeEventListener('visibilitychange', visibility)
    }
  }, [])
  useLayoutEffect(() => {
    if (reduced) return
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({paused:true,defaults:{ease:'power3.out'}})
      timeline.current = tl
      tl.fromTo('.kr-wash',{opacity:.68},{opacity:0,duration:1.2})
        .fromTo('.kr-spark',{opacity:0,scale:.2,rotation:-40},
          {opacity:1,scale:1,rotation:15,stagger:.16,repeat:1,yoyo:true,duration:.52,ease:'sine.inOut'},.08)
        .fromTo('.kr-title',{opacity:0,clipPath:'inset(-40% 100% -50% 0)'},
          {opacity:1,clipPath:'inset(-40% 0% -50% 0)',duration:1.1,ease:'power2.inOut'},.08)
        .fromTo('.kr-mark',{clipPath:'inset(0 50% 0 50%)',opacity:0},
          {clipPath:'inset(0 0% 0 0%)',opacity:1,duration:.8},.77)
        .fromTo('.kr-block',{y:12,opacity:0},{y:0,opacity:1,duration:.64,stagger:.13},.84)
        .fromTo('.kr-send-area',{y:8,opacity:0},{y:0,opacity:1,duration:.55},1.48)
        .fromTo('.kr-sheen',{xPercent:-110,opacity:0},
          {xPercent:110,opacity:1,duration:.99,ease:'sine.inOut'},1.98)
    }, root)
    return () => {timeline.current=null;ctx.revert()}
  },[reduced])
  useLayoutEffect(() => {
    timeline.current?.paused(!ready || !visible || !inView)
  }, [ready,visible,inView,reduced])

  // An early tap or a keyboard user should never have to wait for an entrance.
  function finish() {
    const tl = timeline.current
    if (tl && tl.progress() < 1) tl.progress(1).pause()
  }
  return {root,ready,reduced,finish}
}
