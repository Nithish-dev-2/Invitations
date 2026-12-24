import type { EventInfo } from '../../../config/content'

const month = new Intl.DateTimeFormat('en-GB', {day:'2-digit',month:'short',year:'numeric',timeZone:'UTC'})

export function localDate(day:string) {
  return month.format(new Date(day+'T12:00:00Z'))
}
export function localTime(value:string) {
  const [hours, minutes] = value.split(':')
  const hour = Number(hours)
  return (hour % 12 || 12) + ':' + minutes + (hour < 12 ? ' AM' : ' PM')
}
export function directions(info:EventInfo) {
  const query = info.venue + ', ' + info.address.join(' ')
  return info.mapUrl.trim() || 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(query)
}
