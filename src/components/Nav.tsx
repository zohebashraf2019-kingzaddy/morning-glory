'use client';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { business } from '@/config/business';
import type { Dict, Lang } from '@/i18n/dict';
import { lockScroll } from './SmoothScroll';

export function Nav({ t, lang, home = true }: { t: Dict; lang: Lang; home?: boolean }) {
  const [solid, setSolid] = useState(!home);
  const dlg = useRef<HTMLDialogElement>(null);
  const root = lang === 'es' ? '/es' : '/';
  const h = (id: string) => (home ? `#${id}` : `${root}#${id}`);
  const links = [['story', t.nav.story], ['menu', t.nav.menu], ['events', t.nav.events], ['gallery', t.nav.gallery], ['visit', t.nav.visit]];

  useEffect(() => {
    if (!home) return;
    const f = () => setSolid(window.scrollY > 60);
    f(); window.addEventListener('scroll', f, { passive: true });
    return () => window.removeEventListener('scroll', f);
  }, [home]);

  const open = () => { dlg.current?.showModal(); lockScroll(true); };
  const close = () => dlg.current?.close();

  return (
    <>
      <a href={h('menu')} className="btn btn-solid fixed left-4 top-4 z-[60] -translate-y-24 focus:translate-y-0">{t.nav.skip}</a>
      <header className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,color] duration-300 ${solid ? 'bg-paper text-forest shadow-[0_1px_0_rgb(16_37_30/.14)]' : ''}`} style={solid ? undefined : { color: 'var(--hero-ink, #10251e)' }}>
        <div className="flex h-[4.5rem] items-center justify-between gap-6 px-5 md:px-[3.5vw]">
          <a href={home ? '#top' : root} aria-label={`Morning Glory, ${t.nav.home}`} className="shrink-0">
            <Image src="/img/logo.webp" alt="" width={640} height={640} sizes="90px" priority className={`transition-[width] duration-300 ${solid ? 'w-14' : 'w-16 translate-y-1.5 md:w-[5.5rem] md:translate-y-4'} h-auto`} />
          </a>
          <nav aria-label={t.nav.main} className="hidden items-center gap-7 font-semibold lg:flex">
            {links.map(([id, label]) => <a key={id} href={h(id)} className="py-2 decoration-2 underline-offset-8 hover:underline">{label}</a>)}
          </nav>
          <div className="flex items-center gap-2 md:gap-4">
            <a href={lang === 'es' ? '/' : '/es'} hrefLang={lang === 'es' ? 'en' : 'es'} lang={lang === 'es' ? 'en' : 'es'} className="px-2 py-2 font-semibold decoration-2 underline-offset-8 hover:underline">{t.nav.other}</a>
            <a href={business.links.order} target="_blank" rel="noopener" className="btn btn-solid !hidden !min-h-11 md:!inline-flex">{t.nav.order}</a>
            <button type="button" onClick={open} aria-label={t.nav.open} aria-haspopup="dialog" className="grid size-11 place-items-center lg:hidden">
              <svg width="26" height="18" viewBox="0 0 26 18" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true"><path d="M2 2h22M2 9h22M2 16h22" /></svg>
            </button>
          </div>
        </div>
      </header>

      <dialog ref={dlg} onClose={() => lockScroll(false)} aria-label={t.nav.main} data-lenis-prevent className="on-dark m-0 h-dvh max-h-none w-screen max-w-none bg-forest text-paper">
        <div className="flex min-h-full flex-col p-5">
          <div className="flex items-center justify-between">
            <Image src="/img/logo.webp" alt="Morning Glory" width={640} height={640} sizes="64px" loading="eager" className="h-auto w-16" />
            <button type="button" onClick={close} aria-label={t.nav.close} className="grid size-11 place-items-center">
              <svg width="22" height="22" viewBox="0 0 22 22" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true"><path d="M3 3l16 16M19 3L3 19" /></svg>
            </button>
          </div>
          <nav className="my-auto flex flex-col gap-1 py-8 font-display text-[clamp(2.2rem,10vw,3.4rem)] leading-tight">
            <a href={home ? '#top' : root} onClick={close}>{t.nav.home}</a>
            {links.map(([id, label]) => <a key={id} href={h(id)} onClick={close}>{label}</a>)}
          </nav>
          <div className="grid gap-3">
            <a href={business.links.order} target="_blank" rel="noopener" className="btn btn-light">{t.nav.order}</a>
            <a href={business.phone.href} className="btn btn-line">{business.phone.display}</a>
          </div>
        </div>
      </dialog>
    </>
  );
}

export function MobileOrderBar({ t }: { t: Dict }) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 flex gap-2 bg-paper p-2.5 pb-[max(.625rem,env(safe-area-inset-bottom))] shadow-[0_-1px_0_rgb(16_37_30/.14)] md:hidden">
      <a href={business.links.order} target="_blank" rel="noopener" className="btn btn-solid !min-h-12 flex-1">{t.nav.order}</a>
      <a href={business.phone.href} aria-label={t.events.call.replace('{p}', business.phone.display)} className="btn btn-line !min-h-12 !px-4">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6.6 10.8a15 15 0 0 0 6.6 6.600l2.200-2.200c.300-.300.700-.400 1-.200 1.200.400 2.400.600 3.600.600.600 0 1 .400 1 1V20c0 .600-.400 1-1 1C10.600 21 3 13.400 3 4c0-.600.400-1 1-1h3.500c.600 0 1 .400 1 1 0 1.200.200 2.400.600 3.600.100.300 0 .700-.200 1z" /></svg>
      </a>
    </div>
  );
}
