import type { MetadataRoute } from 'next';
import { siteUrl } from '@/config/business';
export default function sitemap(): MetadataRoute.Sitemap { return ['/', '/es', '/privacy', '/es/privacidad'].map((p) => ({ url: siteUrl + p })); }
