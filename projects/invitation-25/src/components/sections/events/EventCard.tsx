import { motion } from 'framer-motion'
import { type CSSProperties } from 'react'
import { FitText } from '../../common/FitText'
import { MusicButton } from '../../common/Music'
import { eventLabels, weddingEvents, type EventInfo } from '../../../config/content'
import { useEntrance } from '../../common/useEntrance'
import ashrama from '../../../assets/events/ashrama.webp'
import hall from '../../../assets/events/town-hall.webp'
import { DetailsArt, MapPin } from './DetailsArt'
import { eventEntrance } from './entrance'
import { directions, localDate, localTime } from './details'

const art = {
  ceremony: { src: ashrama, height: 1671 },
  reception: { src: hall, height: 1672 },
}
const unit = (n: number) => n * 100 / 941 + 'cqw'

// Keep the architecture, coin and lower ornaments at their native proportion.
// Only the open paper and the space between type lines absorb extra height.
function anchor(y: number, share: number): CSSProperties {
  return { top: 'calc(' + unit(y) + ' + (100% - ' + unit(1672) + ') * ' + share + ')' }
}

const rowBase = 'absolute left-1/2 -translate-x-1/2 -translate-y-1/2 m-0 w-[86%] leading-none select-text'

export function EventCard({ info, showMusic = true }: { info: EventInfo; showMusic?: boolean }) {
  const { root, ready, reduced, replay } = useEntrance(eventEntrance)
  const image = art[info.id]
  const headingId = info.id + '-heading'
  const chapter = eventLabels.chapter + ' ' + info.chapter
  const datetime = (time: string) => info.date + 'T' + time + ':00' + eventLabels.utcOffset

  return <section id={info.id} tabIndex={-1} aria-labelledby={headingId}
    className="relative isolate grid w-full place-items-center outline-none h-screen [@supports(height:100dvh)]:h-dvh m-0 p-0 grid-rows-[minmax(0,1fr)] grid-cols-[minmax(0,1fr)] bg-[radial-gradient(ellipse_at_50%_38%,#fff3e5_0%,#fce1dc_52%,#f2c3bf_100%)]">
    <div ref={root} data-event={info.id} data-ready={ready}
      className="relative isolate overflow-hidden w-[min(100%,56.25vh)] [@supports(width:56.25dvh)]:w-[min(100%,56.25dvh)] h-full [container-type:inline-size] font-['EB_Garamond',Georgia,serif] text-[#55311c] text-center [font-kerning:normal] [font-variant-numeric:lining-nums] bg-[#ffedda] [-webkit-tap-highlight-color:transparent] [@media(min-aspect-ratio:3/5)]:shadow-[0_0_7vh_#833c342b]">
      <img className="pointer-events-none select-none absolute w-px h-px opacity-0" src={image.src} alt={info.artworkAlt} draggable={false} />
      <div className="absolute inset-0 pointer-events-none border-solid border-transparent [border-image-repeat:stretch] box-border" aria-hidden="true"
        style={{
          borderImageSource: 'url("' + image.src + '")',
          borderImageSlice: '1010 0 ' + (image.height - 1316) + ' 0 fill',
          borderWidth: unit(1010) + ' 0 ' + unit(image.height - 1316),
        }} />
      <div className="absolute inset-0" style={{ visibility: ready || reduced ? 'visible' : 'hidden' }}>
        <DetailsArt kind={info.id} />
        <div className="absolute -translate-x-1/2 -translate-y-1/2 m-0 left-[49.84%] w-[10.3%] aspect-square grid place-items-center text-[#fff5d7] text-[6.46cqw] leading-none [text-shadow:0_0.15cqw_0.32cqw_#613001]" style={anchor(132, 0)}>
          <span className="event-digit block relative -top-[0.35cqw]">{info.chapter}</span>
          {!reduced && <button type="button"
            className="absolute w-[max(100%,42px)] h-[max(100%,42px)] rounded-full cursor-pointer touch-manipulation [@media(max-height:500px)]:w-[30px] [@media(max-height:500px)]:h-[30px] focus-visible:outline-2 focus-visible:outline-[#84102b] focus-visible:outline-offset-[3px]"
            onClick={replay}
            aria-label={eventLabels.replay + ' ' + chapter + ' · ' + info.title} />}
        </div>
        {info.id === 'reception' && <span
          className="event-fascia absolute -translate-x-1/2 -translate-y-1/2 m-0 left-[60.65%] w-[32%] rotate-[4.72deg] text-[#49351f] font-['Times_New_Roman',serif] font-bold text-[2.03cqw] leading-none uppercase [&_.kk-fit>span]:tracking-[0.025em]"
          style={anchor(756, 0)} aria-hidden="true">
          <FitText>{info.venue}</FitText>
        </span>}
        <h2 className={`event-title ${rowBase} !w-[82.5%] font-['Great_Vibes',cursive] font-normal text-[#8b0c1b] ${info.id === 'reception' ? 'text-[13.22cqw]' : 'text-[12.16cqw]'}`} id={headingId} style={anchor(1036, .098)}>
          <FitText>{info.title}</FitText>
        </h2>
        <div className={`event-rule ${rowBase} !w-[32.5%] flex items-center gap-[1.5cqw] justify-center`} aria-hidden="true" style={anchor(1100, .183)}>
          <i className="h-[max(0.15cqw,1px)] flex-1 bg-[linear-gradient(90deg,#d9b26c,#bc8c32)] origin-[100%_50%]" />
          <b className="event-gem w-[1.72cqw] aspect-square bg-[linear-gradient(120deg,#f6cd6f,#b5750b)] rotate-45 shadow-[0.12cqw_0.12cqw_0.3cqw_#81541f5c]" />
          <i className="h-[max(0.15cqw,1px)] flex-1 bg-[linear-gradient(90deg,#d9b26c,#bc8c32)] origin-[0_50%]" />
        </div>
        <p className={`${rowBase} text-[4.92cqw] font-semibold whitespace-nowrap uppercase [&_.kk-fit>span]:tracking-[0.22em] [&_.kk-fit>span]:indent-[0.22em] [&_[data-reveal]]:block`} style={anchor(1145, .248)}>
          <time data-reveal="" dateTime={info.date}><FitText>{localDate(info.date)}</FitText></time>
        </p>
        <p className={`${rowBase} text-[4.92cqw] font-semibold whitespace-nowrap tracking-[0.075em] indent-[0.075em] [font-variant-numeric:lining-nums_tabular-nums] [&_[data-reveal]]:block`} style={anchor(1198, .33)}>
          <span data-reveal="">
            <time dateTime={datetime(info.start)}>{localTime(info.start)}</time>
            {eventLabels.timeSeparator}
            <time dateTime={datetime(info.end)}>{localTime(info.end)}</time>
          </span>
        </p>
        <address className="m-0 not-italic">
          <strong className={`${rowBase} !w-[84%] text-[6.05cqw] font-semibold italic [&_[data-reveal]]:block`} style={anchor(1263, .45)}>
            <span data-reveal=""><FitText>{info.venue}</FitText></span>
          </strong>
          <span className={`${rowBase} text-[3.84cqw] font-medium not-italic text-[#49291c] [&_[data-reveal]]:block`} style={anchor(1317, .53)}>
            <span data-reveal=""><FitText>{info.address[0]}</FitText></span>
          </span>
          <span className={`${rowBase} text-[3.84cqw] font-medium not-italic text-[#49291c] [&_[data-reveal]]:block`} style={anchor(1357, .572)}>
            <span data-reveal=""><FitText>{info.address[1]}</FitText></span>
          </span>
        </address>
        <div className={`${rowBase} !w-[51%] text-[3.87cqw] font-semibold text-[#8d1021] uppercase`} style={anchor(1441, .77)}>
          <div className="event-map-wrap relative focus-within:!opacity-100 focus-within:!transform-none">
            <motion.a
              className="relative flex justify-center items-center gap-[2.55cqw] w-full h-[8.1cqw] rounded-full border-[max(0.224cqw,1px)] border-solid border-[#c18d34] bg-[linear-gradient(170deg,#fffae7a1,#ffe8b844)] shadow-[inset_0_0.1cqw_0.3cqw_#ffffffe0,0_0.18cqw_0.44cqw_#81422339] transition-colors duration-200 ease-in-out no-underline text-inherit cursor-pointer touch-manipulation hover:bg-[#ffdfaa] focus-visible:bg-[#ffdfaa] focus-visible:outline-2 focus-visible:outline-[#84102b] focus-visible:outline-offset-[3px] before:content-[''] before:absolute before:inset-x-0 before:min-h-[44px] before:h-full [&_.kk-fit]:w-[68%] [&_.kk-fit>span]:tracking-[0.145em] [&_.kk-fit>span]:indent-[0.145em] motion-reduce:transition-none"
              href={directions(info)} target="_blank" rel="noopener noreferrer"
              aria-label={eventLabels.map + ' · ' + info.venue} whileTap={{ scale: reduced ? 1 : .96 }}
              whileHover={{ scale: reduced ? 1 : 1.025 }}>
              <span className="absolute inset-0 rounded-[inherit] overflow-hidden pointer-events-none" aria-hidden="true">
                <span className="event-gleam absolute inset-0 -translate-x-[110%] bg-[linear-gradient(112deg,transparent_33%,#fffdf2bb_48%,transparent_62%)]" />
              </span>
              <MapPin />
              <FitText>{eventLabels.map}</FitText>
            </motion.a>
          </div>
        </div>
        {showMusic && <MusicButton />}
      </div>
    </div>
  </section>
}

export function EventChapters({ showMusic = true }: { showMusic?: boolean }) {
  return <>{weddingEvents.map(info => <EventCard key={info.id} info={info} showMusic={showMusic} />)}</>
}
