import {ramp} from './assets'

type C = CanvasRenderingContext2D
const sin=Math.sin, cos=Math.cos, tau=Math.PI*2
const min=Math.min, max=Math.max
const mix=(a:number,b:number,p:number)=>a+(b-a)*p

// Exact right satin ribbon polygon traced in saloon.webp (1536 × 1024) coordinates.
const rightRibbon:[number,number][]=[
  [1089,495],[1101,520],[1109,540],[1117,560],[1124,580],
  [1131,600],[1137,620],[1143,640],[1149,660],[1155,680],
  [1161,700],[1168,732],
  [1229,732],[1219,700],[1212,680],[1205,660],[1198,640],
  [1191,620],[1183,600],[1175,580],[1167,560],[1159,540],
  [1150,520],[1139,495],
]

// Width is measured in the original 941-unit camera plane.
export function travel(driveT:number) {
  const u=max(0,driveT)
  const v=min(1,max(0,(u-3.14)/.88))
  const s=min(u,3.14)+.88*(v-v*v*v+.5*v*v*v*v)
  const metres=2.68*(.32*s+.57*s*s+.022*s*s*s)
  const worldWidth=1410/(1+metres/2.68)
  const zoom=1+.22*(1-ramp(.45,3.75,driveT))
  const w=worldWidth*zoom
  const x=211+270*ramp(72,780,w)+23*ramp(745,1720,w)
  const ground=(-414+.359*worldWidth+238*ramp(530,1220,worldWidth))*zoom
  return {metres,zoom,w,x,ground}
}

function bloom(ctx:C,x:number,y:number,rx:number,ry:number,color:string,amount:number) {
  if(amount<.002||ry<=0||rx<=0) return
  ctx.save()
  ctx.globalAlpha*=min(1,amount)
  ctx.translate(x,y)
  ctx.scale(rx,ry)
  const g=ctx.createRadialGradient(0,0,0,0,0,1)
  g.addColorStop(0,color)
  g.addColorStop(1,'transparent')
  ctx.fillStyle=g
  ctx.fillRect(-1,-1,2,2)
  ctx.restore()
}

function setting(ctx:C,scene:HTMLImageElement,H:number,zoom:number,shiftExtra=0) {
  const top=H-(1672-740)*zoom
  const shift=-941*(zoom-1)*.18+shiftExtra
  const sky=min(185,top*.55)
  if(top<=185){
    ctx.drawImage(scene,shift,H-1672*zoom,941*zoom,1672*zoom)
    return
  }
  ctx.drawImage(scene,0,0,941,185,0,0,941,sky+1)
  ctx.drawImage(scene,0,185,941,555,0,sky,941,top-sky+1)
  ctx.drawImage(scene,0,740,941,932,shift,top,941*zoom,932*zoom)
}

function hub(ctx:C,car:HTMLImageElement,x:number,y:number,rx:number,ry:number,angle:number) {
  ctx.save()
  ctx.translate(x,y)
  ctx.scale(rx,ry)
  ctx.beginPath()
  ctx.arc(0,0,1,0,tau)
  ctx.clip()
  ctx.rotate(angle)
  ctx.globalAlpha=.54
  ctx.drawImage(car,x-rx,y-ry,2*rx,2*ry,-1,-1,2,2)
  ctx.restore()
}

function lightTrack(ctx:C,x:number,y:number,width:number,t:number,seed:number) {
  const len=min(390,98+width*.39)
  const spread=min(103,9+width*.064)
  ctx.save()
  ctx.globalCompositeOperation='screen'
  bloom(ctx,x,y+len*.39,spread*1.9,len*.91,'#ed0e0b',.75)
  bloom(ctx,x,y+len*.37,spread*.72,len*.81,'#ff2416',.96)
  bloom(ctx,x,y+len*.31,spread*.28,len*.53,'#ff6851',.91)
  for(let i=0;i<36;i++){
    const d=i/36
    const grain=sin(35.17*(i+seed)+t*2.4)
    const r=spread*(.19+.29*grain*grain+.13*d)
    ctx.fillStyle=i%4?'#ff4927':'#ffb081'
    ctx.globalAlpha=(.20+.44*grain*grain)*(1-d*d)
    ctx.fillRect(x-r+grain*spread*.17,y+len*d,r*2,1+len*.008)
  }
  ctx.restore()
}

const waxHeart = new Path2D('M0 10.5C-4.5 6-14 0.5-12-6.5C-10.5-12-3.5-12 0-6C3.5-12 10.5-12 12-6.5C14 0.5 4.5 6 0 10.5Z')

