import {eveningStops as stops} from '../../config/wedding'

const mix=(a:number,b:number,t:number)=>a+(b-a)*t
const unit=(t:number)=>Math.max(0,Math.min(1,t))
export function ease(t:number,start:number,end:number){
  const u=unit((t-start)/(end-start))
  return u*u*(3-2*u)
}
export const centre=(i:number)=>.14+i*.18
export const lag=[.18,.09,0,.09,.18]
export const pop=(s:number,i:number)=>ease(s,1.54+lag[i],1.86+lag[i])
export const swatchY=(s:number)=>mix(.682,.811,ease(s,2.65,3.58))

// The garden wire follows the photographed festoon. Both transitions use
// the same five lamp positions. Everything works in viewport fractions.
const garden=(x:number)=>.547+.122*x-.163*x*x
const entry=(x:number)=>.76+.04*x-.17*x*x
const crown=(x:number)=>.1+.228*x-.206*x*x
const loft=[.232,.264,.285,.264,.232]

export function prepareLights(layer:HTMLCanvasElement,bulb:HTMLImageElement) {
  const ctx=layer.getContext('2d')!
  let w=0,h=0,k=1
  function size(){
    w=layer.clientWidth;h=layer.clientHeight
    k=Math.min(w/390,h/680)
    const dpr=Math.min(2.25,window.devicePixelRatio || 1)
    layer.width=Math.round(w*dpr);layer.height=Math.round(h*dpr)
    ctx.setTransform(dpr,0,0,dpr,0,0)
  }
  function halo(x:number,y:number,r:number,a:number){
    if(a<=0 || r<=0)return
    ctx.save()
    ctx.globalAlpha*=unit(a)
    ctx.globalCompositeOperation='lighter'
    const g=ctx.createRadialGradient(x,y,0,x,y,r)
    g.addColorStop(0,'#fff9d5');g.addColorStop(.19,'#ffcb70aa')
    g.addColorStop(.49,'#ff943c40');g.addColorStop(1,'#ff963100')
    ctx.fillStyle=g;ctx.fillRect(x-r,y-r,2*r,2*r)
    ctx.restore()
  }
  function glint(x:number,y:number,r:number,a:number){
    halo(x,y,3.7*r,a*.57)
    ctx.save()
    ctx.translate(x,y);ctx.rotate(.14);ctx.globalAlpha*=unit(a)
    ctx.fillStyle='#fffce0'
    for(let n=0;n<8;n++){
      ctx.rotate(Math.PI*.25)
      ctx.beginPath();ctx.moveTo(-r*.095,0);ctx.lineTo(0,r*(n%2?1:.52))
      ctx.lineTo(r*.095,0);ctx.fill()
    }
    ctx.restore()
  }
  function lamp(x:number,y:number,r:number,power:number){
    halo(x,y,r*3.7,.63*power)
    if(bulb.complete && bulb.naturalWidth){
      ctx.drawImage(bulb,x-r*1.14,y-2.47*r,2.28*r,3.56*r)
    }else{
      ctx.fillStyle='#ffe092';ctx.beginPath();ctx.arc(x,y,r,0,2*Math.PI);ctx.fill()
    }
    halo(x,y,r*1.56,.58*power)
  }
  function wire(fn:(x:number)=>number){
    ctx.beginPath()
    for(let i=0;i<=90;i++){
      ctx.lineTo((i/90)*w,fn(i/90)*h)
    }
    ctx.strokeStyle='#573617';ctx.lineWidth=1.9*k;ctx.stroke()
    ctx.strokeStyle='#f8c878';ctx.lineWidth=.76*k;ctx.stroke()
  }
  function approach(t:number){
    const lift=ease(t,.22,.88), settle=ease(t,1.53,2.48)
    const fade=ease(t,.25,.56)*(1-ease(t,2.09,2.53))
    const y=(x:number)=>mix(mix(1.12,entry(x),lift),garden(x),settle)
    ctx.save();ctx.globalAlpha=fade
    wire(y)
    for(let n=0;n<11;n++){
      const x=.05+n*.09, reach=ease(t,.61+(10-n)*.054,.8+(10-n)*.054)
      ctx.globalAlpha=fade*(.26+reach*.74)
      lamp(x*w,y(x)*h+11*k,5.6*k,reach*1.12)
    }
    ctx.restore()
    // Catch a spark at the diamond. It travels to the right edge, then
    // ignites the bulbs along the wire in a single chasing wave.
    const u=ease(t,.12,.79),v=ease(t,.77,1.35)
    const x=mix(.511,.95,u)-.9*v
    const yy=mix(.483,y(x)+.013,u)-Math.sin(u*Math.PI)*.05
    glint(x*w,yy*h,k*mix(21,11,u),ease(t,0,.15)*(1-ease(t,1.22,1.49)))
  }
  function descend(s:number){
    const up=ease(s,.06,1.02), away=ease(s,2.62,3.39)
    const fade=ease(s,.04,.27)*(1-ease(s,2.69,3.33))
    const y=(x:number)=>mix(garden(x),crown(x),up)-.37*away
    ctx.save();ctx.globalAlpha=fade
    wire(y)
    for(let i=0;i<5;i++){
      const nx=centre(i),x=nx*w,top=y(nx)*h
      const cy=top+mix(11*k,(loft[i]-crown(nx))*h,up)
      const radius=mix(5.7,14.2,up)*k
      const angle=.048*Math.sin(s*6+i*1.55)*up*(1-ease(s,1,1.88))
      const dx=Math.sin(angle)*(cy-top)
      ctx.strokeStyle='#fdcf7c';ctx.lineWidth=1.03*k
      ctx.beginPath();ctx.moveTo(x,top);ctx.lineTo(x+dx,cy-radius*2);ctx.stroke()
      lamp(x+dx,cy,radius,1+.08*Math.sin(i+s*5))
      const time=s-lag[i],launch=ease(time,.91,1.76)
      const tail=ease(time,2.31,2.77)
      if(launch<=tail)continue
      const point=(u:number)=>[
        x+Math.sin(2*Math.PI*u)*(.049-i*.004)*w+dx*(1-u),
        mix(cy+radius*1.65,.682*h,u)
      ]
      ctx.save()
      ctx.fillStyle='#ffdc87';ctx.shadowColor='#ffb349';ctx.shadowBlur=3*k
      for(let j=0;j<=38;j++){
        const u=j/38
        if(u<tail || u>launch || u>.96)continue
        const [px,py]=point(u)
        ctx.globalAlpha=fade*(.52+.38*Math.sin(j*.58-time*6)**2)
        ctx.beginPath();ctx.arc(px,py,1.36*k,0,Math.PI*2);ctx.fill()
      }
      ctx.restore()
      const [gx,gy]=point(launch)
      glint(gx,gy,9*k,(1-ease(time,1.70,1.95)))
      halo(x,.682*h,42*k,Math.sin(Math.PI*pop(s,i))*.81)
    }
    ctx.restore()
  }
  return {
    size,
    draw(t:number) {
      ctx.clearRect(0,0,w,h)
      if(t>0 && t<2.55) approach(t)
      const s=t-stops[1]
      if(s>0 && s<3.43) descend(s)
    }
  }
}
