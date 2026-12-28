import type { Metadata, Viewport } from 'next';
import { siteUrl } from '@/config/business';
import { dict, type Lang } from '@/i18n/dict';

export const viewport: Viewport = { themeColor: '#ef7a14', width: 'device-width', initialScale: 1 };
export const metaFor = (lang: Lang): Metadata => {
  const m = dict[lang].meta; const path = lang === 'es' ? '/es' : '/';
  return {
    metadataBase: new URL(siteUrl), title: m.title, description: m.description,
    alternates: { canonical: path, languages: { en: '/', es: '/es', 'x-default': '/' } },
    openGraph: { type: 'website', siteName: 'Morning Glory', title: m.title, description: m.description, url: path, locale: lang === 'es' ? 'es_US' : 'en_US', images: [{ url: '/og.jpg', width: 1200, height: 630, alt: 'Morning Glory Juice Bar' }] },
    twitter: { card: 'summary_large_image', title: m.title, description: m.description, images: ['/og.jpg'] },
    icons: { icon: '/icon.png', apple: '/apple-icon.png' },
  };
};
export const privacyMeta = (lang: Lang): Metadata => ({ title: `${dict[lang].privacy.title} | Morning Glory`, alternates: { canonical: lang === 'es' ? '/es/privacidad' : '/privacy', languages: { en: '/privacy', es: '/es/privacidad' } } });
