import { useLayoutEffect } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

const dir = import.meta.env.BASE_URL + 'opening/'
const type = [
  ['CoverDisplay', 'ELEGANT.otf', '400', 'normal', 'opentype'],
  ['CoverDate', 'bodoni-moda-latin-400-normal.woff2', '400', 'normal', 'woff2'],
  ['CoverScript', 'cormorant-garamond-latin-500-italic.woff2', '500', 'italic', 'woff2'],
  ['CoverCaps', 'cinzel-latin-600-normal.woff2', '600', 'normal', 'woff2'],
] as const
const registered = new Set<string>()
const curve = [0.22, 1, 0.36, 1] as const
const heading = 'You are invited'

export function OpeningContent({ onOpen, opening = false }: { onOpen: () => void; opening?: boolean }) {
  const reduced = !!useReducedMotion()

  useLayoutEffect(() => {
    if (typeof FontFace === 'undefined') return
    for (const [family, file, weight, style, format] of type) {
      if (registered.has(family)) continue
      const face = new FontFace(family, 'url("' + dir + file + '") format("' + format + '")',
        { weight, style, display: 'swap' })
      document.fonts.add(face)
      registered.add(family)
      void face.load().catch(() => {
        registered.delete(family)
        document.fonts.delete(face)
      })
    }
  }, [])

  return (
    <div data-opening-content="" className="absolute inset-0 z-10 select-none bg-[radial-gradient(ellipse_39%_43%_at_50%_48%,rgba(33,12,4,0.25)_0%,rgba(37,11,2,0.15)_69%,transparent_100%)] text-center text-[#ffefd5] [container-type:size] [font-family:CoverCaps,Georgia,serif] [text-shadow:0_1px_4px_#381100]">
      <div className="absolute left-1/2 top-[31.2%] w-[min(27cqw,12.4cqh)] -translate-x-1/2 -translate-y-1/2">
        <motion.img
          src={dir + 'cs-02-vine.svg'}
          alt="Charu Nethra and Sai Krishna"
          width={921}
          height={891}
          draggable={false}
          initial={reduced ? false : { opacity: 0, y: 12, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={reduced ? { duration: 0 } : { duration: 0.92, delay: 0.1, ease: curve }}
          className="block h-auto w-full drop-shadow-[0_1px_3px_#321206]"
        />
      </div>

      <div className="absolute inset-x-0 top-[45%] -translate-y-1/2">
        <motion.p
          initial={reduced ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={reduced ? { duration: 0 } : { duration: 0.72, delay: 0.34, ease: curve }}
          className="m-0 whitespace-nowrap text-[length:min(2.38cqw,1.2cqh)] font-semibold uppercase leading-none tracking-[0.18em]"
        >
          With all our hearts
        </motion.p>
      </div>

      <div aria-hidden="true" className="absolute inset-x-0 top-[48.5%] flex -translate-y-1/2 items-center justify-center gap-[3.45cqw]">
        <motion.span
          initial={reduced ? false : { scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={reduced ? { duration: 0 } : { duration: 0.7, delay: 0.48, ease: curve }}
          className="h-px w-[8.55cqw] origin-right bg-gradient-to-r from-transparent to-[#ecc58b]"
        />
        <motion.span
          initial={reduced ? false : { scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={reduced ? { duration: 0 } : { duration: 0.48, delay: 0.42, ease: curve }}
          className="size-[0.97cqw] rotate-45 bg-[#ffdf9f]"
        />
        <motion.span
          initial={reduced ? false : { scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={reduced ? { duration: 0 } : { duration: 0.7, delay: 0.48, ease: curve }}
          className="h-px w-[8.55cqw] origin-left bg-gradient-to-l from-transparent to-[#ecc58b]"
        />
      </div>

      <div className="absolute inset-x-0 top-[53.9%] -translate-y-1/2">
        <h1 aria-label={heading} className="m-0 whitespace-nowrap text-[length:min(9.5cqw,4.65cqh)] font-normal leading-none tracking-[-0.015em] [font-family:CoverDisplay,Italiana,Georgia,serif]">
          {Array.from(heading).map((char, i) => (
            <motion.span
              key={i}
              aria-hidden="true"
              className="inline-block"
              initial={reduced ? false : { opacity: 0, y: 10, filter: 'blur(4px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={reduced ? { duration: 0 } : { duration: 0.62, delay: 0.5 + i * 0.04, ease: curve }}
            >
              {char === ' ' ? '\u00a0' : char}
            </motion.span>
          ))}
        </h1>
      </div>

      <div className="absolute inset-x-0 top-[59.3%] -translate-y-1/2">
        <motion.p
          initial={reduced ? false : { opacity: 0, clipPath: 'inset(0 100% 0 0)' }}
          animate={{ opacity: 1, clipPath: 'inset(0 0% 0 0)' }}
          transition={reduced ? { duration: 0 } : { duration: 0.85, delay: 0.88, ease: curve }}
          className="m-0 whitespace-nowrap text-[length:min(5cqw,2.45cqh)] font-medium italic leading-none [font-family:CoverScript,Georgia,serif]"
        >
          to celebrate with us
        </motion.p>
      </div>

      <div className="absolute inset-x-0 top-[66.2%] -translate-y-1/2">
        <motion.time
          dateTime="2027-02-11"
          initial={reduced ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={reduced ? { duration: 0 } : { duration: 0.72, delay: 1.06, ease: curve }}
          className="block font-roman text-[length:min(6.4cqw,3.2cqh)] font-medium leading-none tracking-[0.06em] text-[#ffefd5]"
        >
          11.02.2027
        </motion.time>
      </div>

      <div className="absolute left-1/2 top-[73.9%] w-[64%] -translate-x-1/2 -translate-y-1/2">
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 14, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={reduced ? { duration: 0 } : { duration: 0.78, delay: 1.24, ease: curve }}
        >
          <button
            type="button"
            onClick={onOpen}
            disabled={opening}
            className="flex min-h-[44px] w-full touch-manipulation items-center justify-center rounded-full border-0 bg-transparent p-0 outline-offset-2 focus-visible:outline-2 focus-visible:outline-[#fff4d6] disabled:cursor-default"
          >
            <span className="relative flex h-[min(12.3cqw,6.05cqh)] w-full items-center justify-center overflow-hidden rounded-full border border-[#fff3cb]/65 bg-gradient-to-r from-[#f6e4b8] via-[#f2dfae] to-[#e7cf98] text-[length:min(2.3cqw,1.15cqh)] font-semibold uppercase leading-none tracking-[0.15em] text-[#6f401e] shadow-[0_3px_12px_#34140552] [text-shadow:none] motion-safe:transition-transform motion-safe:active:scale-[0.98]">
              {!reduced && !opening && (
                <motion.span
                  aria-hidden="true"
                  initial={{ x: '-140%' }}
                  animate={{ x: '240%' }}
                  transition={{ duration: 1.4, delay: 2.1, repeat: Infinity, repeatDelay: 3.4, ease: 'easeInOut' }}
                  className="pointer-events-none absolute inset-y-0 left-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/45 to-transparent"
                />
              )}
              <span aria-hidden="true" className="absolute left-[10%] size-[0.74cqw] rotate-45 bg-[#915d25]" />
              <span className="relative">Open the Invitation</span>
              <span aria-hidden="true" className="absolute right-[10%] size-[0.74cqw] rotate-45 bg-[#915d25]" />
            </span>
          </button>
        </motion.div>
      </div>
    </div>
  )
}

// For a project that already animates its door layers, use just OpeningContent inside that stage.
export default function OpeningCover({ onOpen, opening = false }: { onOpen: () => void; opening?: boolean }) {
  return (
    <section className="relative isolate mx-auto h-[100svh] w-full max-w-[480px] overflow-hidden bg-[#54280c]">
      <img src={dir + 'doors.webp'} alt="" width={830} height={1896} fetchPriority="high"
        className="pointer-events-none absolute inset-0 block h-full w-full select-none object-fill saturate-[0.92]" />
      <OpeningContent onOpen={onOpen} opening={opening} />
    </section>
  )
}
