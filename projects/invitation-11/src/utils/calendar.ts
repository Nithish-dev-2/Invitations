export function getGoogleCalendarUrl(): string {
  const startTime = "20261105T040000Z"; // 9:30 AM IST (04:00 AM UTC)
  const endTime = "20261105T153000Z";   // 9:00 PM IST (15:30 PM UTC)
  
  const title = encodeURIComponent("Royal Wedding: Ram & Sita");
  const details = encodeURIComponent(
    "Together with our families, we joyfully invite you to celebrate the sacred wedding ceremony of Ram & Sita on Thursday, November 5, 2026."
  );
  const location = encodeURIComponent("Grand Palace Banquet & Royal Pavilion");

  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${startTime}/${endTime}&details=${details}&location=${location}`;
}

export function downloadIcsFile(): void {
  const icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Ram & Sita Wedding//NONSGML v1.0//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    'UID:wedding-ram-sita-20261105@royalinvites.com',
    'DTSTAMP:20261101T000000Z',
    'DTSTART:20261105T040000Z',
    'DTEND:20261105T153000Z',
    'SUMMARY:Royal Wedding: Ram & Sita',
    'DESCRIPTION:Together with our families, we joyfully invite you to celebrate the sacred wedding ceremony of Ram & Sita on Thursday, November 5, 2026.',
    'LOCATION:Grand Palace Banquet & Royal Pavilion',
    'STATUS:CONFIRMED',
    'END:VEVENT',
    'END:VCALENDAR'
  ].join('\r\n');

  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const url = window.URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', 'Ram-Sita-Wedding.ics');
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
