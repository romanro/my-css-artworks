import { ImageResponse } from 'next/og';
import { SocialCard } from '@/components/SocialCard/SocialCard';

export const alt = 'Antifreez CSS Art — illustrations and animations by Roman Rozanov';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
    return new ImageResponse(<SocialCard title='Pure CSS Illustrations & Animations' />, size);
}
