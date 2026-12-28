import { business } from '@/config/business';

const mins = (t: string) => { const [h, m] = t.split(':').map(Number); return h * 60 + m; };
export const clock = (t: string) => { const [h, m] = t.split(':').map(Number); return `${h % 12 || 12}${m ? `:${String(m).padStart(2, '0')}` : ''} ${h < 12 ? 'AM' : 'PM'}`; };

/** Opening status in the shop's own time zone, whatever the visitor's clock says. */
export function status(now = new Date()): { open: true; until: string } | { open: false; inDays: number; day: number; at: string } | null {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: business.timeZone, weekday: 'short', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' }).formatToParts(now).map((x) => [x.type, x.value]));
  const day = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(p.weekday);
  const t = Number(p.hour) * 60 + Number(p.minute);
  const h = business.hours[day];
  if (h && t >= mins(h.open) && t < mins(h.close)) return { open: true, until: clock(h.close) };
  for (let i = 0; i < 8; i++) {
    const d = (day + i) % 7; const n = business.hours[d];
    if (n && (i > 0 || t < mins(n.open))) return { open: false, inDays: i, day: d, at: clock(n.open) };
  }
  return null;
}