// Crisp vector midnight-navy & gold envelope with crimson wax heart seal.
function drawSealedEnvelope(ctx:C,w:number,h:number,alpha:number) {
  if(alpha<=.01) return
  const hw=w/2, hh=h/2, r=w*.03
  ctx.save()
  ctx.globalAlpha*=alpha
  // Grounded shadow on the trunk paint
  ctx.save()
  ctx.fillStyle='rgba(24,10,8,0.34)'
  ctx.beginPath()
  ctx.roundRect(-hw+4,-hh+8,w,h,r)
  ctx.fill()
  ctx.restore()
  // Envelope body
  const body=ctx.createLinearGradient(-hw,-hh,hw,hh)
  body.addColorStop(0,'#171f3f')
  body.addColorStop(.5,'#111834')
  body.addColorStop(1,'#070c22')
  ctx.fillStyle=body
  ctx.beginPath()
  ctx.roundRect(-hw,-hh,w,h,r)
  ctx.fill()
  const foil=ctx.createLinearGradient(-hw,0,hw,0)
  foil.addColorStop(0,'#a85c1a')
  foil.addColorStop(.2,'#f6b854')
  foil.addColorStop(.45,'#ffe8ad')
  foil.addColorStop(.7,'#cf8428')
  foil.addColorStop(1,'#b56a1e')
  ctx.strokeStyle=foil
  ctx.lineWidth=max(1.2,w*.009)
  ctx.stroke()
  // Closed front V-flap
  const flap=ctx.createLinearGradient(-hw,-hh,hw,hh*.3)
  flap.addColorStop(0,'#262d4d')
  flap.addColorStop(.55,'#161d3a')
  flap.addColorStop(1,'#0b112a')
  ctx.fillStyle=flap
  ctx.beginPath()
  ctx.moveTo(-hw+2,-hh+2)
  ctx.lineTo(hw-2,-hh+2)
  ctx.quadraticCurveTo(w*.12,h*.09,0,h*.14)
  ctx.quadraticCurveTo(-w*.12,h*.09,-hw+2,-hh+2)
  ctx.closePath()
  ctx.fill()
  ctx.beginPath()
  ctx.moveTo(-hw+2,-hh+2)
  ctx.lineTo(0,h*.12)
  ctx.lineTo(hw-2,-hh+2)
  ctx.strokeStyle=foil
  ctx.lineWidth=max(1.4,w*.012)
  ctx.stroke()
  // Crimson wax heart seal at flap tip
  const sr=w*.115
  ctx.save()
  ctx.translate(0,h*.105)
  ctx.fillStyle='rgba(20,3,8,0.42)'
  ctx.beginPath(); ctx.arc(1,3,sr*1.04,0,tau); ctx.fill()
  const wax=ctx.createLinearGradient(-sr,-sr,sr,sr)
  wax.addColorStop(0,'#cf3250')
  wax.addColorStop(.45,'#9b0a25')
  wax.addColorStop(1,'#530519')
  ctx.fillStyle=wax
  ctx.beginPath(); ctx.arc(0,0,sr,0,tau); ctx.fill()
  ctx.strokeStyle=foil
  ctx.lineWidth=max(1,w*.008)
  ctx.beginPath(); ctx.arc(0,0,sr*.84,0,tau); ctx.stroke()
  ctx.scale(sr/22,sr/22)
  ctx.fillStyle=foil
  ctx.fill(waxHeart)
  ctx.restore()
  ctx.restore()
}

