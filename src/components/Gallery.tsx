'use client';
import Image from 'next/image';
import { useRef, useState } from 'react';
import type { Dict } from '@/i18n/dict';
import { LoopVideo } from './LoopVideo';
import { lockScroll } from './SmoothScroll';

const shots = [
  ['patio', 'P', '50% 70%'], ['truck2', 'T', '50% 60%'], ['waffle-chicken', 'W', '50% 45%'], ['choc', 'C', '50% 80%'],
  ['spread', 'S', '50% 50%'], ['green', 'G', '30% 60%'], ['mangonada', 'M', '40% 70%'], ['waffle-egg', 'E', '50% 65%'],
] as const;

export function Gallery({ t }: { t: Dict }) {
  const [i, setI] = useState(0); const dlg = useRef<HTMLDialogElement>(null); const n = shots.length;
  const alt = (k: string) => t.gallery.alts[k as keyof typeof t.gallery.alts];
  const nav = 'grid size-12 place-items-center rounded-full bg-paper text-forest hover:bg-sun';
  return (
    <section id="gallery" className="bg-paper py-20 md:py-32">
      <h2 className="title wrap mb-10">{t.gallery.title}</h2>
      <ul className="shots">
        {shots.map(([k, area, pos], x) => (
          <li key={k} style={{ gridArea: area }}><button type="button" className="shot h-full" aria-label={`${t.gallery.open}: ${alt(k)}`} onClick={() => { setI(x); dlg.current?.showModal(); lockScroll(true); }}><Image src={`/img/photo/${k}.webp`} alt="" fill sizes="(max-width: 767px) 100vw, 40vw" style={{ objectPosition: pos }} /></button></li>
        ))}
        <li style={{ gridArea: 'D' }}><LoopVideo src="/video/drizzle.mp4" poster="/img/photo/drizzle-poster.webp" label={alt('drizzle')} pause={t.story.pause} play={t.story.play} className="h-full" /></li>
      </ul>
      <dialog ref={dlg} data-lenis-prevent aria-label={alt(shots[i][0])} onClose={() => lockScroll(false)} onClick={(e) => { if (e.target === dlg.current) dlg.current?.close(); }}
        onKeyDown={(e) => { if (e.key === 'ArrowRight') setI((v) => (v + 1) % n); if (e.key === 'ArrowLeft') setI((v) => (v + n - 1) % n); }} className="on-dark max-w-none bg-transparent text-paper">
        <figure className="flex w-[min(94vw,64rem)] flex-col items-center">
          <Image key={i} src={`/img/photo/${shots[i][0]}.webp`} alt={alt(shots[i][0])} width={1440} height={1440} sizes="94vw" className="h-auto max-h-[76dvh] w-auto max-w-full object-contain" />
          <figcaption className="flex w-full items-center gap-3 pt-4"><span className="mr-auto">{alt(shots[i][0])}</span>
            <button type="button" className={nav} aria-label={t.gallery.prev} onClick={() => setI((i + n - 1) % n)}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 4l-8 8 8 8" /></svg></button>
            <button type="button" className={nav} aria-label={t.gallery.next} onClick={() => setI((i + 1) % n)}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 4l8 8-8 8" /></svg></button>
            <button type="button" className={nav} aria-label={t.gallery.close} onClick={() => dlg.current?.close()}><svg width="18" height="18" viewBox="0 0 22 22" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true"><path d="M3 3l16 16M19 3L3 19" /></svg></button>
          </figcaption>
        </figure>
      </dialog>
    </section>
  );
}
