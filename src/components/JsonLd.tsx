import { business as b, siteUrl } from '@/config/business';
import { ingredients } from '@/data/ingredients';
import { categories, menu } from '@/data/menu';
import { dict, type Lang } from '@/i18n/dict';

const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
export function JsonLd({ lang }: { lang: Lang }) {
  const data = {
    '@context': 'https://schema.org', '@type': ['Restaurant', 'CafeOrCoffeeShop'], '@id': `${siteUrl}/#restaurant`,
    name: b.name, description: dict[lang].meta.description, url: siteUrl, image: `${siteUrl}/og.jpg`, logo: `${siteUrl}/icon.png`,
    telephone: b.phone.e164, priceRange: '$$', servesCuisine: ['Juice bar', 'Smoothies', 'Breakfast', 'Açaí bowls'],
    address: { '@type': 'PostalAddress', streetAddress: b.address.street, addressLocality: b.address.city, addressRegion: b.address.region, postalCode: b.address.zip, addressCountry: b.address.country },
    openingHoursSpecification: b.hours.flatMap((h, i) => (h ? [{ '@type': 'OpeningHoursSpecification', dayOfWeek: days[i], opens: h.open, closes: h.close }] : [])),
    sameAs: [b.links.instagram, b.links.facebook], potentialAction: { '@type': 'OrderAction', target: b.links.order },
    hasMenu: { '@type': 'Menu', url: `${siteUrl}/#menu`, hasMenuSection: categories.map((c) => ({ '@type': 'MenuSection', name: c.name[lang], hasMenuItem: menu.filter((m) => m.category === c.id).map((m) => ({ '@type': 'MenuItem', name: m.name[lang], ...(m.ingredients.length ? { description: m.ingredients.map((k) => ingredients[k][lang]).join(', ') } : {}), offers: { '@type': 'Offer', price: m.price.toFixed(2), priceCurrency: 'USD' } })) })) },
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />;
}
