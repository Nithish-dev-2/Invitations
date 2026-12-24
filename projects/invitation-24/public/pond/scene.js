/* Karthik & Ananya • Reverse Welcome transition.
   Canvas artwork in CSS pixels. The browser adapter sets real HTML over the artwork.
   Pass time in ms. No external services or animation library. */
(function (root) {
  'use strict';
  const clamp=x=>Math.min(1,Math.max(0,x));
  const ramp=(a,b,x)=>clamp((x-a)/(b-a));
  const ease=u=>u*u*(3-2*u);
  const step=(a,b,x)=>ease(ramp(a,b,x));
  const mix=(a,b,u)=>a+(b-a)*u;
  const palette={ink:'#0b301f',gold:'#cb8b22'};
  const names=['mandap.webp','doorway.webp','temple-pond.webp','lettering.webp','lotus.svg','flourish.svg'];
  const message=['The next time we climb','these steps, we hope','you’ll be there with us.','WITH LOVE'];
  const duration=4090;

  // All the distances below are in the coordinate space of the 887 × 1774 pond.
  // Looking through the opening in the close-up, the mandap is a deeper plane.
  const pin={x:446.5,y:1156};
  const opening={x:315,y:609,w:253,h:599};
  const nearScaleX=47/opening.w, nearScaleY=104/opening.h;
  function project(w,h,t){
    const p=step(180,2080,t), z=Math.exp(Math.log(23.2)*(1-p));
    const travel=step(940,2070,t);
    const ow=Math.max(w,h/2);
    const px=w/2+travel*ow*(pin.x/887-.5);
    const py=Math.max(h*(.5+travel*(pin.y/1774-.5)),h-(1774-pin.y)*h*z/1774);
    const sx=ow*z/887,sy=h*z/1774;
    const plane=(x,y,sw,sh)=>[px-x*sw,py-y*sh,887*sw,1774*sh];
    const wide=plane(pin.x,pin.y,sx,sy);
    const close=plane(opening.x+opening.w/2,opening.y+opening.h/2,sx*nearScaleX,sy*nearScaleY);
    const gate=[px-47*sx/2,py-104*sy/2,47*sx,104*sy];
    const detail=step(6.25,9.2,z);
    const inner=1-step(730,1030,t);
    const far=1/(1+3.9*Math.max(0,1/z-1/16));
    return {p,z,px,py,wide,close,gate,detail,inner,far,ui:1-step(0,260,t)};
  }
  function venue(w,h) {
    const vw=Math.max(w,899*h/1750);
    return [Math.min(0,w-vw*.864),0,vw,vw*1750/899];
  }
  // Intersect the plane with the visible frustum before drawing it. This prevents
  // a very large intermediate texture while passing the inner stone jambs.
  function plane(c,img,r,w,h) {
    const [x,y,rw,rh]=r,ax=Math.max(x,0),ay=Math.max(y,0),bx=Math.min(x+rw,w),by=Math.min(y+rh,h);
    if(bx<=ax||by<=ay)return;
    const sw=img.naturalWidth||img.width,sh=img.naturalHeight||img.height;
    c.drawImage(img,(ax-x)*sw/rw,(ay-y)*sh/rh,(bx-ax)*sw/rw,(by-ay)*sh/rh,ax,ay,bx-ax,by-ay);
  }
  function environment(c,imgs,w,h,t) {
    const [garden,near,pond]=imgs;
    const P=project(w,h,t),[x,y,a,b]=P.gate;
    c.save();
    if(P.detail<1)plane(c,pond,P.wide,w,h);
    if(P.detail>0){c.globalAlpha=P.detail;plane(c,near,P.close,w,h);c.globalAlpha=1;}
    if(P.inner>0){
      c.save();
      c.beginPath();c.rect(x,y,a,b);c.clip();
      const [l,top,gw,gh]=venue(w,h);
      // The inner garden is farther from the camera and recedes more slowly.
      const f=P.far,dx=P.px+(l-w/2)*f,dy=P.py+(top-h/2)*f;
      c.globalAlpha=P.inner;
      plane(c,garden,[dx,dy,gw*f,gh*f],w,h);
      const shadow=step(290,850,t)*P.inner;
      if(shadow>0) {
        c.globalAlpha=shadow;
        const shade=c.createLinearGradient(x,0,x+a,0);
        shade.addColorStop(0,'#291304ee');shade.addColorStop(.105,'#632f0835');
        shade.addColorStop(.5,'#733e0809');shade.addColorStop(.895,'#632f0835');shade.addColorStop(1,'#291304ee');
        c.fillStyle=shade;c.fillRect(x,y,a,b);
        const vertical=c.createLinearGradient(0,y,0,y+b);
        vertical.addColorStop(0,'#351806c7');vertical.addColorStop(.09,'#35180600');
        vertical.addColorStop(.90,'#35180600');vertical.addColorStop(1,'#351806a0');
        c.fillStyle=vertical;c.fillRect(x,y,a,b);
      }
      c.restore();
    }
    c.restore();
    return P;
  }
  // Moving highlights only. Architecture, waterline and lotus never distort.
  function water(c,w,h,t) {
    if(t<2040)return;
    c.save();
    const aw=Math.max(w,h*.5);c.translate((w-aw)/2,0);c.scale(aw/887,h/1774);
    const a=step(2040,2650,t);
    c.globalCompositeOperation='screen';c.lineCap='round';
    for(let i=0;i<27;i++) {
      const k=i*7.927, u=t*.001, wave=Math.sin(u*2.55+k), intensity=(.5+.5*Math.cos(u*3.13+k))**4;
      const x=[270,447,632][i%3]+Math.cos(k*8)*21+wave*4.2;
      const y=1358+((i*89)%189)+2*Math.sin(k+u*2.6);
      c.globalAlpha=a*intensity*.75;c.strokeStyle=i%3===1?'#f8aa4c':'#fff1b7';
      c.lineWidth=1.5+intensity*2;c.beginPath();c.moveTo(x-8-6*wave,y);
      c.quadraticCurveTo(x,y+wave*2,x+7+2*wave,y-.5);c.stroke();
    }
    for(const [x,y] of [[271,1213],[633,1213],[446,1166]]) {
      const glow=c.createRadialGradient(x,y,0,x,y,32);glow.addColorStop(0,'#ffe697');
      glow.addColorStop(.43,'#ff9c4280');glow.addColorStop(1,'#ff982500');
      c.fillStyle=glow;c.globalAlpha=a*(.35+.12*Math.sin(x+t*.007)+.09*Math.sin(y+t*.012));c.fillRect(x-33,y-33,66,66);
    }
    // A single pair of fine ripples around a painted pink petal, then stillness.
    for(let i=0;i<2;i++){
      const q=ramp(3090+i*205,5000+i*205,t);
      if(q>0&&q<1){c.globalAlpha=.63*Math.sin(q*Math.PI)*(1-q);
        c.lineWidth=1.9;c.strokeStyle='#fff0be';c.beginPath();c.ellipse(235,1655,12+92*q,3+20*q,0,0,2*Math.PI);c.stroke();}
    }
    c.restore();
  }
  function textLayout(w,h,t) {
    const s=Math.min(w/624,h/1254);
    return message.map((text,i)=>{
      const start=[2450,2570,2690,3000][i],q=step(start,start+400,t);
      return {text,x:w*.5,baseline:h*([311,346,381,435][i]/1254)+s*12*(1-q),
        opacity:q, size:s*(i===3?18:30.7),spacing:i===3?.235:.011};
    });
  }
  function calligraphy(c,imgs,w,h,t) {
    const [,,,letter,lotus,flourish]=imgs;
    const s=Math.min(w/624,h/1254),cx=w/2;
    c.save();
    function ink(sx,sy,sw,sh,dw,dh,top,start,finish) {
      const p=step(start,finish,t);
      if(p<=0)return;
      const x=cx-dw/2;
      c.save();c.globalAlpha=step(start,start+225,t);
      // A soft writing reveal following the same direction as Welcome.
      if(p<1){
        const edge=dw*p*1.15;
        for(let i=0;i<9;i++){
          const left=Math.max(0,edge-dw*(.15-i*.15/9));
          const right=Math.min(dw,edge-dw*(.15-(i+1)*.15/9));
          if(right>left) {
            c.save();c.beginPath();c.rect(x+left,top,right-left+.1,dh);c.clip();
            c.globalAlpha*=(9-i)/10;c.drawImage(letter,sx,sy,sw,sh,x,top,dw,dh);c.restore();
          }
        }
        c.beginPath();c.rect(x-.5,top,Math.max(0,edge-dw*.15)+.5,dh);c.clip();
      }
      c.drawImage(letter,sx,sy,sw,sh,x,top,dw,dh);c.restore();
    }
    ink(132,110,1273,390,364*s,101*s,h*.104,1810,2540);
    const open=step(2190,2610,t);
    if(open>0){
      const size=(.86+.14*open)*s;c.globalAlpha=open;
      c.drawImage(lotus,cx-24*size,h*.196-16*size,48*size,32*size);
    }
    c.globalAlpha=1;
    ink(40,620,1466,315,367*s,73*s,h*.359,3160,3920);
    const rule=step(3670,duration,t);
    if(rule>0){
      c.globalAlpha=rule;c.beginPath();c.rect(cx-rule*62*s,h*.405,rule*124*s,h*.05);c.clip();
      const centre=Math.max(h*.428,h*.359+92*s);
      c.drawImage(flourish,cx-61*s,centre-15*s,122*s,30*s);
    }
    c.restore();
  }
  function type(c,w,h,t,family='"Courtyard Serif",serif'){
    c.save();c.fillStyle=palette.ink;c.textAlign='center';c.textBaseline='alphabetic';
    for(const l of textLayout(w,h,t)){
      if(!l.opacity)continue;
      c.globalAlpha=l.opacity;c.font=l.size+'px '+family;c.letterSpacing=l.size*l.spacing+'px';
      c.fillText(l.text,l.x,l.baseline);
    }
    c.restore();
  }
  const api={duration,message,names,project,venue,environment,calligraphy,textLayout,water,type,step,clamp};
  if(typeof module==='object'&&module.exports)module.exports=api;
  else root.PondScene=api;
})(typeof window==='object'?window:null);
