import { useEffect, useId, useLayoutEffect, useRef } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { gsap } from 'gsap'

const assets = import.meta.env.BASE_URL + 'thank-you/'
const dateQuery = new URLSearchParams({
  action: 'TEMPLATE',
  text: 'Wedding – Subha Muhurtham | Sai Krishna Ravuri & Charu Nethra Giri',
  dates: '20270211T040000/20270211T050000',
  ctz: 'Asia/Kolkata',
  location: 'Rahul Convention Hall, Thiruchanur, Tirupati',
  details: 'We cordially invite you to celebrate our special moments with us!',
})
const calendarUrl = 'https://calendar.google.com/calendar/render?' + dateQuery.toString()

// Keep these faces local to the invitation. No global styles or font service needed.
const faces = [
  ['InviteInter', 'inter-latin-500-normal', '500', 'normal'],
  ['InviteCormorant', 'cormorant-garamond-latin-400-normal', '400', 'normal'],
  ['InviteCormorant', 'cormorant-garamond-latin-500-normal', '500', 'normal'],
  ['InviteCormorant', 'cormorant-garamond-latin-400-italic', '400', 'italic'],
  ['InviteCinzel', 'cinzel-latin-600-normal', '600', 'normal'],
  ['InviteScript', 'great-vibes-latin-400-normal', '400', 'normal'],
] as const

const loaded = new Set<string>()

function loadType(useTextHeading: boolean) {
  if (typeof FontFace === 'undefined' || !document.fonts) return
  for (const [family, name, weight, style] of faces) {
    if (loaded.has(name) || (family === 'InviteScript' && !useTextHeading)) continue
    const face = new FontFace(family, 'url("' + assets + 'fonts/' + name + '.woff2") format("woff2")',
      { weight, style, display: 'swap' })
    document.fonts.add(face)
    loaded.add(name)
    void face.load().catch(() => {
      loaded.delete(name)
      document.fonts.delete(face)
    })
  }
}

type ThankYouProps = {
  /** Use the approved outlines by default. Select "text" for an existing Peristiwa webfont. */
  heading?: 'artwork' | 'text'
}

