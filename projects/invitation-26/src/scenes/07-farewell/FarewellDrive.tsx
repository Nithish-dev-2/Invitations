import {useLayoutEffect, useRef, type ReactNode} from 'react'
import {gsap} from 'gsap'
import {useReducedMotion} from 'framer-motion'
import {loadPlate, ramp} from './assets'
import {drive, petals} from './drive'
import {farewellCopy} from '../../config/wedding'

export {farewellCopy}
export const driveDuration=5.20
type Props = {
  children:ReactNode
  active:boolean
  tucked?:boolean
  guestName?:string|null
  copy?:typeof farewellCopy
  onSettled?:(onThankYou:boolean)=>void
}
type Controller={play:(end:boolean,reduce:boolean)=>void}

// The previous scene and Thank You share ONE viewport with no silk/saree wipe.
// When tucked=true (wish sent), plays Close-up Ribbon Tuck → Pull-back Drive → Thank You.
// When tucked=false (skipped), dissolves cleanly to the sunset driveway → Thank You.
export default function FarewellDrive({children,active,tucked=false,guestName,copy=farewellCopy,onSettled}:Props) {
  const reduce=useReducedMotion()
  const host=useRef<HTMLElement>(null)
  const controller=useRef<Controller|null>(null)
  const latest=useRef({active,tucked,onSettled,reduce})
  useLayoutEffect(()=>{
    latest.current={active,tucked,onSettled,reduce}
    controller.current?.play(active,!!reduce)
  },[active,tucked,reduce,onSettled])

  useLayoutEffect(()=>{
    const node=host.current!
    let disposed=false
    const layers=node.querySelectorAll<HTMLCanvasElement>(':scope > canvas')
    const [world,near]=Array.from(layers)
    const ctx=world.getContext('2d')!
    const fg=near.getContext('2d')!
    const prior=node.querySelector<HTMLElement>(':scope > .fd-prior')!
    const message=node.querySelector<HTMLElement>(':scope > .fd-note')!
    const rows=Array.from(message.children) as HTMLElement[]
    const clock={time:0}
    let timeline:gsap.core.Timeline|undefined
    let observer:ResizeObserver|undefined
    let destination:boolean|undefined
    let art:HTMLImageElement[]=[]
    let W=0,H=0
    const paint=()=>{
      const t=clock.time
      if(!W || !H)return
      const isTucked=latest.current.tucked
      // Smooth photographic crossfade (no saree/silk sweep!).
      const fadeIn=ramp(0,.52,t)
      prior.style.visibility=fadeIn>=1?'hidden':'visible'
      prior.style.opacity=t===0?'1':String(1-fadeIn)
      prior.style.transform='none'
      ctx.clearRect(0,0,W,H)
      fg.clearRect(0,0,W,H)
      if(fadeIn>0 && art.length===2) {
        ctx.save()
        ctx.globalAlpha=fadeIn
        drive(ctx,art[0],art[1],H,t,isTucked)
        ctx.restore()
      }
      if(t>0 && t<4.4) {
        petals(ctx,H,t,false)
        petals(fg,H,t,true)
      }
      const offset=isTucked?.65:0
      const stages=[
        [2.25+offset,3.20+offset],
        [2.58+offset,3.30+offset],
        [2.80+offset,3.68+offset],
        [3.18+offset,3.88+offset],
        [3.42+offset,4.28+offset],
      ]
      for(let i=0;i<rows.length;i++) {
        const el=rows[i], progress=ramp(stages[i][0],stages[i][1],t)
        el.style.opacity=String(progress)
        el.style.transform='translate3d(0,'+((1-progress)*(i===0?16:10))+'px,0)'
        if(i===1) el.style.transform='scaleX('+progress+')'
        if(i===4) el.style.clipPath=progress>=1?'none':'inset(-22% '+(100-progress*100)+'% -22% -4%)'
      }
    }
    const resize=()=>{
      const w=node.clientWidth,h=node.clientHeight
      if(!w || !h)return
      W=941
      H=W*h/w
      const density=Math.min(devicePixelRatio||1,3,1152/w,2432/h)
      const pw=Math.round(w*density), ph=Math.round(h*density)
      for(const c of [world,near]){
        if(c.width!==pw)c.width=pw
        if(c.height!==ph)c.height=ph
      }
      for(const c of [ctx,fg]) {
        c.setTransform(pw/W,0,0,ph/H,0,0)
        c.imageSmoothingEnabled=true
        c.imageSmoothingQuality='high'
      }
      paint()
    }
    const mark=(end:boolean)=>{
      node.dataset.state=end?'thank-you':'dress-code'
      latest.current.onSettled?.(end)
    }
    const play:Controller['play']=(end,reduceNow)=>{
      const tl=timeline!
      if(reduceNow || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        const target=end?driveDuration:0
        if(destination===end && tl.time()===target)return
        const initial=destination===undefined && !end
        destination=end
        tl.pause(target,true)
        clock.time=target
        paint()
        if(initial)node.dataset.state='dress-code'
        else mark(end)
        return
      }
      if(destination===end)return
      destination=end
      if(!end && tl.time()===0){node.dataset.state='dress-code';return}
      node.dataset.state='playing'
      if(end)tl.timeScale(1).play()
      else tl.timeScale(1.8).reverse()
    }
    async function setup(){
      try{
        const [street,vehicle]=await Promise.all([
          loadPlate('driveway'),loadPlate('saloon'),
          document.fonts.load('36px Chandia').catch(()=>[]),
          document.fonts.load('500 18px FDBook').catch(()=>[]),
        ])
        if(disposed)return
        art=[street,vehicle]
        resize()
        observer=new ResizeObserver(resize)
        observer.observe(node)
        timeline=gsap.timeline({paused:true,onComplete:()=>mark(true),onReverseComplete:()=>mark(false)})
          .to(clock,{time:driveDuration,duration:driveDuration,ease:'none',onUpdate:paint})
        controller.current={play}
        const l=latest.current
        play(l.active,!!l.reduce)
        node.dataset.ready='true'
      }catch(err){
        if(disposed)return
        console.warn('The farewell artwork could not be loaded.',err)
        const fallback=(end:boolean)=>{
          if(destination===end)return
          destination=end
          node.classList.toggle('fd-unavailable',end)
          mark(end)
        }
        controller.current={play:fallback}
        fallback(latest.current.active)
        node.dataset.ready='fallback'
      }
    }
    void setup()
    return ()=>{
      disposed=true
      controller.current=null
      observer?.disconnect()
      timeline?.kill()
    }
  },[])

  return <section ref={host} className="fd-stage mx-auto isolate overflow-hidden text-[#fff0cc]" data-farewell="">
    <div className="fd-prior absolute inset-0 z-0 block h-full w-full" inert={active} aria-hidden={active}>{children}</div>
    <canvas className="fd-layer pointer-events-none absolute inset-0 z-[1] block h-full w-full" aria-hidden="true"/>
    <canvas className="fd-layer pointer-events-none absolute inset-0 z-[1] block h-full w-full" aria-hidden="true"/>
    <footer className="fd-note pointer-events-none absolute inset-0 z-[2] box-border flex flex-col items-center justify-start text-center text-[#ffefcc]" aria-hidden={!active}>
      <h2 className="w-full flex-none whitespace-nowrap tracking-normal opacity-0">{copy.heading}</h2>
      <div className="fd-gold flex w-full flex-none items-center justify-center opacity-0" aria-hidden="true"><i/></div>
      <p className="fd-message w-full flex-none tracking-normal text-balance opacity-0">{guestName ? <>
        <span className="inline"><bdi>{guestName}</bdi>, we’ll carry your words with us. </span>
        {copy.lines.slice(1).map((line,i)=><span key={i} className="inline">{line} </span>)}
      </> : copy.lines.map((line,i)=><span key={i} className="inline">{line} </span>)}</p>
      <p className="fd-closing w-full flex-none tracking-normal opacity-0">{copy.closing}</p>
      <p className="fd-signature box-border w-full flex-none whitespace-nowrap tracking-normal opacity-0">{copy.names}</p>
    </footer>
  </section>
}
