'use client';
import Image from 'next/image';
import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react';
import { business } from '@/config/business';
import { heroSlides } from '@/data/hero';
import { ingredients } from '@/data/ingredients';
import { itemById, money, photoSize } from '@/data/menu';
import type { Dict, Lang } from '@/i18n/dict';
import { gsap, reduced } from '@/lib/motion';
import { Rays } from './Rays';

/** x, y, size (vw), depth, blurred, in front of the product; then x, y on phones. */
const slots: [number, number, number, number, boolean, boolean, number, number][] = [
  [31, 27, 10, 0.5, false, false, 15, 33],
  [67, 20, 8.5, 0.35, false, false, 85, 27],
  [66.5, 64, 10.5, 0.9, false, true, 82, 57],
  [33, 64, 8, 0.7, false, true, 17, 57],
  [23, 48, 6, 0.3, false, false, 10, 46],
  [79, 32, 6, 0.4, false, false, 91, 42],
  [0, 58, 16, 1.7, true, true, -3, 52],
  [99, 10, 16, 1.5, true, true, 102, 14],
];
const drops = [[27, 36, 12], [38, 17, 8], [61, 12, 14], [73, 52, 10], [29, 57, 9], [58, 80, 11], [42, 82, 7], [76, 22, 7], [18, 33, 8], [64, 41, 6]];
const vars = (s: (typeof heroSlides)[number]) => ({ '--bg': s.bg, '--glow': s.glow, '--word': s.word, '--ink': s.ink }) as Record<string, string>;
const WAIT = 7000;

