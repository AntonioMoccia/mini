import { shopMetadata } from '@/app/i18n/metadata';
import ShopView from '@/app/views/ShopView';

export const metadata = shopMetadata('en');

export default function Page() {
    return <ShopView />;
}
