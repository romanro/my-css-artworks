import { createPageMetadata } from '@/utils/metadata.utils';

export const metadata = createPageMetadata({ title: 'Contact Roman Rozanov', description: 'Contact details for Roman Rozanov, creator of Antifreez CSS Art, are coming soon.', path: '/contact', noIndex: true });

export default function ContactPage() {
    return (
        <div className='flex min-h-dvh items-center justify-center px-4 pb-12 pt-28 text-center'>
            <div className='rounded-2xl bg-sky-50/90 px-10 py-6 text-sky-950'>
                <h1 className='font-[family-name:var(--font-smooch)] text-5xl text-amber-800'>Contact me</h1>
                <p className='mt-2 text-xl'>Coming soon</p>
            </div>
        </div>
    );
}
