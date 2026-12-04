import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
    reactStrictMode: true,
    outputFileTracingIncludes: {
        '/artworks/*/opengraph-image': ['./public/previews/*.png'],
    },
    sassOptions: {
        silenceDeprecations: ['legacy-js-api'],
    },
};

export default nextConfig;
