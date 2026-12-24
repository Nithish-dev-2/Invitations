// All embellishments are decorative. The data itself is ordinary HTML.
import { useId } from 'react'
import type { EventInfo } from '../../../config/content'

const left = 'M469 165 C426 123 328 120 291 185 Q219 180 201 245 Q109 251 117 334 Q51 349 65 418 Q-1 490 64 557 Q18 614 65 678 Q38 702 42 764 V985'
const right = 'M469 165 C512 123 612 120 646 185 Q723 180 742 245 Q835 251 826 334 Q897 349 877 418 Q944 490 871 557 Q916 614 872 678 Q902 702 897 764 V985'
const hallRows = [
  [390,316,633,402],[390,362,640,452],[390,414,645,501],
  [390,470,650,552],[390,526,656,597],[390,589,661,643]
]
const windows = [[210,574],[304,551],[432,547],[569,551],[678,571]]
const lights = {
  ceremony:[[293,794],[448,794],[371,782]],
  reception:[[382,777],[447,780],[514,784],[585,789],[660,797],[728,800]],
}
const motes = {
  ceremony:[[214,352],[380,286],[528,295],[664,336],[733,278],[182,406],[279,240],[595,388]],
  reception:[[170,456],[293,254],[742,361],[798,463],[709,501],[661,272],[153,516],[704,319]],
}

export function DetailsArt({kind}:{kind:EventInfo['id']}) {
  const id = useId().replace(/:/g, '')
  const service = kind === 'ceremony'
  const color = (name:string) => 'url(#'+id+name+')'
  return <svg className="absolute pointer-events-none left-0 top-0 w-full h-auto [&_[data-floor]]:[filter:blur(0.32cqw)]" aria-hidden="true" viewBox="0 0 941 1010" fill="none">
    <defs>
      <linearGradient id={id+'wash'} x1="0" y1="0" x2="0" y2="1">
        <stop stopColor="#fff0dc"/><stop offset=".91" stopColor="#fff0dc"/>
        <stop offset="1" stopColor="#fff0dc" stopOpacity="0"/>
      </linearGradient>
      <radialGradient id={id+'halo'}>
        <stop stopColor="#fffbe8"/><stop offset=".22" stopColor="#ffec90" stopOpacity=".9"/>
        <stop offset=".6" stopColor="#ffb233" stopOpacity=".38"/><stop offset="1" stopColor="#ffb233" stopOpacity="0"/>
      </radialGradient>
      <radialGradient id={id+'rim'}>
        <stop stopColor="#fffdf1"/><stop offset=".28" stopColor="#ffed98" stopOpacity=".67"/>
        <stop offset="1" stopColor="#ffe2a3" stopOpacity="0"/>
      </radialGradient>
      <clipPath id={id+'scene'}>
        <path d={left+' L897 985 V764 Q902 702 872 678 Q916 614 871 557 Q944 490 877 418 Q897 349 826 334 Q835 251 742 245 Q723 180 646 185 C612 120 512 123 469 165 Z'}/>
      </clipPath>
    </defs>
    <g clipPath={color('scene')}>
      <path data-wash="" d="M0 0H941V1000H0Z" fill={color('wash')} opacity="0"/>
      {service ? <>
        <ellipse data-ambient="" cx="490" cy="328" rx="158" ry="135" fill={color('rim')} opacity="0"/>
        {windows.map(([x,y],i)=><ellipse key={i} data-window="" cx={x} cy={y} rx="38" ry="80" opacity="0" fill={color('halo')}/>)}
      </> : <>
        <circle data-ambient="" cx="751" cy="355" r="71" fill={color('rim')} opacity="0"/>
        {hallRows.map(([x1,y1,x2,y2],i)=><line key={i} data-floor="" x1={x1} x2={x2} y1={y1} y2={y2}
          stroke="#ffffcc" strokeLinecap="round" strokeWidth="9" pathLength="1" opacity="0"/>)}
      </>}
      {lights[kind].map(([x,y],i)=><circle key={i} data-lamp="" cx={x} cy={y}
        r={service?47:26} fill={color('halo')} opacity="0"/>)}
      {motes[kind].map(([x,y],i)=><g key={i} transform={'translate('+x+' '+y+')'}>
        <g data-mote="" opacity="0">
          <circle r="17" fill={color('rim')}/>
          <path d="M0 -10 Q.8 -.8 7 0 Q.8 .8 0 10 Q-.8 .8 -7 0 Q-.8 -.8 0 -10" fill="#fffad9"/>
        </g>
      </g>)}
    </g>
    {[left,right].map((path,i)=><path key={i} data-rim="" stroke="#fffee7"
      strokeWidth="4.4" strokeLinecap="round" d={path} opacity="0"/>)}
    <circle data-medal-light="" cx="469" cy="132" r="41" fill={color('rim')} opacity="0"/>
  </svg>
}

export function MapPin() {
  return <svg className="event-pin w-[4.1cqw] h-[5.15cqw] text-[#b17812] flex-none" viewBox="0 0 24 30" aria-hidden="true" fill="none">
    <path d="M12 28C9 23 2 16.5 2 11a10 10 0 1 1 20 0c0 5.5-7 12-10 17Z"
      stroke="currentColor" strokeWidth="1.85" strokeLinejoin="round"/>
    <circle cx="12" cy="10.8" r="3.6" fill="currentColor"/>
  </svg>
}
