import { eventLabels, names, weddingEvents } from '../../../config/content'

const ceremonyEvent = weddingEvents.find((item) => item.id === 'ceremony')

// The only time input. Keep the Penang offset when editing the local ceremony time.
export const wedding = {
  ceremony: ceremonyEvent
    ? `${ceremonyEvent.date}T${ceremonyEvent.start}:00${eventLabels.utcOffset}`
    : '2027-02-12T17:00:00+08:00',
  couple: names,
}

export const copy = {
  intro: 'Counting down to',
  title: 'Forever',
  units: ['Days', 'Hours', 'Minutes', 'Seconds'],
  bless: 'Send a blessing',
  replay: 'Replay the countdown animation',
  music: 'Play music',
  pause: 'Pause music',
  musicError: 'Music is unavailable',
  timer: 'Time until the wedding ceremony',
  arrived: 'The wedding countdown is complete.',
  close: 'Close',
  message: 'Your blessing',
  placeholder: 'Write a wish for the couple…',
  share: 'Share',
  copy: 'Copy message',
  copied: 'Copied. Paste your wish into a message to the couple.',
  copyManual: 'Your message is selected. Use your device’s Copy command.',
  shareFailed: 'Sharing is unavailable. Copy your message instead.',
  shareTitle: 'A wedding blessing',
  initialWish: 'Wishing you both a lifetime of love, laughter and happiness together.',
}

export function ceremonyDate(iso: string) {
  // Keep the event's calendar day even when guests are in another time zone.
  return new Intl.DateTimeFormat('en-GB', {
    day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Kuala_Lumpur',
  }).format(new Date(iso))
}
