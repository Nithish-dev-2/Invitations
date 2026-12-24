import { useEffect, useState, type ReactNode, type RefObject } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { directions, events, journey } from './celebration'
import { lettering } from './lettering'
import { useReveal } from './SectionArt'

type Occasion = (typeof events)[number]
type Line = keyof typeof lettering.reception
const width = 941
const height = 1672

// Default copy uses the approved lettering. Editing any line switches just that
// line to a local alphabet, fitted to the same width. All text remains in HTML.
const variants: Record<Line, [string, number, number, number]> = {
  // Tailwind classes, font size, baseline inside the artwork box, horizontal inset
  label: ['font-roman font-medium tracking-[.18em]', 26, 40, 16],
  title: ['font-display', 122, 104, 16],
  script: ['font-vows', 100, 89, 15],
  weekday: ['font-roman font-medium tracking-[.15em]', 28, 43, 12],
  day: ['font-date', 126, 115, 14],
  month: ['font-roman font-medium tracking-[.15em]', 28, 36, 11],
  time: ['font-script font-medium', 54, 52, 12],
  venue: ['font-script font-semibold', 53, 45, 12],
  place: ['font-script font-medium', 45, 39, 14],
  link: ['font-roman font-medium tracking-[.16em]', 25, 32, 12],
}

function useInvitationFont() {
  const [ready, setReady] = useState(false)
  useEffect(() => {
    if (!journey.useOriginalLettering || !document.fonts) return
    let mounted = true
    document.fonts.load('160px "SC Invitation"', '\ue000')
      .then(faces => { if (mounted) setReady(faces.length > 0) })
      .catch(() => { /* Continue with the local alphabet fonts. */ })
    return () => { mounted = false }
  }, [])
  return ready
}

// Each row is positioned by its own centre. Its aspect ratio stays constant
// even on a 20:9 phone. All dimensions here come from the approved artboards.
function slot(y: number, h: number) {
  return { top: ((y + h / 2) / height * 100) + '%' }
}

function EventArtwork({ scene }: { scene: Occasion }) {
  const image = 'absolute inset-x-0 w-full pointer-events-none select-none'
  return (
    <div aria-hidden="true" className="absolute inset-0 grid grid-rows-[44.42cqw_1fr_66.63cqw] overflow-hidden">
      <div className="relative overflow-hidden">
        <img src={scene.background} draggable={false} alt="" className={image + ' top-0 h-[400%]'}/>
      </div>
      <div className="relative -my-px overflow-hidden">
        <img src={scene.background} draggable={false} alt="" className={image + ' -top-[66.66667%] h-[266.66667%]'}/>
      </div>
      <div className="relative overflow-hidden">
        <img src={scene.background} draggable={false} alt="" className={image + ' bottom-0 h-[266.66667%]'}/>
      </div>
    </div>
  )
}

