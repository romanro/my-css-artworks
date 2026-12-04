import type { Metadata } from 'next';
import { AUTHOR_NAME, SITE_DESCRIPTION, SITE_NAME, SITE_ORIGIN } from './site.consts';
import { createPageMetadata } from '@/utils/metadata.utils';

export const ROOT_METADATA: Metadata = {
    ...createPageMetadata({ title: 'Antifreez CSS Art — Pure CSS Illustrations & Animations', description: SITE_DESCRIPTION, path: '/' }),
    metadataBase: new URL(SITE_ORIGIN),
    title: { default: SITE_NAME, template: `%s | ${SITE_NAME}` },
    authors: [{ name: AUTHOR_NAME, url: `${SITE_ORIGIN}/about` }],
    creator: AUTHOR_NAME,
    applicationName: SITE_NAME,
    manifest: '/manifest.webmanifest',
};

export const ABOUT_ME_DESC = 'Meet Roman Rozanov, the front-end developer behind Antifreez CSS Art, and explore his approach to CSS illustrations and animations.';
export const ARTWORKS_DESK = 'Browse pure CSS artwork by Roman Rozanov. Explore the Crossbones and Sunset illustrations, created with HTML and CSS.';
