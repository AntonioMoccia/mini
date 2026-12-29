import type { MetadataRoute } from 'next';
import { ROUTES, type PageKey } from './i18n/config';
import { SITE_URL } from './lib/site';

// Le due versioni di una pagina, ciascuna con i riferimenti all'altra (hreflang)
function bothLanguages(page: PageKey, entry: Omit<MetadataRoute.Sitemap[number], 'url' | 'alternates'>): MetadataRoute.Sitemap {
    const it = SITE_URL + ROUTES[page].it.replace(/\/$/, '');
    const en = SITE_URL + ROUTES[page].en;
    return [it, en].map((url) => ({ url, ...entry, alternates: { languages: { it, en, 'x-default': it } } }));
}

export default function sitemap(): MetadataRoute.Sitemap {
    const lastModified = new Date();
    return [
        ...bothLanguages('home', {
            lastModified,
            changeFrequency: 'monthly',
            priority: 1,
            images: [`${SITE_URL}/media/bottle.png`, `${SITE_URL}/media/olio-1012.jpg`, `${SITE_URL}/media/GBI01691.jpg`],
        }),
        ...bothLanguages('story', {
            lastModified,
            changeFrequency: 'yearly',
            priority: 0.8,
            images: [
                `${SITE_URL}/media/old/GBI05355.jpg`,
                `${SITE_URL}/media/new/GBI05337.jpg`,
                `${SITE_URL}/media/new/GBI05400.jpg`,
                `${SITE_URL}/media/new/GBI05410.jpg`,
            ],
        }),
    ];
}
