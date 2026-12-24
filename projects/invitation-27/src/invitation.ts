export const invitation = {
  groom: 'Sai Krishna Ravuri',
  bride: 'Charu Nethra Giri',
  date: '2027-02-11',
  muhurthamStart: '04:00',
  muhurthamEnd: '05:00',
  openingLines: ['Together with our families', 'we invite you to celebrate our new beginning'],
  eyebrow: 'With all our hearts',
  heading: 'You are invited',
  subtitle: 'to celebrate with us',
  action: 'Open the Invitation',
}

export const art = {
  mobile: `${import.meta.env.BASE_URL}art/entrance-mobile.webp`,
  logo: `${import.meta.env.BASE_URL}art/sc-gold.webp`,
  temple: `${import.meta.env.BASE_URL}art/Hero-Gopuram.webp`,
}

export const motionSettings = {
  entryDelay: 0.18,
  entryDuration: 0.9,
  letterDelay: 0.05,
  letterDuration: 0.54,
  copyExit: 0.35,
  splitAt: 0.22,
  doorDuration: 1.25,
  veilDuration: 0.46,
  travelPercent: 52,
}


// Use the Indian time zone independently of the guest's local time.
export const ceremony = {
  start: new Date(`${invitation.date}T${invitation.muhurthamStart}:00+05:30`),
  end: new Date(`${invitation.date}T${invitation.muhurthamEnd}:00+05:30`),
}

// Seconds from the instant the guest taps Open the Invitation.
export const welcomeTiming = {
  message: 1.05,
  weds: 1.18,
  divider: 1.32,
  groom: 1.41,
  bride: 2.12,
  letterSpread: 0.46,
  tiles: 1.72,
  scroll: 2.16,
}
