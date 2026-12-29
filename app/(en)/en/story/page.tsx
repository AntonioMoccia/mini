import JsonLd from '@/app/components/JsonLd';
import { storyJsonLd, storyMetadata } from '@/app/i18n/metadata';
import StoryView from '@/app/views/StoryView';

export const metadata = storyMetadata('en');

export default function Page() {
    return (
        <>
            <JsonLd data={storyJsonLd('en')} />
            <StoryView />
        </>
    );
}
