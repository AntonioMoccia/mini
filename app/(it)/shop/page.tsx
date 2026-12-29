import { shopMetadata } from '@/app/i18n/metadata';
import ShopView from '@/app/views/ShopView';

export const metadata = shopMetadata('it');

export default function Page() {
    return <ShopView />;
}
