// All coordinates live on the approved 468 × 832 photograph. The cut edges
// stay on this one plane throughout the move. No second pillar geometry.
const crown='M199 581 C199 574 200 570 203.8 567.5 Q202 561 207.5 558.5 Q206.8 552 213 552 Q214 545.5 220 547 Q222.6 542.5 228 545 C229.3 541.2 233.9 543.2 236 539.2 C238.1 543.2 242.7 541.2 244 545 Q249.4 542.5 252 547 Q258 545.5 259 552 Q265.2 552 264.5 558.5 Q270 561 268.2 567.5 C272 570 273 574 273 581'
const centre=new Path2D(crown+' V621 L272 623 V627 L270 631 V648 H202 V631 L200 627 V623 L199 621 Z')
const flanks=new Path2D(
  'M169 621 V579 Q169 574 171 571 L173 569 V562 Q173 560 175 560 V556 L178 556 Q178 553 181 553 Q184 553 183 557 Q187 557 185 561 V566 Q188 567 187 571 L189 575 V620 L188 625 H173 L174 623 Z '+
  'M283 620 V575 L285 571 Q284 567 287 566 V561 Q286 557 289 557 Q288 553 291 553 Q294 553 294 556 L297 556 V560 Q300 560 299 565 L299 569 L301 571 Q303 576 302 580 V620 L301 626 H285 Z')

// Bake only the lit stone surface, once, using native scale samples of
// the carved stone. No second dome or cutout is ever overlaid on the view.
function stoneSurface(stone:HTMLImageElement) {
  const tile=document.createElement('canvas')
  const density=8
  tile.width=168*density; tile.height=153*density
  const c=tile.getContext('2d')!
  c.scale(density,density)
  c.translate(-152,-507)
  c.imageSmoothingQuality='high'
  c.fillStyle='#351809'
  c.fillRect(152,507,168,153)
  // A frieze above the opening, then deeper reveals under its scalloped rim.
  c.save()
  c.beginPath();c.rect(152,507,168,68);c.clip()
  const a=.161
  c.drawImage(stone,236-561*a,542-706*a,1122*a,1402*a)
  c.lineJoin='round'
  for(const [width,colour] of [[4,'#1b0a03d6'],[3.4,'#81390d'],[2.94,'#481c04'],[1.63,'#301305']] as const){
    c.strokeStyle=colour;c.lineWidth=width;c.stroke(new Path2D(crown))
  }
  c.restore()

  function column(x:number,base:boolean) {
    c.save()
    c.translate(x,0)
    // Take bands from a single stone column. The shaft repeats lengthwise
    // at its native proportions, with no stretching of the fluting.
    function strip(sx:number,sy:number,sw:number,sh:number,top:number,ratio:number){
      c.drawImage(stone,sx,sy,sw,sh,-sw*ratio/2,top,sw*ratio,sh*ratio)
    }
    strip(168,795,175,121,565.5,.112)
    for(let i=0;i<3;i++)strip(197,917,118,177,578.6+16.25*i,.093)
    strip(176,1101,162,140,620.3,.092)
    if(base)strip(156,1230,202,170,632.7,.102)
    const tone=c.createLinearGradient(-6,0,6,0)
    tone.addColorStop(0,'#150800a8')
    tone.addColorStop(.4,'#31110026')
    tone.addColorStop(.75,'#35140024')
    tone.addColorStop(1,'#ffc26370')
    c.fillStyle=tone
    c.fillRect(-9,568,18,82)
    c.restore()
  }
  column(163,false)
  column(194,true)
  c.save();c.translate(472,0);c.scale(-1,1)
  column(163,false);column(194,true)
  c.restore()

  // Deepen shadow on the underside, retaining the narrow reflected light.
  c.strokeStyle='#ffd592a0';c.lineWidth=.43;c.stroke(centre)
  c.strokeStyle='#ffcd8d83';c.lineWidth=.32;c.stroke(flanks)
  c.fillStyle='rgba(34,15,7,.27)';c.fillRect(152,507,168,153)
  c.globalCompositeOperation='destination-in'
  const v=c.createLinearGradient(0,507,0,660)
  const u=c.createLinearGradient(152,0,320,0)
  for(const [p,b] of [[0,0],[.11,0],[.2,.9],[.30,1],[.76,1],[.95,.6],[1,0]])v.addColorStop(p,'rgba(0,0,0,'+b+')')
  for(const [p,b] of [[0,0],[.05,0],[.16,.68],[.22,1],[.78,1],[.84,.68],[.95,0],[1,0]])u.addColorStop(p,'rgba(0,0,0,'+b+')')
  c.fillStyle=v;c.fillRect(152,507,168,153)
  c.fillStyle=u;c.fillRect(152,507,168,153)
  // Leave the stone step, terrace and railings exactly as photographed.
  c.globalCompositeOperation='destination-out'
  c.fill(new Path2D('M152 622 H187 V647 H285 V622 H320 V660 H152 Z'))
  return tile
}

export function archRenderer(canvas:HTMLCanvasElement, image:HTMLImageElement, stone:HTMLImageElement) {
  const ctx=canvas.getContext('2d')!
  let detail:HTMLCanvasElement|undefined
  return {
    prepare(){
      if(!detail&&stone.naturalWidth)detail=stoneSurface(stone)
    },
    paint(x:number,y:number,scale:number,opening:number,light:number) {
      if(!image.naturalWidth)return
      ctx.setTransform(1,0,0,1,0,0)
      ctx.clearRect(0,0,canvas.width,canvas.height)
      ctx.save()
      ctx.setTransform(scale,0,0,scale,x,y)
      ctx.drawImage(image,0,0)
      if(detail&&light>0){
        ctx.globalAlpha=light
        ctx.drawImage(detail,152,507,168,153)
      }
      if(opening>0) {
        ctx.globalCompositeOperation='destination-out'
        ctx.globalAlpha=opening
        ctx.fill(centre)
        ctx.fill(flanks)
      }
      ctx.restore()
    },
    dispose(){
      if(detail){detail.width=detail.height=1;detail=undefined}
      canvas.width=canvas.height=1
    }
  }
}
