import { useEffect, useState } from 'react'
import { remaining, units } from './clock'
import { ceremony } from './invitation'

const target = ceremony.start.getTime()

export function Countdown({ active }: { active: boolean }) {
  const [clock, setClock] = useState(() => {
    const now = Date.now()
    return { previous: now, now }
  })
  useEffect(() => {
    if (!active) return
    let timer: number
    // Recompute from the real clock instead of decrementing a counter. A locked
    // phone may suspend timers. Sync immediately when the page returns.
    const sync = () => {
      window.clearTimeout(timer)
      const time = Date.now()
      setClock(last => ({
        previous: time - last.now > 1600 ? time : last.now,
        now: time,
      }))
      if (time < target && !document.hidden) {
        timer = window.setTimeout(sync, Math.min(target - time, 1000 - time % 1000 + 5))
      }
    }
    sync()
    document.addEventListener('visibilitychange', sync)
    window.addEventListener('pageshow', sync)
    return () => {
      window.clearTimeout(timer)
      document.removeEventListener('visibilitychange', sync)
      window.removeEventListener('pageshow', sync)
    }
  }, [active])

  const { now, previous } = clock
  const digits = remaining(target, now)
  const prior = remaining(target, previous)
  const label = digits.map((value, index) => value + ' ' + units[index]).join(', ')
  return (
    <div role="timer" aria-live="off" aria-label={now >= target ? 'The muhurtham has begun' : 'Time until the muhurtham: ' + label}
      className="mx-auto grid w-[71%] grid-cols-4 gap-[1.85cqw]">
      {units.map((unit, i) => (
        <div key={unit} data-tile aria-hidden="true"
          className="flex h-[15.6cqw] flex-col items-center justify-center gap-[1.25cqw] rounded-[1px] border border-[#c49a6555] bg-[#fff2d9]/95 text-[#482319] shadow-[0_4px_12px_#6439121c]">
          <span className="relative block h-[8.4cqw] w-full overflow-hidden font-script text-[8.1cqw] font-normal leading-none tracking-[-0.02em] [font-variant-numeric:lining-nums_tabular-nums]">
            {/* One compositor animation per changed unit. No frame-by-frame JS for digits. */}
            <span key={digits[i]} className="absolute inset-0">
              {prior[i] !== digits[i] && (
                <span className="absolute inset-0 grid place-items-center opacity-0 motion-safe:animate-tick-out">{prior[i]}</span>
              )}
              <span className={`absolute inset-0 grid place-items-center ${prior[i] !== digits[i] ? 'motion-safe:animate-tick-in' : ''}`}>
                {digits[i]}
              </span>
            </span>
          </span>
          <span className="font-label text-[2.35cqw] font-medium uppercase leading-none tracking-[0.055em]">{unit}</span>
        </div>
      ))}
    </div>
  )
}