function EventPage({
  scene, ready, seamFades
}: { scene: Occasion; ready: boolean; seamFades: boolean }) {
  const ref = useReveal()
  const reduced = useReducedMotion()
  const first = scene.id === 'reception'
  const colors = lettering[scene.id]
  const copy = { ...scene, venue: journey.venue, place: journey.address, link: journey.directions }
  const gold = '#fac259'

  // Use Pinyon Script calligraphy for "Dinner" and "Subha Muhurtham", pairing
  // "&" with classic upright Times New Roman for clear readability.
  function type(key: Line, start: number, x0 = 0) {
    const line = colors[key]
    if (key === 'script') {
      if (!first) {
        return <text data-word={key} x={888} y={74} textAnchor="end" fontSize={90} className="font-calligraphy" fill={line.fill}>{copy[key]}</text>
      }
      const parts = copy[key].split(/^(&)\s*/)
      return parts.length === 3
        ? (
          <text data-word={key} x={84} y={86} textAnchor="start" fontSize={108} className="font-calligraphy" fill={line.fill}>
            <tspan className="font-normal not-italic [font-family:'Times_New_Roman',Times,serif]" fontSize={88} dy={-3}>{parts[1]}</tspan>
            <tspan dx={22} dy={3}>{parts[2]}</tspan>
          </text>
        )
        : <text data-word={key} x={84} y={86} textAnchor="start" fontSize={108} className="font-calligraphy" fill={line.fill}>{copy[key]}</text>
    }
    const [classes, size, base, pad] = variants[key]
    const target = copy[key]
    return ready && target === line.label
      ? <text data-word={key} x={line.x-x0} y={line.y-start+160} fontSize={160} className="font-lettering" fill={line.fill}>{line.glyph}</text>
      : <text data-word={key} x={line.x-x0+pad} y={line.y-start+base}
          textLength={line.w-pad*2} lengthAdjust="spacingAndGlyphs" fontSize={size}
          className={classes + (first && key === 'time' ? ' italic' : '')} fill={line.fill}>{target}</text>
  }

  function row(y: number, h: number, delay: number | null, graphic: ReactNode, anim?: string) {
    return (
      <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 block -translate-y-1/2 select-none" style={slot(y,h)}>
        <svg {...(delay !== null ? { 'data-reveal': delay, 'data-anim': anim ?? 'fade' } : {})} viewBox={`0 0 ${width} ${h}`} className="block w-full overflow-visible">
          {graphic}
        </svg>
      </span>
    )
  }

  function single(key: Line, delay: number, anim?: string) {
    const {y,h} = colors[key]
    return row(y,h,delay,type(key,y),anim)
  }

  const dateY = first ? 560 : 466
  const lineX = first ? 244 : 744
  const lineStart = first ? 13 : 15
  const dividerX = first ? 85 : 712
  const diamondX = first ? 181 : 876
  const link = first ? { x: 85, y: 1053, w: 377, h: 38 } : { x: 528, y: 911, w: 357, h: 35 }
  const arrowY = first ? 12 : 10
  const baseline = link.h - 1

  return (
    <section ref={ref} data-event={scene.id} aria-labelledby={scene.id+'-title'}
      className="relative isolate h-full overflow-hidden bg-[#65290f] font-normal">
      <div aria-hidden="true" className="absolute inset-0 -z-10 overflow-hidden">
        <div data-bg-settle className="size-full">
          <EventArtwork scene={scene} />
        </div>
      </div>
      {seamFades && first && (
        <>
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 -z-[5] h-[6%] bg-[linear-gradient(to_bottom,rgba(110,54,19,0.88)_0%,rgba(110,54,19,0.36)_32%,rgba(110,54,19,0.1)_66%,rgba(110,54,19,0)_100%)]" />
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 -z-[5] h-[7%] bg-[linear-gradient(to_top,rgba(112,49,16,0.88)_0%,rgba(112,49,16,0.36)_32%,rgba(112,49,16,0.1)_66%,rgba(112,49,16,0)_100%)]" />
        </>
      )}
      {seamFades && !first && (
        <>
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 -z-[5] h-[6%] bg-[linear-gradient(to_bottom,rgba(112,49,16,0.88)_0%,rgba(112,49,16,0.36)_32%,rgba(112,49,16,0.1)_66%,rgba(112,49,16,0)_100%)]" />
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 -z-[5] h-[7%] bg-[linear-gradient(to_top,rgba(199,147,103,0.88)_0%,rgba(199,147,103,0.36)_32%,rgba(199,147,103,0.1)_66%,rgba(199,147,103,0)_100%)]" />
        </>
      )}
      <div className="absolute inset-0 text-left leading-none">
        <p><span className="sr-only">{scene.label}</span>{single('label',0,first ? 'slide-l' : 'slide-r')}</p>
        <h2 id={scene.id+'-title'}>
          <span className="sr-only">{scene.title} {scene.script}</span>
          {single('title',.10,'title')}{single('script',.24,first ? 'wipe-l' : 'wipe-r')}
        </h2>
        <time dateTime={scene.start.toISOString()}>
          <span className="sr-only">{scene.weekday}, {scene.day} {scene.month}, {scene.time} India Standard Time</span>
          {row(dateY,144,null,<>
            <g data-reveal=".34" data-anim="numeral">{type('day',dateY)}</g>
            <path data-draw=".42" data-axis="y" data-origin="top center" d={`M${lineX} ${lineStart}v${first ? 117 : 103}`} stroke={gold} strokeWidth="2.2"/>
            <g data-reveal=".44" data-anim={first ? 'slide-l' : 'slide-r'}>{type('weekday',dateY)}</g>
            <g data-reveal=".50" data-anim={first ? 'slide-l' : 'slide-r'}>{type('month',dateY)}</g>
          </>)}
          {single('time',.58,'soft')}
        </time>
        {row(first ? 833 : 700,26,null,<>
          <path data-draw=".66" data-origin={first ? 'left center' : 'right center'} d={`M${dividerX} 13H${diamondX-20}`} stroke={gold} strokeWidth="2.5"/>
          <path data-pop=".76" d={`M${diamondX} 1l11 12-11 12-11-12Z`} fill={gold}/>
        </>)}
        <address className="not-italic">
          <span className="sr-only">{journey.venue}, {journey.address}</span>
          {single('venue',.72,'soft')}{single('place',.82,'fade')}
        </address>
        <div className="absolute -translate-y-1/2"
          style={{ ...slot(link.y,link.h), left: link.x/width*100+'%', width: link.w/width*100+'%' }}>
          <motion.a href={directions} target="_blank" rel="noopener noreferrer"
            aria-label={`Get directions to ${journey.venue}, ${journey.address} for ${scene.title}`}
            whileTap={reduced ? undefined : { scale:.974 }}
            className="flex min-h-11 w-full touch-manipulation items-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ffdb98]">
            <span className="sr-only">{journey.directions}</span>
            <svg aria-hidden="true" viewBox={`0 0 ${link.w} ${link.h}`} className="block w-full overflow-visible">
              <g data-reveal=".94" data-anim={first ? 'slide-l' : 'slide-r'}>
                {type('link',link.y,link.x)}
                <path d={`M${link.w-35} ${arrowY}h33m-10-10 10 10-10 10`} fill="none" stroke={gold} strokeWidth="2.6"/>
              </g>
              <path data-draw="1.02" data-origin={first ? 'left center' : 'right center'} d={`M0 ${baseline}H${link.w}`}
                fill="none" stroke={gold} strokeWidth="2.6"/>
            </svg>
          </motion.a>
        </div>
      </div>
    </section>
  )
}

// Normal sequential full-screen flow: Reception & Dinner scrolls naturally into Wedding.
export function WeddingJourney({
  standalone = false
}: { pages?: RefObject<HTMLDivElement | null>; standalone?: boolean }) {
  const ready = useInvitationFont()
  return (
    <div id="wedding-journey" className="relative isolate bg-[#64290f]">
      <div id="reception" className="relative h-[100dvh] snap-start snap-always">
        <EventPage scene={events[0]} ready={ready} seamFades={!standalone}/>
      </div>
      <div id="wedding" className="relative h-[100dvh] snap-start snap-always">
        <EventPage scene={events[1]} ready={ready} seamFades={!standalone}/>
      </div>
    </div>
  )
}
