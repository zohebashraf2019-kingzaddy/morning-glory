/** Every business fact on the site comes from here. Edit once, updates everywhere. */
export const business = {
  name: 'Morning Glory',
  legalLine: 'Morning Glory Juice Bar',
  phone: { display: '(775) 519-2265', href: 'tel:+17755192265', e164: '+1-775-519-2265' },
  address: { street: '800 W 2nd St #105', city: 'Reno', region: 'NV', zip: '89503', country: 'US' },
  timeZone: 'America/Los_Angeles',
  /** 24h times, Sunday first. Use null for a closed day. */
  hours: [
    { open: '08:00', close: '15:00' },
    { open: '08:00', close: '15:00' },
    { open: '08:00', close: '15:00' },
    { open: '08:00', close: '15:00' },
    { open: '08:00', close: '15:00' },
    { open: '08:00', close: '15:00' },
    { open: '08:00', close: '15:00' },
  ] as ({ open: string; close: string } | null)[],
  links: {
    order: 'https://www.doordash.com/store/morning-glory-reno-24974417/22571348/',
    instagram: 'https://www.instagram.com/morningglory.juice/',
    facebook: 'https://www.facebook.com/MorningGlory775/',
    reviews: 'https://share.google/S5xIOxLF14QosBpww',
    directions:
      'https://www.google.com/maps/dir/?api=1&destination=Morning+Glory%2C+800+W+2nd+St+%23105%2C+Reno%2C+NV+89503',
    mapEmbed:
      'https://www.google.com/maps?q=Morning+Glory%2C+800+W+2nd+St+%23105%2C+Reno%2C+NV+89503&z=15&output=embed',
  },
  credit: { label: 'Nexora Digital LLC', href: 'https://www.nexoradigital.live' },
} as const;

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : 'http://localhost:3000');
