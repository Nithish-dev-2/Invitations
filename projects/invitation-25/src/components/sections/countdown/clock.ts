import { useEffect, useState } from 'react'

export function remaining(target: number, now = Date.now()) {
  return Math.max(0, Math.ceil((target - now) / 1000))
}

export function parts(total: number) {
  return [Math.floor(total / 86400), Math.floor(total / 3600) % 24,
    Math.floor(total / 60) % 60, total % 60].map(value => String(value).padStart(2, '0'))
}

export function useClock(iso: string, active: boolean) {
  const target = Date.parse(iso)
  if (!Number.isFinite(target)) throw new Error('A valid ISO ceremony date and time is required.')
  const [seconds, setSeconds] = useState(() => remaining(target))
  useEffect(() => {
    if (!active) return
    let timer: number | undefined
    const tick = () => {
      if (timer !== undefined) window.clearTimeout(timer)
      const now = Date.now()
      const left = remaining(target, now)
      setSeconds(left)
      // Recompute from absolute time, including on wake, and stop exactly at zero.
      if (left > 0) timer = window.setTimeout(tick, (target - now - 1) % 1000 + 8)
    }
    tick()
    window.addEventListener('pageshow', tick)
    window.addEventListener('focus', tick)
    return () => {
      window.clearTimeout(timer)
      window.removeEventListener('pageshow', tick)
      window.removeEventListener('focus', tick)
    }
  }, [active, target])
  return seconds
}
