import { ImageResponse } from 'next/og';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { SocialCard } from '@/components/SocialCard/SocialCard';
import { getArtworkById } from '@/utils/artwork.utils';

export const alt = 'Pure CSS artwork by Roman Rozanov';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function Image({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const artwork = getArtworkById(id);
    if (!artwork) return new Response('Artwork not found', { status: 404 });
    const preview = artwork.thumbnail
        ? await readFile(join(process.cwd(), 'public/previews', artwork.thumbnail))
        : undefined;
    const previewDataUrl = preview ? `data:image/png;base64,${preview.toString('base64')}` : undefined;
    const previewSize = preview ? { width: preview.readUInt32BE(16), height: preview.readUInt32BE(20) } : undefined;
    return new ImageResponse(<SocialCard title={artwork.name} previewDataUrl={previewDataUrl} previewSize={previewSize} />, size);
}
