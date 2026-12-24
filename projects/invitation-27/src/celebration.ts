import { ceremony } from './invitation'

export const message = {
  eyebrow: 'With love and gratitude',
  title: 'A Warm Welcome',
  thought: ['When we picture our wedding day,', 'our favourite part is looking up', 'and seeing you there.'],
  heart: ['Your laughter, prayers, and presence', 'have shaped every step of our journey.'],
  invite: ['Please join us in Tirupati', 'as we take our seven steps', 'and begin our life together,', 'with those we hold dearest.'],
  blessing: ['With warm hearts,', 'we await your blessings.'],
  close: 'With love,',
  groom: 'Sai Krishna',
  bride: 'Charu Nethra',
}

export const journey = {
  dinnerStart: new Date('2027-02-10T19:00:00+05:30'),
  venue: 'Rahul Convention Hall',
  address: 'Thiruchanur, Tirupati',
  directions: 'GET DIRECTIONS',
  mapPin: '', // Set to a confirmed URL to override the venue search.
  useOriginalLettering: true,
}

const place = [journey.venue, journey.address, 'Andhra Pradesh', 'India'].join(', ')
export const directions = journey.mapPin || 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(place)

const format = (date: Date, options: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', ...options }).format(date)
const hour = (date: Date) => format(date, {hour:'numeric', minute:'2-digit', hour12:true}).toUpperCase()
function calendar(start: Date) {
  return {
    start,
    weekday: format(start, {weekday:'long'}).toUpperCase(),
    day: format(start, {day:'numeric'}),
    month: format(start, {month:'long', year:'numeric'}).toUpperCase(),
  }
}

export const events = [
  {
    id: 'reception',
    label: 'AN EVENING OF JOY', title: 'Reception', script: '& Dinner',
    ...calendar(journey.dinnerStart), time: hour(journey.dinnerStart) + ' onwards',
    background: import.meta.env.BASE_URL + 'art/reception.webp',
  },
  {
    id: 'wedding',
    label: 'THE SACRED VOWS', title: 'Wedding', script: 'Subha Muhurtham',
    ...calendar(ceremony.start), time: hour(ceremony.start) + ' – ' + hour(ceremony.end),
    background: import.meta.env.BASE_URL + 'art/wedding.webp',
  },
] as const

export const layers = {
  warm: import.meta.env.BASE_URL + 'art/warm-welcome.webp',
  lightLotus: import.meta.env.BASE_URL + 'art/lotus.svg',
}
