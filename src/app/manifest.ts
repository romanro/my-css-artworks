import type { MetadataRoute } from 'next';
import { SITE_DESCRIPTION, SITE_NAME } from '@/consts/site.consts';

export default function manifest(): MetadataRoute.Manifest {
    return {
        name: SITE_NAME,
        short_name: 'CSS Art',
        description: SITE_DESCRIPTION,
        start_url: '/',
        display: 'standalone',
        background_color: '#071b36',
        theme_color: '#071b36',
        icons: [192, 512].map(size => ({ src: `/icon/${size}`, sizes: `${size}x${size}`, type: 'image/png' })),
        orientation: 'portrait',
        scope: '/',
        lang: 'en',
        categories: ['art', 'design', 'technology'],
    };
}
