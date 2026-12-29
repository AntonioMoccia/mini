import JsonLd from '@/app/components/JsonLd';
import { pageAlternates, productJsonLd } from '@/app/i18n/metadata';
import HomeView from '@/app/views/HomeView';

export const metadata = { alternates: pageAlternates('home', 'en') };

export default function Page() {
    return (
        <>
            <JsonLd data={productJsonLd('en')} />
            <HomeView />
        </>
    );
}
