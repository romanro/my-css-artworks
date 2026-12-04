import { ImageResponse } from 'next/og';
import { BrandIcon } from '@/components/BrandIcon/BrandIcon';

export function generateImageMetadata() {
    return [192, 512].map(size => ({ id: String(size), size: { width: size, height: size }, contentType: 'image/png' }));
}

export default async function Icon({ id }: { id: Promise<string> }) {
    const size = Number(await id);
    return new ImageResponse(<BrandIcon size={size} />, { width: size, height: size });
}
