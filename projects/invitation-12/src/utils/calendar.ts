export function getGoogleCalendarUrl(): string {
  // 24 July 2027, 12:30 PM IST = 07:00 UTC, to 4:30 PM IST = 11:00 UTC
  const startTime = "20270724T070000Z";
  const endTime = "20270724T110000Z";

  const title = encodeURIComponent("Wedding & Nikkah: Dr. Shafeeq & Amal Diya");
  const details = encodeURIComponent(
    "Together with their families (Bride Team - Muhammed Haneefa & Shahina), you are cordially invited to celebrate the Nikkah & Wedding Reception of Dr. Shafeeq and Amal Diya on Saturday, July 24, 2027.\n\nNikkah: 12:30 PM\nWedding Luncheon: 1:00 PM onwards\nVenue: Majestic Ceremonials Convention Center, Koprakalam, Thalikulam, Thrissur."
  );
  const location = encodeURIComponent("Majestic Ceremonials Convention Center, Koprakalam, Thalikulam, Thrissur, Kerala");

  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${startTime}/${endTime}&details=${details}&location=${location}`;
}

export function downloadIcsFile(): void {
  const icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Dr Shafeeq & Amal Diya Wedding//NONSGML v1.0//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    'UID:wedding-shafeeq-amal-20270724@invitation.com',
    'DTSTAMP:20270701T000000Z',
    'DTSTART:20270724T070000Z',
    'DTEND:20270724T110000Z',
    'SUMMARY:Wedding & Nikkah: Dr. Shafeeq & Amal Diya',
    'DESCRIPTION:You are warmly invited to the Nikkah & Wedding Feast of Dr. Shafeeq & Amal Diya on Saturday, 24 July 2027 at Majestic Ceremonials Convention Center, Koprakalam, Thalikulam, Thrissur.',
    'LOCATION:Majestic Ceremonials Convention Center, Koprakalam, Thalikulam, Thrissur, Kerala',
    'STATUS:CONFIRMED',
    'END:VEVENT',
    'END:VCALENDAR'
  ].join('\r\n');

  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const url = window.URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', 'Dr-Shafeeq-Amal-Diya-Wedding.ics');
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

