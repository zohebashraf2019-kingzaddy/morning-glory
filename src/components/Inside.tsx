'use client';
import Image from 'next/image';
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { business } from '@/config/business';
import { ingredients } from '@/data/ingredients';
import { itemById, money, photoSize } from '@/data/menu';
import type { Dict, Lang } from '@/i18n/dict';
import { gsap, reduced, ScrollTrigger } from '@/lib/motion';

const stages = [
  { id: 'morning-bliss', bg: '#f49a2c', word: '#ffd88c', dir: 1 },
  { id: 'mangonada', bg: '#e9682f', word: '#ffab6e', dir: -1 },
  { id: 'glory-bowl', bg: '#f3a59a', word: '#fdd3c8', dir: 1 },
];
const from = [[-1.1, -0.5], [1.1, -0.35], [-0.9, 0.7], [1, 0.7], [0.1, -1.1], [-1.2, 0.1], [1.2, 0.2]];

/** Scroll-driven: each ingredient lands in the cup as its name lights up. */
export function Inside({ t, lang }: { t: Dict; lang: Lang }) {
  const root = useRef<HTMLElement>(null);
  const [live, setLive] = useState(false);
  useEffect(() => { if (!reduced()) setLive(true); }, []);

  useEffect(() => {
    if (!live) return;
    const el = root.current!;
    const ctx = gsap.context(() => {
      const pin = el.querySelector('.inside-pin')!;
      const tl = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: el, start: 'top top', end: 'bottom bottom', scrub: 0.6, invalidateOnRefresh: true } });
      gsap.utils.toArray<HTMLElement>('.inside-stage').forEach((s, i) => {
        const at = i * 10, last = i === stages.length - 1; const d = stages[i].dir;
        const lines = s.querySelectorAll<HTMLElement>('[data-line]'), n = lines.length;
        if (i) tl.set(s, { visibility: 'visible' }, at - 0.6);
        if (i) tl.to(pin, { backgroundColor: stages[i].bg, duration: 1.2 }, at - 1);
        const nm = s.querySelector<HTMLElement>('.inside-name')!;
        tl.fromTo(nm, { x: () => (d > 0 ? window.innerWidth * (i ? 1 : 0.06) : -nm.offsetWidth) }, { x: () => (d > 0 ? -nm.offsetWidth : window.innerWidth), duration: 11 }, at - 0.6);
        if (i) { tl.fromTo(s.querySelector('[data-mv]'), { yPercent: 130, rotation: 10 * d }, { yPercent: 0, rotation: 0, duration: 1.4, ease: 'power2.out' }, at - 0.5); tl.fromTo(s.querySelector('[data-panel]'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.6 }, at + 0.1); }
        lines.forEach((l, k) => {
          const a = at + 1 + (k * 6.4) / n;
          tl.fromTo(l, { opacity: 0.62 }, { opacity: 1, duration: 0.5 }, a + 0.7);
          const p = s.querySelector<HTMLElement>(`[data-p="${l.dataset.line}"] [data-b]`);
          if (p) { const [x, y] = from[k % from.length]; tl.fromTo(p, { x: () => x * window.innerWidth * 0.62, y: () => y * window.innerHeight * 0.75, rotation: x * 260, scale: 1.25, autoAlpha: 1 }, { x: 0, y: 0, rotation: 0, scale: 0.45, duration: 1.5, ease: 'power1.in' }, a - 0.5).set(p, { autoAlpha: 0 }, a + 1); tl.fromTo(s.querySelector('[data-pop]'), { scale: 1 }, { scale: 1.035, duration: 0.18, yoyo: true, repeat: 1, immediateRender: false }, a + 0.9); }
        });
        tl.to(s.querySelector('[data-mv]'), { rotation: 5 * d, duration: 1.4 }, at + 7.6);
        if (!last) { tl.to(s.querySelector('[data-mv]'), { yPercent: -150, rotation: -8 * d, duration: 1.3, ease: 'power2.in' }, at + 8.8); tl.to(s.querySelector('[data-panel]'), { autoAlpha: 0, duration: 0.5 }, at + 9); tl.set(s, { visibility: 'hidden' }, at + 10.3); }
      });
    }, el);
    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, [live]);

  return (
    <section ref={root} className="inside" data-live={live} aria-label={t.inside.title}>
      <div className="inside-pin" style={{ backgroundColor: stages[0].bg }}>
        {stages.map((s, i) => {
          const item = itemById(s.id); const [w, h] = photoSize[item.photo!];
          return (
            <div key={s.id} className="inside-stage" style={{ '--stage': s.bg, ...(live ? {} : { backgroundColor: s.bg }) } as CSSProperties}>
              <span aria-hidden="true" className="inside-name" style={{ color: s.word }}>{item.name[lang]}</span>
              {item.ingredients.map((k) => { const g = ingredients[k] as { img?: string }; return g.img ? <span key={k} data-p={k} className="inside-piece" aria-hidden="true"><span data-b className="block"><Image src={`/img/ing/${g.img}.webp`} alt="" width={440} height={440} sizes="13rem" className="h-auto w-full" /></span></span> : null; })}
              <div className="inside-img" data-hand={item.photo === 'mangonada'}><div data-mv><div data-pop><Image src={`/img/prod/${item.photo}.webp`} alt="" width={w} height={h} sizes="(max-width: 767px) 70vw, 36rem" /></div></div></div>
              <div data-panel className="relative z-[4] px-5 max-md:pt-8 md:absolute md:left-[3.5vw] md:top-1/2 md:w-[min(38vw,30rem)] md:-translate-y-1/2 md:px-0 max-md:in-data-[live=true]:absolute max-md:in-data-[live=true]:inset-x-0">
                {i === 0 ? <h2 className="font-display text-[clamp(1.5rem,2.4vw,2.2rem)] max-md:mb-1">{t.inside.title}</h2> : null}
                <h3 className="sr-only">{item.name[lang]}</h3>
                <ul className="font-display text-[clamp(1.45rem,3.9vw,3.7rem)] leading-[1.14] max-md:flex max-md:flex-wrap max-md:gap-x-4">
                  {item.ingredients.map((k) => <li key={k} data-line={k}>{ingredients[k][lang]}</li>)}
                </ul>
                <a href={business.links.order} target="_blank" rel="noopener" className="btn btn-solid mt-3 max-md:!min-h-11 md:mt-7">{t.inside.order} {item.name[lang]}, {money(item.price)}</a>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
