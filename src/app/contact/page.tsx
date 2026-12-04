import { createPageMetadata } from '@/utils/metadata.utils';

export const metadata = createPageMetadata({ title: 'Contact', description: 'Contact page for Antifreez CSS Art by Roman Rozanov.', path: '/contact', noIndex: true });

export default function ContactPage() {
    return (
        <div>
            <h1>Contact Page</h1>
            <p>This page will show Contact me form.</p>
        </div>
    );
}
