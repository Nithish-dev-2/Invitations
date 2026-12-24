import { gsap } from 'gsap'

// One playhead per event. Scene coordinates stay fixed to the unscaled building.
export function eventEntrance(root:HTMLElement) {
  const find=gsap.utils.selector(root)
  const service=root.dataset.event==='ceremony'
  const tl=gsap.timeline({paused:true,defaults:{ease:'power3.out'}})
  tl.fromTo(find('[data-wash]'), {opacity:1}, {opacity:0,duration:1.54,ease:'sine.inOut'},.06)
    .fromTo(find('.event-digit'), {opacity:0,yPercent:-25,scale:.83},
      {opacity:1,yPercent:0,scale:1,duration:.86},.12)
    .fromTo(find('[data-medal-light]'), {opacity:0}, {opacity:.67,duration:.42,repeat:1,yoyo:true,ease:'sine.inOut'},.13)
  for(const path of root.querySelectorAll<SVGPathElement>('[data-rim]')){
    const len=path.getTotalLength()
    tl.fromTo(path,{strokeDasharray:'155 '+(len+155),strokeDashoffset:155},
      {strokeDashoffset:-len, duration:2.05, ease:'sine.inOut'},.14)
      .to(path,{opacity:.98,duration:.37},.14)
      .to(path,{opacity:0,duration:.58},1.61)
  }
  tl.fromTo(find('[data-ambient]'),{opacity:0},{opacity:service ? .58 : .92,duration:1.3,ease:'sine.inOut',repeat:1,yoyo:true},.59)
  if(service) {
    tl.fromTo(find('[data-window]'),{opacity:0},
      {opacity:.56,repeat:1,yoyo:true,stagger:.12,duration:.68,ease:'sine.inOut'},1.02)
    find('[data-lamp]').forEach((lamp,i)=>{
      tl.to(lamp,{opacity:.94,duration:.47},1.26+i*.11)
        .to(lamp,{opacity:.33,duration:.25,repeat:5,yoyo:true,ease:'sine.inOut'},1.73+i*.11)
        .to(lamp,{opacity:0,duration:.91},3.23+i*.11)
    })
  } else {
    find('[data-floor]').reverse().forEach((row,i)=>{
      const at=1.04+i*.17
      tl.fromTo(row,{strokeDasharray:'.29 1.29',strokeDashoffset:.3},
        {strokeDashoffset:-1.03,duration:1.08,ease:'power1.inOut'},at)
        .to(row,{opacity:.71,duration:.3},at)
        .to(row,{opacity:0,duration:.44},at+.64)
    })
    tl.fromTo(find('[data-lamp]'),{opacity:0},{opacity:.92,repeat:1,yoyo:true,
      duration:.55,stagger:.09,ease:'sine.inOut'},1.34)
    tl.fromTo(find('.event-fascia'),{opacity:0},{opacity:1,duration:.94},.69)
  }
  find('[data-mote]').forEach((star,i)=>{
    const at=.78+i*.49
    tl.fromTo(star,{y:12,scale:.35,transformOrigin:'50% 50%'},{y:-16,scale:1,duration:1.28,ease:'sine.inOut'},at)
      .to(star,{opacity:.93,duration:.52,ease:'sine.inOut'},at)
      .to(star,{opacity:0,duration:.76,ease:'sine.inOut'},at+.52)
  })
  // Reveal whole words without splitting or distorting the connected script.
  tl.fromTo(find('.event-title .kk-fit'),{opacity:0,clipPath:'inset(-60% 113% -60% -14%)'},
    {opacity:1,clipPath:'inset(-60% -14% -60% -14%)',duration:1.49,ease:'power1.inOut'},1.00)
    .set(find('.event-title .kk-fit'),{clipPath:'none'},2.51)
    .fromTo(find('.event-gem'),{scale:.3,opacity:0,rotation:-45},{scale:1,opacity:1,rotation:45,duration:.77},1.89)
    .fromTo(find('.event-rule i'),{scaleX:0},{scaleX:1,duration:.8},2.09)
    .fromTo(find('[data-reveal]'),{opacity:0,y:10},{opacity:1,y:0,duration:.77,stagger:.18},2.26)
    .fromTo(find('.event-map-wrap'),{opacity:0,y:6},{opacity:1,y:0,duration:.65},3.36)
    .fromTo(find('.event-pin'),{y:-3},{y:0,duration:.55,ease:'back.out(2)'},3.68)
    .fromTo(find('.event-gleam'),{x:0,xPercent:-110},{x:0,xPercent:110,duration:1.03,ease:'sine.inOut'},4.17)
  return tl
}
