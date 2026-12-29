import RootDocument, { rootMetadata, rootViewport } from '@/app/components/RootDocument';

export const metadata = rootMetadata('it');
export const viewport = rootViewport;

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return <RootDocument locale="it">{children}</RootDocument>;
}