export function Hero({ t, lang }: { t: Dict; lang: Lang }) {
  const root = useRef<HTMLElement>(null);
  const rays = useRef<HTMLDivElement>(null);
  const tl = useRef<gsap.core.Timeline | null>(null);
  const cur = useRef(0);
  const [active, setActive] = useState(0);
  const [all, setAll] = useState(false); // other slides mount after the first has painted
  const [playing, setPlaying] = useState(true);
  const [hold, setHold] = useState(false);
  const [seen, setSeen] = useState(true);

  const slideEl = (i: number) => root.current?.querySelector<HTMLElement>(`[data-slide="${i}"]`) ?? null;

  /** Ingredients burst out from behind the product to their places. */
  const burst = (el: HTMLElement, tline: gsap.core.Timeline, at: number) => {
    const box = root.current!.getBoundingClientRect();
    const cx = box.width / 2, cy = box.height * 0.46;
    el.querySelectorAll<HTMLElement>('[data-bit]').forEach((b, i) => {
      const p = b.parentElement!.parentElement!;
      tline.fromTo(b, { x: (cx - p.offsetLeft - p.offsetWidth / 2) * 0.9, y: (cy - p.offsetTop - p.offsetHeight / 2) * 0.9, scale: 0.15, rotation: i % 2 ? 160 : -160, autoAlpha: 0 }, { x: 0, y: 0, scale: 1, rotation: 0, autoAlpha: 1, duration: 1.15, ease: 'back.out(1.25)' }, at + i * 0.045);
    });
  };

  const go = useCallback((to: number, dir = 1) => {
    const n = heroSlides.length; const next = (to + n) % n; const prev = cur.current;
    if (next === prev || !root.current) return;
    setAll(true);
    tl.current?.progress(1);
    const s = heroSlides[next];
    cur.current = next; setActive(next);
    document.documentElement.style.setProperty('--hero-ink', s.ink);
    if (reduced()) { Object.entries(vars(s)).forEach(([k, v]) => root.current!.style.setProperty(k, v)); return; }
    requestAnimationFrame(() => {
      const a = slideEl(prev), b = slideEl(next); if (!a || !b || cur.current !== next) return;
      const x = gsap.timeline({ defaults: { ease: 'power3.inOut' }, onComplete: () => { gsap.set(a, { clearProps: 'visibility' }); gsap.set(a.querySelectorAll('[data-word],[data-prod],[data-bit],[data-copy]'), { clearProps: 'all' }); } });
      tl.current = x;
      gsap.set(a, { visibility: 'visible' });
      x.to(root.current, { ...vars(s), duration: 0.9, ease: 'power2.inOut' }, 0);
      x.to(rays.current, { rotation: `+=${dir * 40}`, duration: 1.7, ease: 'power3.out' }, 0);
      x.to(a.querySelectorAll('[data-bit]'), { scale: 0, autoAlpha: 0, duration: 0.45, stagger: 0.02, ease: 'power2.in' }, 0);
      x.to(a.querySelector('[data-prod]'), { yPercent: -150 * dir, rotation: -14 * dir, duration: 0.85, ease: 'power3.in' }, 0);
      x.to(a.querySelectorAll('[data-word]'), { xPercent: (i: number) => (i ? 60 : -60) * dir, autoAlpha: 0, duration: 0.6, ease: 'power2.in' }, 0.05);
      x.to(a.querySelector('[data-copy]'), { autoAlpha: 0, duration: 0.25 }, 0);
      x.fromTo(b.querySelectorAll('[data-word]'), { xPercent: (i: number) => (i ? 45 : -45) * dir, autoAlpha: 0 }, { xPercent: 0, autoAlpha: 1, duration: 1, ease: 'power3.out' }, 0.5);
      x.fromTo(b.querySelector('[data-prod]'), { yPercent: 160 * dir, rotation: 16 * dir }, { yPercent: 0, rotation: 0, duration: 1.15, ease: 'back.out(1.1)' }, 0.55);
      x.fromTo(b.querySelector('[data-copy]'), { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.6, ease: 'power2.out' }, 1);
      burst(b, x, 0.95);
    });
  }, []);

  useEffect(() => {
    document.documentElement.style.setProperty('--hero-ink', heroSlides[0].ink);
    const el = root.current!;
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.35 }); io.observe(el);
    const late = window.setTimeout(() => setAll(true), 2200);
    if (reduced()) { setPlaying(false); return () => { io.disconnect(); clearTimeout(late); }; }
    const first = gsap.timeline(); burst(slideEl(0)!, first, 0.1); tl.current = first;

    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    let mx = 0, my = 0, x = 0, y = 0;
    const move = (e: PointerEvent) => { const r = el.getBoundingClientRect(); mx = (e.clientX - r.left) / r.width - 0.5; my = (e.clientY - r.top) / r.height - 0.5; };
    const tick = () => {
      if (Math.abs(mx - x) + Math.abs(my - y) < 0.0005) return;
      x += (mx - x) * 0.07; y += (my - y) * 0.07;
      const s = slideEl(cur.current); if (!s) return;
      s.querySelectorAll<HTMLElement>('[data-depth]').forEach((d) => { const k = Number(d.dataset.depth); d.style.translate = `${(-x * k * 70).toFixed(1)}px ${(-y * k * 55).toFixed(1)}px`; });
    };
    if (fine) { el.addEventListener('pointermove', move); gsap.ticker.add(tick); }
    return () => { io.disconnect(); clearTimeout(late); el.removeEventListener('pointermove', move); gsap.ticker.remove(tick); tl.current?.kill(); };
  }, []);

  useEffect(() => {
    if (!playing || hold || !seen) return;
    const id = window.setTimeout(() => { if (!document.hidden) go(active + 1); }, WAIT);
    return () => clearTimeout(id);
  }, [active, playing, hold, seen, go]);

  const touch = useRef(0);
  const btn = 'grid size-11 place-items-center rounded-full hover:bg-[color-mix(in_srgb,var(--ink)_14%,transparent)]';

  return (
    <section id="top" ref={root} className={`hero ${heroSlides[active].dark ? 'on-dark' : ''}`} style={vars(heroSlides[0]) as CSSProperties} aria-roledescription="carousel" aria-label={t.hero.label}
      onTouchStart={(e) => { touch.current = e.touches[0].clientX; }}
      onTouchEnd={(e) => { const d = e.changedTouches[0].clientX - touch.current; if (Math.abs(d) > 55) go(cur.current + (d < 0 ? 1 : -1), d < 0 ? 1 : -1); }}
      onFocusCapture={(e) => { if ((e.target as HTMLElement).matches(':focus-visible')) setHold(true); }} onBlurCapture={() => setHold(false)}>
      <h1 className="sr-only">{t.meta.h1}</h1>
      <div className="hero-glow -z-10" />
      <div ref={rays} className="hero-rays -z-10"><Rays className="size-full" /></div>

      {heroSlides.map((s, i) => {
        if (i > 0 && !all) return null;
        const item = itemById(s.id); const on = i === active; const [w, h] = photoSize[item.photo!];
        return (
          <div key={s.id} data-slide={i} data-on={on} className="slide" role="group" aria-roledescription="slide" aria-label={`${item.name[lang]}, ${i + 1} / ${heroSlides.length}`} aria-hidden={!on} inert={!on}>
            <div aria-hidden="true" style={{ '--size': s.size, '--word': s.word } as CSSProperties}>
              <span className="word word-a" data-depth="-0.5"><span data-word className="block">{s.words[0]}</span></span>
              <span className="word word-b" data-depth="-0.5"><span data-word className="block">{s.words[1]}</span></span>
              {drops.map(([x, y, d], k) => <i key={k} className="drop" data-depth={0.3 + (k % 4) * 0.25} style={{ left: `${x}%`, top: `${y}%`, width: d, height: d, background: s.word, animationDelay: `${-k * 0.8}s` }} />)}
            </div>
            <div className={`product product-${s.shape}`}><div data-depth="0.25"><div data-prod>
              <Image src={`/img/prod/${item.photo}.webp`} alt={item.name[lang]} width={w} height={h} quality={85} priority={i === 0} loading={i === 0 ? undefined : 'eager'} sizes={s.shape === 'tall' ? '(max-width: 767px) 60vw, 34rem' : '(max-width: 767px) 84vw, 44vw'} draggable={false} />
            </div></div></div>
            <div aria-hidden="true">
              {s.pieces.map((p, k) => {
                const [x, y, z, d, blur, front, mx, my] = slots[k];
                return (
                  <span key={k} className="piece" data-blur={blur} style={{ '--x': `${x}%`, '--y': `${y}%`, '--mx': `${mx}%`, '--my': `${my}%`, '--s': z, '--t': `${3.4 + (k % 4) * 0.7}s`, zIndex: front ? 4 : 2 } as CSSProperties}>
                    <span className="block" data-depth={d}><span className="block" data-bit><Image src={`/img/ing/${p}.webp`} alt="" width={440} height={440} sizes="(max-width: 767px) 25vw, 16vw" loading="eager" draggable={false} /></span></span>
                  </span>
                );
              })}
            </div>
            <div className="hero-copy"><div data-copy className="contents">
              <div className="max-w-[23rem] md:max-w-[min(27vw,26rem)]">
                <p className="font-display text-[clamp(1.55rem,2.5vw,2.5rem)] leading-[1.08]">{s.headline[lang]}</p>
                <p className="mt-2 leading-snug md:mt-3"><span className="font-bold">{item.name[lang]}: </span>{item.ingredients.map((k) => ingredients[k][lang]).join(', ')}</p>
              </div>
              <div className="flex items-center gap-3 md:flex-col md:items-end md:gap-4">
                <p className="mr-auto font-display text-[clamp(2rem,3.6vw,3.6rem)] leading-none md:mr-0">{money(item.price)}</p>
                <div className="flex gap-2.5">
                  <a href="#menu" className="btn btn-line max-md:!min-h-11 max-md:!px-4">{t.hero.explore}</a>
                  <a href={business.links.order} target="_blank" rel="noopener" className={`btn max-md:!hidden ${s.dark ? 'btn-light' : 'btn-solid'}`}>{t.hero.order}</a>
                </div>
              </div>
            </div></div>
          </div>
        );
      })}

      <div className="hero-ctl">
        <button type="button" className={btn} aria-label={t.hero.prev} onClick={() => go(cur.current - 1, -1)}><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 4l-8 8 8 8" /></svg></button>
        {heroSlides.map((s, i) => (
          <button key={s.id} type="button" aria-label={`${t.hero.show} ${itemById(s.id).name[lang]}`} aria-current={i === active} onClick={() => go(i, i > cur.current ? 1 : -1)} className="grid h-11 w-6 place-items-center">
            <span className={`block rounded-full bg-current transition-all duration-500 ${i === active ? 'size-4' : 'size-2 opacity-60'}`} />
          </button>
        ))}
        <button type="button" className={btn} aria-label={t.hero.next} onClick={() => go(cur.current + 1, 1)}><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 4l8 8-8 8" /></svg></button>
        <button type="button" className={btn} aria-label={playing ? t.hero.pause : t.hero.play} onClick={() => setPlaying((p) => !p)}><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">{playing ? <path d="M6 4h4v16H6zM14 4h4v16h-4z" /> : <path d="M7 4l13 8-13 8z" />}</svg></button>
      </div>
    </section>
  );
}
