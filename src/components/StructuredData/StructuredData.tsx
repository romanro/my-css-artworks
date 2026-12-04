import { serializeJsonLd } from '@/utils/structured-data.utils';

export const StructuredData = ({ data }: { data: unknown }) => (
    <script type='application/ld+json' dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }} />
);
