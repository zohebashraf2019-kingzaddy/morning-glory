'use client';
import { useMemo, useRef, useState } from 'react';
import { business } from '@/config/business';
import { ingredients } from '@/data/ingredients';
import { categories, menu, money, type CategoryId, type MenuItem } from '@/data/menu';
import { fill, type Dict, type Lang } from '@/i18n/dict';
import { gsap, reduced, ScrollTrigger } from '@/lib/motion';
import { ItemArt } from './ItemArt';
import { lockScroll } from './SmoothScroll';

const plain = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

export function Menu({ t, lang }: { t: Dict; lang: Lang }) {
  const [cat, setCat] = useState<CategoryId | 'all'>('all');
  const [q, setQ] = useState('');
  const [item, setItem] = useState<MenuItem | null>(null);
  const dlg = useRef<HTMLDialogElement>(null);
  const list = useRef<HTMLDivElement>(null);

  const shown = useMemo(() => {
    const words = plain(q).split(/\s+/).filter(Boolean);
    return menu.filter((m) => {
      if (cat !== 'all' && m.category !== cat) return false;
      const c = categories.find((x) => x.id === m.category)!;
      const hay = plain([m.name.en, m.name.es, c.name.en, c.name.es, ...m.ingredients.flatMap((k) => [ingredients[k].en, ingredients[k].es])].join(' '));
      return words.every((w) => hay.includes(w));
    });
  }, [cat, q]);

  const settle = () => requestAnimationFrame(() => {
    ScrollTrigger.refresh();
    if (!reduced() && list.current) gsap.fromTo(list.current.querySelectorAll('[data-card]'), { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.4, stagger: { amount: 0.25 }, ease: 'power2.out', clearProps: 'all' });
  });
  const pick = (c: CategoryId | 'all') => { setCat(c); settle(); };
  const open = (m: MenuItem) => { setItem(m); dlg.current?.showModal(); lockScroll(true); };
  const wash = cat === 'all' ? '#fbf5e3' : categories.find((c) => c.id === cat)!.wash;
  const field = (m: MenuItem) => categories.find((c) => c.id === m.category)!.field;
  const list_ = (m: MenuItem) => m.ingredients.map((k) => ingredients[k][lang]).join(', ');

  return (
    <section id="menu" className="py-20 transition-colors duration-700 md:py-32" style={{ background: wash }}>
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="title">{t.menu.title}</h2>
          <div className="relative w-full md:w-88">
            <label htmlFor="menu-q" className="mb-1.5 block font-semibold">{t.menu.search}</label>
            <input id="menu-q" type="search" value={q} onChange={(e) => setQ(e.target.value)} autoComplete="off" className="field [&::-webkit-search-cancel-button]:hidden" />
            {q ? <button type="button" aria-label={t.menu.clear} onClick={() => setQ('')} className="absolute bottom-0.5 right-1 grid size-11 place-items-center"><svg width="16" height="16" viewBox="0 0 22 22" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true"><path d="M3 3l16 16M19 3L3 19" /></svg></button> : null}
          </div>
        </div>
      </div>

      <div className="sticky top-[4.5rem] z-20 mt-8 transition-colors duration-700" style={{ background: wash }}>
        <div className="wrap max-md:!w-full">
          <div role="group" aria-label={t.menu.filter} className="flex gap-2 overflow-x-auto py-3 [scrollbar-width:none] max-md:px-5 lg:flex-wrap">
            {[{ id: 'all' as const, name: { en: t.menu.all, es: t.menu.all } }, ...categories].map((c) => (
              <button key={c.id} type="button" aria-pressed={cat === c.id} onClick={() => pick(c.id)} className={`min-h-11 shrink-0 rounded-full px-4.5 font-semibold transition-colors ${cat === c.id ? 'bg-forest text-paper' : 'hover:bg-forest/10'}`}>{c.name[lang]}</button>
            ))}
          </div>
        </div>
      </div>

      <div className="wrap" ref={list}>
        <p role="status" className="mt-4">{shown.length === 1 ? t.menu.count1 : fill(t.menu.count, { n: shown.length })}</p>
        {shown.length === 0 ? (
          <div className="py-20"><p className="font-display text-3xl">{fill(t.menu.none, { q })}</p><p className="mt-3">{t.menu.noneHelp}</p><button type="button" className="btn btn-solid mt-6" onClick={() => { setQ(''); pick('all'); }}>{t.menu.showAll}</button></div>
        ) : <div className="grid grid-cols-2 gap-x-4 md:grid-cols-3 md:gap-x-6 xl:grid-cols-4">{categories.map((c) => {
          const its = shown.filter((m) => m.category === c.id); if (!its.length) return null;
          return (
            <div key={c.id} className={`mt-12 first:mt-6 ${its.length > 1 || c.id === 'extras' || cat !== 'all' || q ? 'col-span-full' : ''}`}>
              <h3 className="mb-5 text-[clamp(1.9rem,3vw,2.7rem)]">{c.name[lang]}</h3>
              {c.id === 'extras' ? (
                <ul className="grid gap-x-10 border-t-[1.5px] border-forest sm:grid-cols-2">
                  {its.map((m) => <li key={m.id} data-card className="flex justify-between gap-4 border-b border-forest/30 py-4 text-lg"><span className="font-semibold">{m.name[lang]}{m.available ? '' : ` (${t.menu.soldOut})`}</span><span>{money(m.price)}</span></li>)}
                </ul>
              ) : (
                <ul className={`grid gap-x-4 gap-y-9 md:gap-x-6 ${its.length > 1 || cat !== 'all' || q ? 'grid-cols-2 md:grid-cols-3 xl:grid-cols-4' : ''}`}>
                  {its.map((m) => (
                    <li key={m.id} data-card className="lift relative">
                      <div style={{ background: field(m) }} className={m.available ? '' : 'opacity-50'}><ItemArt item={m} className="aspect-[4/5]" sizes="(max-width: 767px) 45vw, 19rem" /></div>
                      <div className="mt-3 flex flex-wrap items-baseline justify-between gap-x-3">
                        <h4 className="font-display text-xl leading-tight md:text-2xl"><button type="button" onClick={() => open(m)} aria-haspopup="dialog" className="text-left after:absolute after:inset-0">{m.name[lang]}</button></h4>
                        <p className="font-bold">{money(m.price)}</p>
                      </div>
                      <p className="mt-1 text-[.95rem] leading-snug">{list_(m)}</p>
                      {!m.available ? <p className="mt-1.5 font-bold">{t.menu.soldOut}</p> : m.featured ? <p className="absolute left-0 top-0 bg-sun px-2.5 py-1 text-sm font-bold">{t.menu.favorite}</p> : null}
                    </li>
                  ))}
                </ul>
              )}
              {c.id === 'juices' ? <p className="mt-6 max-w-[62ch] text-[.95rem]">{t.menu.raw}</p> : null}
            </div>
          );
        })}</div>}
        <div className="mt-14 flex flex-wrap items-center gap-x-8 gap-y-5">
          <a href={business.links.order} target="_blank" rel="noopener" className="btn btn-solid">{t.menu.order}</a>
          <p className="max-w-[58ch] text-[.95rem]">{t.menu.prices}</p>
        </div>
      </div>

      <dialog ref={dlg} data-lenis-prevent aria-labelledby="item-name" onClose={() => lockScroll(false)} onClick={(e) => { if (e.target === dlg.current) dlg.current?.close(); }} className="max-h-[92dvh] w-[min(100%-1.5rem,58rem)] max-w-none overflow-y-auto bg-paper text-forest">
        {item ? (
          <div className="grid md:grid-cols-2">
            <div style={{ background: field(item) }}><ItemArt item={item} className="h-[40dvh] md:h-[34rem]" /></div>
            <div className="flex flex-col p-6 md:p-10">
              <h3 id="item-name" className="pr-12 text-4xl md:text-5xl">{item.name[lang]}</h3>
              <p className="mt-3 font-display text-2xl">{money(item.price)}</p>
              <ul className="my-6 text-lg">{item.ingredients.map((k) => <li key={k} className="border-b border-forest/20 py-1.5 first-letter:uppercase">{ingredients[k][lang]}</li>)}</ul>
              {item.category === 'juices' ? <p className="mb-5 text-[.95rem]">{t.menu.raw}</p> : null}
              {!item.photo ? <p className="mb-5 text-[.95rem]">{t.menu.illustrated}</p> : null}
              {item.available ? <a href={business.links.order} target="_blank" rel="noopener" className="btn btn-solid mt-auto">{t.menu.order}</a> : <p className="mt-auto font-bold">{t.menu.soldOut}</p>}
            </div>
          </div>
        ) : null}
        <button type="button" aria-label={t.menu.closeItem} onClick={() => dlg.current?.close()} className="absolute right-3 top-3 grid size-11 place-items-center rounded-full bg-paper"><svg width="20" height="20" viewBox="0 0 22 22" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true"><path d="M3 3l16 16M19 3L3 19" /></svg></button>
      </dialog>
    </section>
  );
}
