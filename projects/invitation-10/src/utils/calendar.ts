import { WEDDING_DATA } from '../data/invitationData';

export function getGoogleCalendarUrl(): string {
  const startTime = "20270607T040000Z"; // 9:30 AM IST is 04:00 AM UTC
  const endTime = "20270607T083000Z";   // 2:00 PM IST is 08:30 AM UTC
  
  const title = encodeURIComponent(`Nuptial Mass: ${WEDDING_DATA.groomShortName} & ${WEDDING_DATA.brideShortName}`);
  const details = encodeURIComponent(
    `Mr. and Mrs. Anthonythas Yogeshparan request the honor of your presence at the Nuptial Mass uniting their son Mister Suthaparan Anthonythas Yogeshparan to Miss Krishobana Aloysius Sandrasures in the Sacrament of Holy Matrimony.`
  );
  const location = encodeURIComponent(`${WEDDING_DATA.venueName}, ${WEDDING_DATA.venueAddress}`);

  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${startTime}/${endTime}&details=${details}&location=${location}`;
}

export function downloadIcsFile(): void {
  const icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Suthaparan & Krishobana Wedding//NONSGML v1.0//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    'UID:wedding-suthaparan-krishobana-20270607@aarambhinvites.com',
    'DTSTAMP:20261030T000000Z',
    'DTSTART:20270607T040000Z',
    'DTEND:20270607T083000Z',
    `SUMMARY:Nuptial Mass: ${WEDDING_DATA.groomShortName} & ${WEDDING_DATA.brideShortName}`,
    `DESCRIPTION:Mr. and Mrs. Anthonythas Yogeshparan request the honor of your presence at the Nuptial Mass uniting their son Mister Suthaparan Anthonythas Yogeshparan to Miss Krishobana Aloysius Sandrasures in the Sacrament of Holy Matrimony.`,
    `LOCATION:${WEDDING_DATA.venueName}, ${WEDDING_DATA.venueAddress}`,
    'STATUS:CONFIRMED',
    'END:VEVENT',
    'END:VCALENDAR'
  ].join('\r\n');

  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const url = window.URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', 'Suthaparan-Krishobana-Wedding.ics');
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

