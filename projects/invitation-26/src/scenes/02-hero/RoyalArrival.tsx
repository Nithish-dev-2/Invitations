import { media } from '../../lib/media'
import { useLayoutEffect, useRef } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { coupleConfig } from '../../config/wedding'

const base = import.meta.env.BASE_URL + 'scenes/02-hero/'
type Props = { first?: string; second?: string }

export default function RoyalArrival({ first = coupleConfig.first, second = coupleConfig.second }: Props) {
  const root = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()

  useLayoutEffect(() => {
    const el = root.current!
    const names = el.querySelectorAll<HTMLElement>('.ra-name')
    const title = el.querySelector<HTMLElement>('.ra-title')!
    let disposed = false
    function fit() {
      // Scale both names by the same amount if the longest name needs more room.
      title.style.removeProperty('--fit')
      const longest = Math.max(...Array.from(names, name => name.scrollWidth))
      if (longest > title.clientWidth)
        title.style.setProperty('--fit', String(title.clientWidth / longest))
    }
    const observer = new ResizeObserver(fit)
    observer.observe(el)
    fit()
    document.fonts.ready.then(() => { if (!disposed) fit() })

    return () => { disposed = true; observer.disconnect() }
  }, [first, second])

  return (
    <section ref={root} tabIndex={-1} className="ra-hero relative w-full isolate overflow-hidden text-[#fff1cf] select-none focus:outline-none"
      aria-label="Wedding invitation">
      <div className="ra-depth pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="ra-camera">
          <img className="ra-palace block h-full w-full max-w-none object-cover" src={media(base + 'palace-portrait.webp')} alt=""
            fetchPriority="high" draggable={false} />
          <motion.i className="ra-sun" initial={false}
            animate={{ opacity: reduce ? 0 : [.08,.34,.08] }}
            transition={reduce ? { duration: 0 } : { duration: 5, ease: 'easeInOut', repeat: Infinity }} />
        </div>
      </div>
      <div className="ra-evening pointer-events-none absolute inset-0 opacity-0" aria-hidden="true" />
      <h1 className="ra-title absolute m-0 p-0 text-center text-[#fff1cf] normal-case tracking-[0.005em]" aria-label={first + ' weds ' + second}>
        <i className="ra-title-glow pointer-events-none absolute -top-[18%] -right-[12%] -bottom-[10%] -left-[12%] -z-10 opacity-85" aria-hidden="true" />
        <span className="ra-name block whitespace-nowrap px-[0.12em]">{first}</span>
        <span className="ra-weds flex items-center justify-center gap-[0.85em]"><i className="ra-rule relative" /><span className="ra-weds-word inline-block">WEDS</span><i className="ra-rule relative" /></span>
        <span className="ra-name block whitespace-nowrap px-[0.12em]">{second}</span>
      </h1>
      <div className="ra-exit pointer-events-none absolute" aria-hidden="true">
        <div className="ra-arrive relative h-full w-full">
          <img src={media(base + 'contact.webp')} alt="" className="ra-contact absolute inset-0 block h-full w-full" draggable={false} />
          <img src={media(base + 'car.webp')} alt="" className="ra-car absolute inset-0 block h-full w-full" fetchPriority="high" draggable={false} />
          <div className="ra-wheel ra-front pointer-events-none absolute left-[59.14%] top-[58.69%] w-[12.54%] origin-center -translate-x-1/2 -translate-y-1/2 scale-x-[0.3983] overflow-hidden rounded-full aspect-square"><i className="ra-disc absolute inset-0 block bg-center bg-[length:100%_100%] bg-no-repeat" /></div>
          <div className="ra-wheel ra-back pointer-events-none absolute left-[88.05%] top-[47.87%] w-[9.35%] origin-center -translate-x-1/2 -translate-y-1/2 scale-x-[0.307] overflow-hidden rounded-full aspect-square"><i className="ra-disc absolute inset-0 block bg-center bg-[length:100%_100%] bg-no-repeat" /></div>
          <div className="ra-bodywork pointer-events-none absolute inset-0 overflow-hidden"><i className="ra-sheen absolute left-[38%] top-[12%] h-[55%] w-[25%] opacity-0" /></div>
          <i className="ra-light" /><i className="ra-light ra-second" />
        </div>
      </div>
    </section>
  )
}
