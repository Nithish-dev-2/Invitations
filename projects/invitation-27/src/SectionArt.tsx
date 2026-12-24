import { useLayoutEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { useReducedMotion } from 'framer-motion'
import { layers } from './celebration'

// Preserve the original artwork at the upper and lower edges of tall phones.
export function Artwork() {
  const common = 'pointer-events-none absolute inset-x-0 w-full select-none'
  return (
    <div aria-hidden="true" className="absolute inset-0 -z-10 grid grid-rows-[44.444cqw_1fr_111.111cqw]">
      <div className="relative overflow-hidden">
        <img src={layers.warm} alt="" className={common+' top-0 h-[400%]'} />
      </div>
      <div className="relative -my-px overflow-hidden">
        <img src={layers.warm} alt="" className={common+' -top-[200%] h-[800%]'} />
      </div>
      <div className="relative overflow-hidden">
        <img src={layers.warm} alt="" className={common+' bottom-0 h-[160%]'} />
      </div>
    </div>
  )
}

export function Lotus() {
  return (
    <div aria-hidden="true" className="flex items-center justify-center gap-[2.2cqw] text-[#f4c576]">
      <span data-rule-left className="h-px w-[12cqw] origin-right bg-[linear-gradient(90deg,transparent,currentColor)]"/>
      <img data-pop=".24" src={layers.lightLotus} alt="" className="w-[7.2cqw]" />
      <span data-rule-right className="h-px w-[12cqw] origin-left bg-[linear-gradient(270deg,transparent,currentColor)]"/>
    </div>
  )
}

const animPresets: Record<string, gsap.TweenVars> = {
  fade: { autoAlpha: 0, y: 12, duration: 0.78, ease: 'power3.out' },
  soft: { autoAlpha: 0, y: 14, filter: 'blur(4px)', duration: 0.85, ease: 'power3.out' },
  title: { autoAlpha: 0, y: 18, scale: 0.97, filter: 'blur(5px)', duration: 0.96, ease: 'power3.out' },
  numeral: { autoAlpha: 0, scale: 0.9, filter: 'blur(4px)', duration: 0.88, ease: 'power3.out' },
  'wipe-l': { autoAlpha: 0, clipPath: 'inset(0 100% 0 0)', x: -8, duration: 0.96, ease: 'power2.out' },
  'wipe-r': { autoAlpha: 0, clipPath: 'inset(0 0 0 100%)', x: 8, duration: 0.96, ease: 'power2.out' },
  'wipe-c': { autoAlpha: 0, clipPath: 'inset(0 50% 0 50%)', scale: 0.96, duration: 0.92, ease: 'power2.out' },
  'slide-l': { autoAlpha: 0, x: -14, duration: 0.76, ease: 'power3.out' },
  'slide-r': { autoAlpha: 0, x: 14, duration: 0.76, ease: 'power3.out' },
  cta: { autoAlpha: 0, y: 12, scale: 0.97, duration: 0.78, ease: 'power3.out' },
}

// Bespoke one-time section reveal choreographer driven by data-reveal / data-anim hooks.
// Keeps ordinary native touch scrolling and honors prefers-reduced-motion.
export function useReveal() {
  const root = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  useLayoutEffect(() => {
    const el = root.current
    if (!el || reduce || !('IntersectionObserver' in window)) return
    const context = gsap.context(() => {
      const tl = gsap.timeline({ paused: true, defaults: { ease: 'power3.out' } })
      const bg = el.querySelector<HTMLElement>('[data-bg-settle]')
      if (bg) {
        tl.from(bg, { scale: 1.04, duration: 1.65, ease: 'power2.out', clearProps: 'transform' }, 0)
      }
      for (const item of el.querySelectorAll<HTMLElement | SVGElement>('[data-reveal]')) {
        const delay = Number(item.dataset.reveal)
        const preset = animPresets[item.dataset.anim ?? 'fade'] ?? animPresets.fade
        const isSvg = item instanceof SVGElement
        tl.from(item, {
          ...preset,
          ...(isSvg ? { transformOrigin: 'center center', transformBox: 'fill-box' } : {}),
          clearProps: 'opacity,visibility,transform,filter,clipPath',
        }, delay)
      }
      for (const pop of el.querySelectorAll<HTMLElement | SVGElement>('[data-pop]')) {
        const delay = Number(pop.dataset.pop)
        tl.from(pop, {
          autoAlpha: 0, scale: 0, transformOrigin: 'center center', transformBox: 'fill-box',
          duration: 0.62, ease: 'back.out(1.6)', clearProps: 'opacity,visibility,transform',
        }, delay)
      }
      const leftRules = el.querySelectorAll('[data-rule-left]')
      const rightRules = el.querySelectorAll('[data-rule-right]')
      if (leftRules.length) {
        tl.from(leftRules, {
          scaleX: 0, transformOrigin: 'right center', transformBox: 'fill-box',
          duration: 0.72, ease: 'power2.out', clearProps: 'transform',
        }, Number((leftRules[0] as HTMLElement).dataset.ruleDelay ?? 0.34))
      }
      if (rightRules.length) {
        tl.from(rightRules, {
          scaleX: 0, transformOrigin: 'left center', transformBox: 'fill-box',
          duration: 0.72, ease: 'power2.out', clearProps: 'transform',
        }, Number((rightRules[0] as HTMLElement).dataset.ruleDelay ?? 0.34))
      }
      for (const draw of el.querySelectorAll<HTMLElement | SVGElement>('[data-draw]')) {
        const delay = Number(draw.dataset.draw)
        const axis = draw.dataset.axis ?? 'x'
        const origin = draw.dataset.origin ?? (axis === 'y' ? 'top center' : 'left center')
        tl.from(draw, {
          [axis === 'y' ? 'scaleY' : 'scaleX']: 0,
          transformOrigin: origin,
          transformBox: 'fill-box',
          duration: axis === 'y' ? 0.64 : 0.68,
          ease: 'power2.out',
          clearProps: 'transform',
        }, delay)
      }
      const start = () => {
        observer.disconnect()
        tl.play()
      }
      const observer = new IntersectionObserver(entries => {
        if (entries.some(entry => entry.isIntersecting)) start()
      }, { root: el.closest('[data-pages]'), rootMargin: '0px 0px -10% 0px' })
      observer.observe(el)
      el.addEventListener('focusin', start, { once: true })
      return () => {
        el.removeEventListener('focusin', start)
        observer.disconnect()
      }
    }, el)
    return () => context.revert()
  }, [reduce])
  return root
}
