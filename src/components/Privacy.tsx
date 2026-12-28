import { dict, type Lang } from '@/i18n/dict';
import { Footer } from './Footer';
import { Nav } from './Nav';

export function Privacy({ lang }: { lang: Lang }) {
  const t = dict[lang];
  return (<><Nav t={t} lang={lang} home={false} /><main className="wrap max-w-3xl pb-24 pt-36"><h1 className="title">{t.privacy.title}</h1>{t.privacy.body.map(([h, p]) => <section key={h} className="mt-10"><h2 className="text-2xl">{h}</h2><p className="mt-2 max-w-[65ch] text-lg">{p}</p></section>)}<a className="btn btn-solid mt-12" href={lang === 'es' ? '/es' : '/'}>{t.privacy.back}</a></main><Footer t={t} lang={lang} home={false} /></>);
}
