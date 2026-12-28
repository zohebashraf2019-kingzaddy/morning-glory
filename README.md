# Morning Glory

Website for Morning Glory, a family-owned juice bar and breakfast café at 800 W 2nd St #105, Reno, NV. English at `/`, Spanish at `/es`.

Next.js, React, TypeScript, Tailwind CSS, GSAP with ScrollTrigger, Lenis. One animation library (GSAP) drives all motion, so Framer Motion and Three.js are not included.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
```

Deploy by importing the repo in Vercel. No settings are required for the site to work.

## Edit it

| To change | Edit |
| --- | --- |
| Prices, sold-out items, favorites, menu photos | `src/data/menu.ts` |
| Hours, phone, address, social and ordering links | `src/config/business.ts` |
| Hero slides and colors | `src/data/hero.ts` |
| Reviews (real quotes only, copied exactly) | `src/data/reviews.ts` |
| All other text, English and Spanish | `src/i18n/dict.ts` |

Hours text such as "Every day, 8 AM to 3 PM" is also written in `intro.daily` and `meta.description` in `dict.ts`.

## Contact form

Set these in Vercel (see `.env.example`), then redeploy: `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`. Until then the form tells visitors the message was not sent and offers phone and Instagram.

Set `NEXT_PUBLIC_SITE_URL` once the final domain is connected.

## Images

- `public/img/prod`: cut-outs from the client's own photos and video.
- `public/img/ing`: 3D-rendered ingredients. Menu items without a `photo` show these, and the item window says so.
- To add a real photo: put a transparent WebP in `public/img/prod`, add its size to `photoSize`, and set `photo` on the item in `menu.ts`.

### Items that still need a photo

Sol Shine, Aurora Glow, Apple Juice, Sunrise, Flash Greens, Berry Burst, Coconut Chia Pudding, Fruit Cup, Plain Toast, Peanut Butter Banana Toast, Fresh Mozzarella, Sausage Delight, Turkey BLT, Everything Bacon, Berries Waffle.

Prompt to generate campaign images in Higgsfield, one item at a time:

> Photorealistic [item] with [ingredients from menu.ts], floating ingredients, cinematic studio lighting, commercial food photography, sharp detail, isolated on a plain background, no text, no watermark.

Designed & Developed by [Nexora Digital LLC](https://www.nexoradigital.live)
