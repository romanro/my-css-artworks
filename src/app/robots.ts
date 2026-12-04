import type { MetadataRoute } from 'next';
import { canonicalUrl, isIndexableDeployment } from '@/utils/metadata.utils';

export default function robots(): MetadataRoute.Robots {
    return {
        rules: { userAgent: '*', ...(isIndexableDeployment(process.env.VERCEL_ENV) ? { allow: '/' } : { disallow: '/' }) },
        sitemap: canonicalUrl('/sitemap.xml'),
    };
}
