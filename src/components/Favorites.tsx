'use client';
import { useRef } from 'react';
import { business } from '@/config/business';
import { ingredients } from '@/data/ingredients';
import { categories, favoriteOrder, menu, money } from '@/data/menu';
import type { Dict, Lang } from '@/i18n/dict';
import { reduced } from '@/lib/motion';
import { ItemArt } from './ItemArt';

export function Favorites({ t, lang }: { t: Dict; lang: Lang }) {
  const track = useRef<HTMLUListElement>(null);
  const drag = useRef<{ x: number; l: number; moved: boolean } | null>(null);
  const items = menu.filter((m) => m.featured).sort((a, b) => (favoriteOrder.indexOf(a.id) + 99) % 99 - (favoriteOrder.indexOf(b.id) + 99) % 99);
  const by = (d: number) => track.current?.scrollBy({ left: d * 416, behavior: reduced() ? 'auto' : 'smooth' });
  const arrow = 'grid size-13 place-items-center rounded-full bg-forest text-paper hover:bg-leaf';
  return (
    <section id="favorites" className="bg-paper py-20 md:py-32">
      <div className="wrap mb-10 flex items-end justify-between gap-6">
        <div><h2 className="title">{t.fav.title}</h2><p className="mt-3 text-lg">{t.fav.body}</p></div>
        <div className="hidden gap-2 md:flex">
          <button type="button" className={arrow} aria-label={t.fav.prev} onClick={() => by(-1)}><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 4l-8 8 8 8" /></svg></button>
          <button type="button" className={arrow} aria-label={t.fav.next} onClick={() => by(1)}><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 4l8 8-8 8" /></svg></button>
        </div>
      </div>
      <ul ref={track} className="fav-track md:cursor-grab"
        onPointerDown={(e) => { if (e.pointerType === 'mouse' && e.button === 0) drag.current = { x: e.clientX, l: track.current!.scrollLeft, moved: false }; }}
        onPointerMove={(e) => { const d = drag.current; if (!d) return; const m = e.clientX - d.x; if (!d.moved && Math.abs(m) > 6) { d.moved = true; track.current!.classList.add('dragging'); track.current!.setPointerCapture(e.pointerId); } if (d.moved) track.current!.scrollLeft = d.l - m; }}
        onPointerUp={() => { drag.current = null; track.current!.classList.remove('dragging'); }} onPointerCancel={() => { drag.current = null; track.current!.classList.remove('dragging'); }} onDragStart={(e) => e.preventDefault()}>
        {items.map((m) => (
          <li key={m.id} className="fav lift flex flex-col">
            <div style={{ background: categories.find((c) => c.id === m.category)!.field }}><ItemArt item={m} className="h-[min(58vh,29rem)]" /></div>
            <div className="flex items-baseline justify-between gap-4 pt-5"><h3 className="text-[1.8rem]">{m.name[lang]}</h3><p className="font-display text-xl">{money(m.price)}</p></div>
            <p className="mt-1.5 mb-4 leading-snug">{m.ingredients.map((k) => ingredients[k][lang]).join(', ')}</p>
            {m.available ? <a href={business.links.order} target="_blank" rel="noopener" className="btn btn-solid mt-auto self-start">{t.fav.order}<span className="sr-only">&nbsp;{m.name[lang]}</span></a> : <p className="mt-auto font-semibold">{t.menu.soldOut}</p>}
          </li>
        ))}
      </ul>
    </section>
  );
}
