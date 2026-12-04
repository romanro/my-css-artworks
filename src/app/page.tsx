import { createPageMetadata } from '@/utils/metadata.utils';
import { SITE_DESCRIPTION } from '@/consts/site.consts';
import { Logo } from '@/components/Logo/Logo';

export const metadata = createPageMetadata({ title: 'Antifreez CSS Art — Pure CSS Illustrations & Animations', description: SITE_DESCRIPTION, path: '/' });

export default function Home() {
    return (
        <div className='relative flex justify-center items-center h-screen w-screen'>
            <Logo />
        </div>
    );
}
