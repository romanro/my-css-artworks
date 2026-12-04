import type { Metadata } from 'next';
import { SITE_NAME, SITE_ORIGIN } from '../consts/site.consts';

export const canonicalUrl = (path: string): string => {
    const url = new URL(path, SITE_ORIGIN);
    return new URL(url.pathname, SITE_ORIGIN).href;
};

export const isIndexableDeployment = (environment: string | undefined): boolean => environment === 'production';

type PageMetadataInput = {
    title: string;
    description: string;
    path: string;
    imagePath?: string;
    imageAlt?: string;
    noIndex?: boolean;
};

export const createPageMetadata = ({ title, description, path, imagePath = '/opengraph-image', imageAlt = 'Antifreez CSS Art — illustrations and animations by Roman Rozanov', noIndex = false }: PageMetadataInput): Metadata => {
    const fullTitle = path === '/' ? title : `${title} | ${SITE_NAME}`;
    const images = [{ url: canonicalUrl(imagePath), width: 1200, height: 630, alt: imageAlt }];
    return {
        title: { absolute: fullTitle },
        description,
        alternates: { canonical: canonicalUrl(path) },
        robots: { index: !noIndex && isIndexableDeployment(process.env.VERCEL_ENV), follow: true },
        openGraph: { title: fullTitle, description, url: canonicalUrl(path), siteName: SITE_NAME, type: 'website', locale: 'en_US', images },
        twitter: { card: 'summary_large_image', title: fullTitle, description, images },
    };
};
