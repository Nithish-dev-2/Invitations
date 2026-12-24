// This module stays independent of React so it can be tested with fixed dates.
export const units = ['Days', 'Hours', 'Minutes', 'Seconds'] as const

export function remaining(target: number, now: number) {
  const seconds = Math.max(0, Math.ceil((target - now) / 1000))
  return [
    Math.floor(seconds / 86400),
    Math.floor(seconds / 3600) % 24,
    Math.floor(seconds / 60) % 60,
    seconds % 60,
  ].map(value => String(value).padStart(2, '0'))
}