export function drive(
  ctx:C, scene:HTMLImageElement, car:HTMLImageElement, H:number, t:number, tucked:boolean
) {
  // Timeline split: tucked = Close-up Ribbon Tuck (0..1.55) → Pull-back & Drive (1.55..5.15)
  //                skip   = Clean driveway dissolve (0..0.55) → Drive (0.55..4.45)
  const driveStart = tucked ? 1.55 : .25
  const driveT = max(0, t - driveStart)
  const pull = tucked ? ramp(1.48, 2.75, t) : 1
  const far = travel(driveT)

  // Close-up framing puts the trunk, roses, taillight & ribbons front and center.
  const closeW = 1920
  const closeUnit = closeW / 1536
  const closeX = 512 - (1056 - 768) * closeUnit
  const closeY = H * .56 + (967 - 580) * closeUnit
  const closeZoom = 1.62

  const w = mix(closeW, far.w, pull)
  const unit = w / 1536
  const x = mix(closeX, far.x, pull)
  const y = mix(closeY, H + far.ground, pull)
  const zoom = mix(closeZoom, far.zoom, pull)
  const shiftExtra = mix(-145, 0, pull)
  const spin = far.metres / .365
  const bounce = 1.6 * sin(spin * 1.24) * ramp(.1, 1.2, driveT) * (1 - ramp(3.2, 4.3, driveT))

  setting(ctx, scene, H, zoom, shiftExtra)

  // Soft warm dusk vignette behind the close-up trunk so the car & roses pop like a film shot.
  if (pull < 1) {
    ctx.save()
    ctx.globalAlpha = (1 - pull) * .28
    ctx.fillStyle = '#09122e'
    ctx.fillRect(0, 0, 941, H)
    ctx.restore()
  }

  if (y < H + 135) {
    ctx.save()
    ctx.translate(x, y)
    ctx.scale(unit, -unit)
    for (let i = 0; i < 25; i++) {
      const j = i / 25
      ctx.globalAlpha = .19 * (1 - j)
      ctx.drawImage(car, 0, 934 - 31 * i, 1536, 35, -768 + 11 * sin(8 * i + t), 21 * i, 1536, 22)
    }
    ctx.restore()
    lightTrack(ctx, x - 89 * unit, y + 22 * unit, w, t, 1)
    lightTrack(ctx, x + 638 * unit, y + 7 * unit, w, t, 2)
  }

  ctx.save()
  ctx.translate(x, y)
  ctx.scale(unit, unit)
  ctx.translate(-768, -967)
  bloom(ctx, 778, 927, 866, 185, '#190c09', .87)
  bloom(ctx, 770, 943, 667, 86, '#0c0602', .92)
  bloom(ctx, 161, 805, 149, 39, '#1d0905', .91)
  bloom(ctx, 458, 965, 168, 33, '#100701', .97)
  bloom(ctx, 1256, 952, 142, 28, '#100701', .94)
  ctx.translate(0, bounce)
  ctx.drawImage(car, 0, 0)

  if (tucked) {
    // Envelope arcs down from the upper-left sky and tucks snugly behind the right satin ribbon.
    const settle = ramp(.30, 1.24, t)
    const ex = mix(895, 1062, settle)
    const ey = mix(285, 582, settle) - Math.sin(settle * Math.PI) * 32
    const erot = mix(-28, -13, settle) * Math.PI / 180
    const esc = mix(1.38, 1.0, settle)
    const envAlpha = ramp(.18, .44, t)
    ctx.save()
    ctx.translate(ex, ey)
    ctx.rotate(erot)
    ctx.scale(esc, esc)
    drawSealedEnvelope(ctx, 224, 138, envAlpha)
    ctx.restore()

    // Re-draw ONLY the right ivory satin ribbon over the envelope's right corner!
    if (settle > .18) {
      ctx.save()
      ctx.beginPath()
      ctx.moveTo(rightRibbon[0][0], rightRibbon[0][1])
      for (let i = 1; i < rightRibbon.length; i++) ctx.lineTo(rightRibbon[i][0], rightRibbon[i][1])
      ctx.closePath()
      ctx.clip()
      ctx.drawImage(car, 0, 0)
      ctx.restore()
    }
  }

  if (w > 245) {
    hub(ctx, car, 400, 764, 25.5, 94, -spin)
    hub(ctx, car, 113, 670, 12, 57, -spin)
  }
  ctx.globalCompositeOperation = 'screen'
  const glow = .70 + .24 * ramp(2.8, 4.3, driveT)
  for (const [tx, ty] of [[679, 611], [1407, 615]]) {
    bloom(ctx, tx, ty, 108, 119, '#ff1f0e', .54 * glow)
    bloom(ctx, tx, ty, 44, 48, '#ff5a22', .45 * glow)
  }
  const flash = ramp(.6, 1.4, driveT) * (1 - ramp(1.8, 2.4, driveT))
  bloom(ctx, 590 + 790 * ramp(.6, 2.4, driveT), 724, 85, 14, '#ffecb6', .69 * flash)
  ctx.restore()
}

const petal=new Path2D('M-28 -5 C-23 -20 -11 -16 -3 -12 Q8 -18 18 -12 C31 -6 20 14 3 20 Q-16 19 -28 -5 Z')
const lip=new Path2D('M-28 -5 Q-9 -6 -3 -12 Q10 -19 18 -12 Q8 -13 2 -6 Q-9 -1 -28 -5 Z')
export function petals(ctx:C,H:number,t:number,front:boolean) {
  if(t<.18 || t>4.4) return
  for(let i=0;i<22;i++){
    const near=i%4===1
    if(near!==front)continue
    const p=t-.24-(i%7)*.084
    if(p<0)continue
    const q=i*13.24, startX=510+458*cos(q)
    const x=startX-188*p+105*sin(q+p*3.8)
    const y=H*(.25+.285*sin(2.4*q)+.26*p+.21*p*p)-43*sin(p*4+i)
    const z=(near?1.71:.81)*(.79+.28*sin(i*9.5))*(1+.12*p)
    const opacity=ramp(0,.19,p)*(1-ramp(1.7,2.55,p))
    if(x< -100 || y>H+125 || opacity===0)continue
    ctx.save()
    ctx.translate(x,y)
    ctx.globalAlpha=opacity
    ctx.rotate(q+2.6*p+sin(p*3+i))
    ctx.scale(z,z*(.12+.94*Math.abs(sin(5*p+q))))
    const g=ctx.createLinearGradient(-5,-19,6,18)
    g.addColorStop(0,i%3?'#ff6474':'#ff8a9b')
    g.addColorStop(.46,i%3?'#c10831':'#d72d4a')
    g.addColorStop(1,'#7b0722')
    ctx.fillStyle=g
    ctx.fill(petal)
    ctx.fillStyle='#ff839775'
    ctx.fill(lip)
    ctx.restore()
  }
}
