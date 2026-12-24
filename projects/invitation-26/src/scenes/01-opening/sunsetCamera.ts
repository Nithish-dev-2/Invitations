/**
 * All timing is in seconds from the tap. One clock controls the horizon,
 * the foreground and the existing hero. No page changes or image sequence.
 */
import { archRenderer } from './sunsetArch'
import { driveRig } from '../02-hero/drive'

const sat=(n:number)=>Math.min(1,Math.max(0,n))
function ease(a:number,b:number,sec:number){
  const x=sat((sec-a)/(b-a))
  return x*x*(3-2*x)
}
const lerp=(a:number,b:number,p:number)=>a+(b-a)*p
export const cameraLength=7.7

export function sunsetCamera(root:HTMLElement) {
  const find=<T extends HTMLElement=HTMLElement>(s:string)=>root.querySelector<T>(s)!
  const stage=find('.ra-hero')
  const palace=find('.ra-camera')
  const cover=find('.sp-view')
  const image=find<HTMLImageElement>('.sp-terrace')
  const canvas=find<HTMLCanvasElement>('.sp-sky')
  const arch=archRenderer(canvas,image,find<HTMLImageElement>('.sp-stone'))
  const panel=find('.sp-ui')
  const titleWrap=root.querySelector<HTMLElement>('.sp-title-wrap')
  const openWrap=root.querySelector<HTMLElement>('.sp-open-wrap')
  const controller=driveRig(stage)
  const car=stage.querySelector<HTMLElement>('.ra-arrive')!
  const sun=find('.ra-sun')
  const lamps=root.querySelectorAll<HTMLElement>('.ra-light')
  const titleGlow=root.querySelector<HTMLElement>('.ra-title-glow')
  const names=root.querySelectorAll<HTMLElement>('.ra-name')
  const weds=find('.ra-weds')
  const wedsWord=root.querySelector<HTMLElement>('.ra-weds-word')
  const rules=root.querySelectorAll<HTMLElement>('.ra-rule')


  // Small overscan for the left pan. The horizon uses only the tree
  // edge of the palace plate. Keep the actual sun outside this margin.
  const far=find<HTMLImageElement>('.ra-palace')
  const extension=document.createElement('canvas')
  extension.width=340;extension.height=1672
  extension.style.cssText='position:absolute;right:98.8%;top:0;width:36.2%;height:100%;transform:scaleX(-1);pointer-events:none;mask-image:linear-gradient(to right,transparent,#000 1.95%)'
  const ec=extension.getContext('2d')!
  function extend(){
    if(!far.naturalWidth) return
    for(let y=0;y<1672;y++){
      const size=143-112*ease(832,958,y)*(1-ease(1025,1063,y))
      const span=size*2
      ec.drawImage(far,0,y,size,1,0,y,span,1)
      ec.save()
      ec.translate(span*2,0);ec.scale(-1,1)
      ec.drawImage(far,0,y,size,1,0,y,span+1,1)
      ec.restore()
      if(span*2<340)ec.drawImage(far,0,y,size,1,span*2-1,y,341-span*2,1)
    }
  }
  extend()
  far.addEventListener('load',extend)
  palace.appendChild(extension)
  let w=0,h=0,sec=0,dpr=1,ph=0,pw=0,px=0
  function resize(){
    w=cover.clientWidth;h=cover.clientHeight
    if(w<1||h<1) return
    dpr=Math.min(2.5,window.devicePixelRatio||1,1100/w,2200/h)
    const width=Math.round(w*dpr),height=Math.round(h*dpr)
    if(canvas.width!==width)canvas.width=width
    if(canvas.height!==height)canvas.height=height
    // Read the untransformed CSS dimensions even when a toolbar moves mid-flight.
    const css=getComputedStyle(palace)
    pw=parseFloat(css.width);ph=parseFloat(css.height);px=parseFloat(css.left)
    paint(sec)
  }
  function paint(s:number){
    sec=s
    if(!w||!h)return
    const f=(a:number,b:number)=>ease(a,b,s)
    const passing=s<4.95
    if(passing) {
      // Uniform pinhole projection. At rest this equals object-fit: cover,
      // object-position: 50% 84%. The aperture shares the photograph's CTM.
      const unit=Math.max(w/468,h/832)
      const u=Math.max(0,s-.06)
      const travel=u<.84?u*u/1.68:u-.42
      const zoom=Math.exp(.578*travel)
      const k=unit*zoom
      const cx=lerp(w/2+2*unit,w/2,f(.25,2.18))
      const cy=lerp((h-832*unit)*.84+601*unit,h*.621,f(.58,4.12))
      const x=cx-236*k,y=cy-601*k

      // A far plane moves more slowly than the pavilion. Track the one
      // existing sun until the view through the arch is fully established.
      const pan=f(1.24,4.68)
      const aim=f(.97,3.92)
      const dx=lerp(cx,px+pw*.066,pan)
      const dy=lerp(cy-3.5*Math.min(k,unit*1.56),h-ph*(1-.590),aim)
      const farZ=1-.069*(1-f(.3,3.87))
      const left=dx-pw*.066*farZ
      const top=dy-ph*.590*farZ
      palace.style.transformOrigin='0 0'
      palace.style.transform='translate3d('+(left-px)+'px,'+(top-h+ph)+'px,0) scale('+farZ+')'
      arch.paint(x*dpr,y*dpr,k*dpr,f(.22,1.22),.86*f(1.4,3.6))
    }else{
      palace.style.transform='none'
    }
    sun.style.visibility=passing?'hidden':'visible'
    cover.style.visibility=passing?'visible':'hidden'
    const btnOut=f(.00,.34)
    const titleOut=f(.04,.58)
    if(openWrap){
      openWrap.style.opacity=btnOut?String(1-btnOut):''
      openWrap.style.transform=btnOut?'translate3d(0,'+(16*btnOut)+'px,0) scale('+(1-.06*btnOut)+')':''
    }
    if(titleWrap){
      titleWrap.style.opacity=titleOut?String(1-titleOut):''
      titleWrap.style.transform=titleOut?'translate3d(0,'+(-4.8*titleOut)+'%,0) scale('+(1+.045*titleOut)+')':''
      titleWrap.style.filter=titleOut&&titleOut<1?'blur('+(7*titleOut).toFixed(2)+'px)':''
    }
    if(!openWrap&&!titleWrap){
      const fade=f(.00,.40)
      panel.style.opacity=String(1-fade)
      panel.style.transform='translateY('+(-1.6*fade)+'%)'
    }
    // The distance, wheel rotation and contact patch are shared with Families.
    const q=f(3.59,7.04)
    // Keep the advancing car outside the opening until the pillars pass.
    car.style.visibility=s<3.70?'hidden':'visible'
    controller(-1.19*(1-q))
    const flash=.72*f(4.40,5.62)*(1-f(5.62,6.89))
    lamps.forEach(n=>{n.style.opacity=String(flash)})
    const glow=f(5.22,6.55)
    if(titleGlow) titleGlow.style.opacity=glow>=1?'':String(glow)
    names.forEach((el,i)=>{
      const start=5.28+i*.86
      const p=f(start,start+1.36)
      const wipe=f(start,start+1.24)
      el.style.opacity=String(p)
      if(p>=1){
        el.style.transform=''
        el.style.filter=''
        el.style.clipPath=''
        el.style.textShadow=''
      }else{
        const right=((1-wipe)*116-14).toFixed(2)
        const halo=(1-p)
        el.style.transform='translate3d(0,'+(halo*14).toFixed(2)+'%,0) scale('+(1.045-.045*p).toFixed(4)+')'
        el.style.filter='blur('+(halo*8.5).toFixed(2)+'px)'
        el.style.clipPath='inset(-34% '+right+'% -34% -14%)'
        el.style.textShadow='0 0 '+(halo*28).toFixed(1)+'px rgba(255,222,146,'+(0.62*halo).toFixed(3)+'), 0 .02em .16em #1c182f5c'
      }
    })
    const wedsP=f(5.82,6.84)
    weds.style.opacity=wedsP>=1?'':String(wedsP)
    if(wedsP>=1){
      weds.style.transform=''
      weds.style.filter=''
    }else{
      weds.style.transform='translate3d(0,'+((1-wedsP)*10).toFixed(2)+'px,0) scale('+(0.93+.07*wedsP).toFixed(4)+')'
      weds.style.filter='blur('+((1-wedsP)*4.2).toFixed(2)+'px)'
    }
    if(wedsWord){
      wedsWord.style.setProperty('--ls',wedsP>=1?'':(0.45+(1-wedsP)*0.28).toFixed(3)+'em')
    }
    const pr=f(5.96,7.04)
    rules.forEach(r=>{
      r.style.transform=pr>=1?'':'scaleX('+pr.toFixed(4)+')'
      r.style.opacity=pr>=1?'':String(pr)
    })
  }
  const observer=new ResizeObserver(resize)
  observer.observe(stage)
  resize()
  return {paint,resize,prepare:arch.prepare,dispose(){
    arch.dispose()
    observer.disconnect();far.removeEventListener('load',extend);extension.remove()
    palace.style.removeProperty('transform')
    palace.style.removeProperty('transform-origin')
    sun.style.removeProperty('visibility')
    if(titleGlow) titleGlow.style.removeProperty('opacity')
    names.forEach(el=>{
      el.style.removeProperty('opacity'); el.style.removeProperty('transform')
      el.style.removeProperty('filter'); el.style.removeProperty('clip-path')
      el.style.removeProperty('text-shadow')
    })
    weds.style.removeProperty('opacity'); weds.style.removeProperty('transform'); weds.style.removeProperty('filter')
    if(wedsWord) wedsWord.style.removeProperty('--ls')
    rules.forEach(r=>{r.style.removeProperty('opacity'); r.style.removeProperty('transform')})
  }}
}
