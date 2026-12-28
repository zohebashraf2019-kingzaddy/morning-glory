import Image from 'next/image';
import { business } from '@/config/business';
import { reviews } from '@/data/reviews';
import { dict, type Lang } from '@/i18n/dict';
import { clock } from '@/lib/hours';
import { ContactForm } from './ContactForm';
import { Favorites } from './Favorites';
import { Footer } from './Footer';
import { Gallery } from './Gallery';
import { Hero } from './Hero';
import { Inside } from './Inside';
import { JsonLd } from './JsonLd';
import { LoopVideo } from './LoopVideo';
import { Menu } from './Menu';
import { MobileOrderBar, Nav } from './Nav';
import { OpenStatus } from './OpenStatus';
import { Rays } from './Rays';
import { SmoothScroll } from './SmoothScroll';

export function Site({ lang }: { lang: Lang }) {
  const t = dict[lang]; const b = business;
  const h0 = b.hours[0]; const uniform = b.hours.every((h) => h?.open === h0?.open && h?.close === h0?.close);
  return (
    <>
      <JsonLd lang={lang} />
      <SmoothScroll />
      <Nav t={t} lang={lang} />
      <main>
        <Hero t={t} lang={lang} />

        <section className="bg-paper py-20 md:py-32">
          <div className="wrap grid gap-8 md:grid-cols-[1.35fr_1fr] md:items-end md:gap-16">
            <h2 className="title">{t.intro.slogan}</h2>
            <div><p className="max-w-[52ch] text-lg md:text-xl">{t.intro.body}</p><p className="mt-6 text-lg font-bold"><OpenStatus t={t.intro} /></p></div>
          </div>
        </section>

        <Inside t={t} lang={lang} />
        <Favorites t={t} lang={lang} />
        <Menu t={t} lang={lang} />

        <section id="story" className="bg-sage py-20 md:py-32">
          <div className="wrap grid gap-10 md:grid-cols-12 md:gap-x-8">
            <div className="md:col-span-7"><h2 className="title max-w-[13ch]">{t.story.title}</h2>
              <div className="mt-8 max-w-[56ch] space-y-5 text-lg md:mt-12 md:text-xl"><p>{t.story.p1}</p><p>{t.story.p2}</p></div>
            </div>
            <Image src="/img/photo/family.webp" alt={t.story.familyAlt} width={1200} height={1600} sizes="(max-width: 767px) 100vw, 34rem" className="h-auto w-full md:col-span-5" />
          </div>
          <ol className="wrap mt-16 grid gap-x-8 gap-y-8 md:mt-24 md:grid-cols-4">
            {t.story.steps.map((s, i) => (
              <li key={s.t} className="border-t-2 border-forest pt-4"><p className="font-display text-2xl md:text-[1.7rem]"><span className="sr-only">{i + 1}. </span>{s.t}</p><p className="mt-2">{s.d}</p></li>
            ))}
          </ol>
          <div className="wrap mt-16 grid items-center gap-8 md:mt-24 md:grid-cols-12">
            <LoopVideo src="/video/shop.mp4" poster="/img/photo/shop-poster.webp" label={t.story.videoAlt} pause={t.story.pause} play={t.story.play} className="aspect-[3/4] md:col-span-4" />
            <figure className="py-4 md:col-span-5"><blockquote className="font-display text-[clamp(2rem,3.7vw,3.5rem)] leading-[1.08]"><p>{t.story.wall}</p></blockquote><figcaption className="mt-4">{t.story.wallNote}</figcaption></figure>
            <Image src="/img/photo/kitchen.webp" alt={t.story.kitchenAlt} width={720} height={1280} sizes="(max-width: 767px) 100vw, 20rem" className="aspect-[4/5] w-full object-cover object-bottom md:col-span-3" />
          </div>
        </section>

        <section id="events" className="bg-sun">
          <div className="grid lg:grid-cols-[1.1fr_1fr]">
            <Image src="/img/photo/truck-wide.webp" alt={t.events.alt} width={1440} height={770} sizes="(max-width: 1023px) 100vw, 53vw" className="h-auto w-full self-center" />
            <div className="relative overflow-clip px-5 py-16 md:px-[5vw] md:py-28"><h2 className="text-[clamp(2.4rem,4.6vw,4.2rem)]">{t.events.title}</h2><p className="mb-10 mt-5 max-w-[50ch] text-lg">{t.events.body}</p><ContactForm t={t.events} lang={lang} /></div>
          </div>
        </section>

        <Gallery t={t} />

        <section id="reviews" className="relative isolate overflow-clip bg-clay py-20 text-paper on-dark md:py-32">
          <Rays className="absolute -right-[35vw] -top-[40vw] -z-10 w-[95vw] text-[#c66240]" />
          <div className="wrap">
            <h2 className="title">{t.reviews.title}</h2>
            <ul className="mt-12 grid gap-12 md:mt-16 md:grid-cols-3 md:gap-10">
              {reviews.map((r) => (
                <li key={r.quote}><figure className="flex h-full flex-col"><blockquote lang="en" className="font-display text-[clamp(1.7rem,2.5vw,2.4rem)] leading-[1.14]"><p>“{r.quote}”</p></blockquote><figcaption className="mt-5 font-semibold">{r.source === 'google' ? t.reviews.google : `${r.by}, ${t.reviews.instagram}`}</figcaption></figure></li>
              ))}
            </ul>
            <a href={b.links.reviews} target="_blank" rel="noopener" className="btn btn-light mt-12">{t.reviews.more}</a>
          </div>
        </section>

        <section id="visit" className="grid bg-cream lg:grid-cols-2">
          <div className="px-5 py-20 md:px-[5vw] md:py-28">
            <h2 className="title">{t.visit.title}</h2>
            <p className="mt-5 text-lg font-bold"><OpenStatus t={t.intro} /></p>
            <dl className="mt-10 grid gap-8 text-lg sm:grid-cols-2">
              <div><dt className="font-display text-xl">{t.visit.address}</dt><dd className="mt-1">{b.address.street}<br />{b.address.city}, {b.address.region} {b.address.zip}</dd></div>
              <div><dt className="font-display text-xl">{t.visit.hours}</dt><dd className="mt-1">{uniform && h0 ? <>{t.visit.everyDay}<br />{clock(h0.open)} – {clock(h0.close)}</> : b.hours.map((h, i) => <span key={i} className="flex justify-between gap-4"><span className="first-letter:uppercase">{t.intro.days[i]}</span><span>{h ? `${clock(h.open)} – ${clock(h.close)}` : t.visit.closed}</span></span>)}</dd></div>
              <div><dt className="font-display text-xl">{t.visit.phone}</dt><dd className="mt-1"><a className="textlink inline-block py-1" href={b.phone.href}>{b.phone.display}</a></dd></div>
              <div><dt className="font-display text-xl">{t.visit.follow}</dt><dd className="mt-1 flex gap-5"><a className="textlink py-1" href={b.links.instagram} target="_blank" rel="noopener">Instagram</a><a className="textlink py-1" href={b.links.facebook} target="_blank" rel="noopener">Facebook</a></dd></div>
            </dl>
            <p className="mt-8 max-w-[44ch]">{t.visit.note}</p>
            <div className="mt-8 flex flex-wrap gap-3"><a href={b.links.directions} target="_blank" rel="noopener" className="btn btn-solid">{t.visit.directions}</a><a href={b.links.order} target="_blank" rel="noopener" className="btn btn-line">{t.nav.order}</a></div>
          </div>
          <iframe title={t.visit.map} src={b.links.mapEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-[26rem] w-full border-0 bg-sage lg:h-full" />
        </section>
      </main>
      <Footer t={t} lang={lang} />
      <MobileOrderBar t={t} />
    </>
  );
}