export default function ThankYou({ heading = 'artwork' }: ThankYouProps) {
  const root = useRef<HTMLElement>(null)
  const labelId = useId()
  const reduce = useReducedMotion()

  useEffect(() => { loadType(heading === 'text') }, [heading])

  useLayoutEffect(() => {
    const node = root.current
    if (!node || reduce || !('IntersectionObserver' in window)) return
    const context = gsap.context(() => {
      const tl = gsap.timeline({ paused: true })
      const bg = node.querySelector<HTMLElement>('[data-ty-bg]')
      if (bg) tl.from(bg, { scale: 1.035, duration: 1.8, ease: 'power2.out', clearProps: 'transform' }, 0)
      tl.from('[data-ty-eyebrow]', { autoAlpha: 0, y: 10, duration: 0.72, ease: 'power3.out', clearProps: 'opacity,visibility,transform' }, 0.04)
        .from('[data-ty-script]', { autoAlpha: 0, clipPath: 'inset(0 100% 0 0)', y: 10, scale: 0.98, duration: 1.12, ease: 'power2.out', clearProps: 'opacity,visibility,clipPath,transform' }, 0.16)
        .from('[data-ty-message]', { autoAlpha: 0, y: 12, filter: 'blur(3px)', duration: 0.85, ease: 'power3.out', clearProps: 'opacity,visibility,transform,filter' }, 0.48)
        .from('[data-ty-divider]', { autoAlpha: 0, clipPath: 'inset(0 50% 0 50%)', scale: 0.94, duration: 0.78, ease: 'power2.out', clearProps: 'opacity,visibility,clipPath,transform' }, 0.68)
        .from('[data-ty-names]', { autoAlpha: 0, y: 14, scale: 0.97, filter: 'blur(4px)', duration: 0.9, ease: 'power3.out', clearProps: 'opacity,visibility,transform,filter' }, 0.82)
        .from('[data-ty-family]', { autoAlpha: 0, y: 10, duration: 0.76, ease: 'power3.out', clearProps: 'opacity,visibility,transform' }, 1.0)
        .from('[data-ty-cta]', { autoAlpha: 0, y: 12, scale: 0.96, duration: 0.78, ease: 'power3.out', clearProps: 'opacity,visibility,transform' }, 1.14)
      const start = () => {
        observer.disconnect()
        tl.play()
      }
      const observer = new IntersectionObserver(entries => {
        if (entries.some(entry => entry.isIntersecting)) start()
      }, { root: node.closest('[data-pages]'), rootMargin: '0px 0px -8% 0px', threshold: 0.08 })
      observer.observe(node)
      node.addEventListener('focusin', start, { once: true })
      return () => {
        node.removeEventListener('focusin', start)
        observer.disconnect()
      }
    }, node)
    return () => context.revert()
  }, [reduce])

  return (
    <section
      ref={root}
      aria-labelledby={labelId}
      className="relative isolate mx-auto w-full overflow-hidden bg-[#ffe9cf] text-center text-[#572d1c] [container-type:inline-size] [font-family:InviteCormorant,Georgia,serif] [text-size-adjust:100%] [-webkit-text-size-adjust:100%]"
    >
      {/* Only the empty top fifth can extend on tall screens. The scene stays proportional. */}
      <div data-ty-bg aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 select-none">
        <div className="absolute inset-x-0 bottom-[159.9cqw] top-0 overflow-hidden">
          <img src={assets + 'mandap.webp'} loading="lazy" alt=""
            className="block h-[500%] w-full max-w-none object-fill" />
        </div>
        <div className="absolute inset-x-0 bottom-0 h-[160cqw] overflow-hidden">
          <img src={assets + 'mandap.webp'} alt="" loading="lazy" width={887} height={1774}
            className="absolute inset-x-0 bottom-0 block h-auto w-full max-w-none" />
        </div>
      </div>
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 -z-[5] h-[6%] bg-[linear-gradient(to_bottom,rgba(199,147,103,0.88)_0%,rgba(199,147,103,0.36)_32%,rgba(199,147,103,0.1)_66%,rgba(199,147,103,0)_100%)]" />

      <div className="relative h-[clamp(96.4cqw,calc(100svh_-_103.6cqw),118cqw)]">
        <div className="absolute inset-x-0 top-[12.3%] -translate-y-1/2">
          <p data-ty-eyebrow className="m-0 whitespace-nowrap text-[length:3.12cqw] font-medium uppercase leading-none tracking-[0.277em] text-[#883812] [font-family:InviteInter,sans-serif]">
            With grateful hearts
          </p>
        </div>

        <div className="absolute inset-x-0 top-[29.35%] -translate-y-1/2">
          <h2 id={labelId} data-ty-script className="m-0 text-[length:18cqw] font-normal leading-none text-[#792b0b] [font-family:Peristiwa,InviteScript,cursive]">
            {heading === 'artwork' ? (
              <img className="mx-auto block h-auto w-[79%]" width={700} height={184}
                src={assets + 'thank-you.svg'} alt="Thank You" />
            ) : 'Thank You'}
          </h2>
        </div>

        <div className="absolute inset-x-0 top-[47%] -translate-y-1/2">
          <p data-ty-message className="m-0 whitespace-nowrap text-[length:4.98cqw] font-normal leading-[1.17]">
            Your presence and blessings will make<br />our celebration complete.
          </p>
        </div>

        <div className="absolute inset-x-0 top-[58.05%] -translate-y-1/2">
          <img data-ty-divider src={assets + 'divider.svg'} alt="" width={276} height={28}
            className="mx-auto block h-auto w-[31%]" />
        </div>

        <div className="absolute inset-x-0 top-[65.9%] -translate-y-1/2">
          <p data-ty-names className="m-0 whitespace-nowrap text-[length:6.7cqw] font-medium leading-none tracking-[-0.008em] text-[#792609]">
            Sai Krishna <em className="text-[1.12em] font-normal italic text-[#c98207]">&amp;</em> Charu Nethra
          </p>
        </div>

        <div className="absolute inset-x-0 top-[74.6%] -translate-y-1/2">
          <p data-ty-family className="m-0 whitespace-nowrap text-[length:5.05cqw] font-normal italic leading-none">
            With love from our families
          </p>
        </div>

        <div className="absolute inset-x-0 top-[86.55%] -translate-y-1/2">
          <div data-ty-cta className="flex justify-center">
            <motion.a
              href={calendarUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Save the Date in Google Calendar, 11 February 2027, 4 to 5 AM India time (opens a new tab)"
              whileTap={reduce ? undefined : { scale: 0.97 }}
              transition={{ duration: 0.16 }}
              className="flex min-h-[44px] w-[55.9%] touch-manipulation items-center justify-center rounded-full no-underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#742b0a]"
            >
              <span className="relative isolate flex aspect-[496/76] w-full items-center justify-center gap-[3.15cqw] overflow-hidden rounded-full whitespace-nowrap text-[length:3.7cqw] font-semibold uppercase leading-none tracking-[0.13em] text-[#fff3da] [font-family:InviteCinzel,Georgia,serif]">
                <img src={assets + 'button-blank.svg'} alt="" className="absolute inset-0 -z-10 block size-full" />
                {!reduce && (
                  <motion.span
                    aria-hidden="true"
                    initial={{ x: '-140%' }}
                    animate={{ x: '240%' }}
                    transition={{ duration: 1.5, delay: 2.2, repeat: Infinity, repeatDelay: 3.8, ease: 'easeInOut' }}
                    className="pointer-events-none absolute inset-y-0 left-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                  />
                )}
                <img src={assets + 'calendar-check.svg'} alt="" className="block size-[5.2cqw]" />
                Save the Date
              </span>
            </motion.a>
          </div>
        </div>
      </div>
      <div aria-hidden="true" className="h-[103.6cqw]" />
    </section>
  )
}
