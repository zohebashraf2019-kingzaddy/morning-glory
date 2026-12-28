'use client';
import { useEffect, useState } from 'react';
import { fill, type Dict } from '@/i18n/dict';
import { status } from '@/lib/hours';

export function OpenStatus({ t, className = '' }: { t: Dict['intro']; className?: string }) {
  const [s, set] = useState<ReturnType<typeof status> | undefined>();
  useEffect(() => { const f = () => set(status()); f(); const id = setInterval(f, 60_000); return () => clearInterval(id); }, []);
  const text = !s ? t.daily : s.open ? fill(t.openNow, { t: s.until }) : fill(t.opens, { t: s.at, d: s.inDays === 0 ? t.today : s.inDays === 1 ? t.tomorrow : t.days[s.day] });
  return <span className={className}><span aria-hidden="true" className={`mr-2.5 inline-block size-3 rounded-full ${s?.open ? 'bg-[#4c8a3f]' : 'bg-gold'}`} />{text}</span>;
}
