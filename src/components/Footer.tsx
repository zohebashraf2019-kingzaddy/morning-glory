import Image from 'next/image';
import { business } from '@/config/business';
import type { Dict, Lang } from '@/i18n/dict';

export function Footer({ t, lang, home = true }: { t: Dict; lang: Lang; home?: boolean }) {
  const root = lang === 'es' ? '/es' : '/'; const h = (id: string) => (home ? `#${id}` : `${root}#${id}`); const a = 'inline-block py-1 underline-offset-4 hover:underline';
  return (
    <footer className="on-dark bg-forest pb-28 pt-20 text-paper md:pb-10">
      <div className="wrap grid gap-12 md:grid-cols-[1.6fr_1fr_1.2fr_1fr]">
        <div><Image src="/img/logo.webp" alt="Morning Glory Juice Bar" width={640} height={640} sizes="11rem" className="h-auto w-44" /><p className="mt-6 max-w-[14ch] font-display text-3xl leading-tight">{t.footer.slogan}</p></div>
        <nav aria-label={t.footer.explore}><h2 className="mb-3 text-xl">{t.footer.explore}</h2><ul>{[['story', t.nav.story], ['menu', t.nav.menu], ['events', t.nav.events], ['gallery', t.nav.gallery], ['visit', t.nav.visit]].map(([id, l]) => <li key={id}><a className={a} href={h(id)}>{l}</a></li>)}</ul></nav>
        <div><h2 className="mb-3 text-xl">{t.footer.contact}</h2><address className="not-italic"><p>{business.address.street}<br />{business.address.city}, {business.address.region} {business.address.zip}</p><a className={a} href={business.phone.href}>{business.phone.display}</a></address><p>{t.intro.daily}</p></div>
        <div><h2 className="mb-3 text-xl">{t.visit.follow}</h2><ul><li><a className={a} href={business.links.instagram} target="_blank" rel="noopener">Instagram</a></li><li><a className={a} href={business.links.facebook} target="_blank" rel="noopener">Facebook</a></li><li><a className={a} href={business.links.order} target="_blank" rel="noopener">{t.footer.order}</a></li></ul></div>
      </div>
      <div className="wrap mt-16 flex flex-wrap justify-between gap-x-8 gap-y-3 border-t border-paper/30 pt-6 text-[.95rem]">
        <p>© {new Date().getFullYear()} Morning Glory. {t.footer.rights}</p>
        <a className="underline underline-offset-4" href={lang === 'es' ? '/es/privacidad' : '/privacy'}>{t.footer.privacy}</a>
        <p>{t.footer.credit} <a className="font-bold underline underline-offset-4" href={business.credit.href} target="_blank" rel="noopener">{business.credit.label}</a></p>
      </div>
    </footer>
  );
}
