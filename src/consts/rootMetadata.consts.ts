import type { Metadata } from 'next';
import { AUTHOR_NAME, SITE_NAME, SITE_ORIGIN } from './site.consts';

export const ROOT_METADATA: Metadata = {
    metadataBase: new URL(SITE_ORIGIN),
    title: { default: SITE_NAME, template: `%s | ${SITE_NAME}` },
    authors: [{ name: AUTHOR_NAME, url: `${SITE_ORIGIN}/about` }],
    creator: AUTHOR_NAME,
    applicationName: SITE_NAME,
    manifest: '/manifest.webmanifest',
};

export const ABOUT_ME_DESC = 'Meet Roman Rozanov, the front-end developer behind Antifreez CSS Art. See how he turns HTML lists into a skull’s grin, complete with a gold tooth.';
export const ARTWORKS_DESC = 'Browse Roman Rozanov’s CSS art gallery. Open an illustration to see it full screen or replay how it took shape, step by step.';
