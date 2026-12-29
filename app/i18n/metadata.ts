import type { Metadata } from 'next';
import { OG_IMAGE, SITE_NAME, SITE_URL } from '../lib/site';
import { ROUTES, type Locale, type PageKey } from './config';
import { getDictionary } from './dictionaries';

/** Canonical e hreflang: dicono a Google che le due versioni sono la stessa pagina. */
export function pageAlternates(page: PageKey, locale: Locale): Metadata['alternates'] {
    const { it, en } = ROUTES[page];
    return { canonical: ROUTES[page][locale], languages: { it, en, 'x-default': it } };
}

function subPageMetadata(page: PageKey, locale: Locale, title: string, description: string): Metadata {
    const { meta } = getDictionary(locale);
    const fullTitle = `${title} | ${SITE_NAME}`;
    return {
        title,
        description,
        alternates: pageAlternates(page, locale),
        openGraph: {
            type: 'website',
            locale: meta.ogLocale,
            url: ROUTES[page][locale],
            title: fullTitle,
            description,
            images: [{ ...OG_IMAGE, alt: meta.ogImageAlt }],
        },
        twitter: { card: 'summary_large_image', title: fullTitle, description, images: [OG_IMAGE.url] },
    };
}

export function storyMetadata(locale: Locale): Metadata {
    const { meta } = getDictionary(locale);
    return subPageMetadata('story', locale, meta.storyTitle, meta.storyDescription);
}

export function shopMetadata(locale: Locale): Metadata {
    const { meta } = getDictionary(locale);
    return {
        ...subPageMetadata('shop', locale, meta.shopTitle, meta.shopDescription),
        // Pagina "in arrivo": contenuto troppo scarno per l'indice. Rimuovere quando lo shop è online.
        robots: { index: false, follow: true },
    };
}

export function productJsonLd(locale: Locale) {
    const { meta } = getDictionary(locale);
    return {
        '@context': 'https://schema.org',
        '@type': 'Product',
        name: meta.productName,
        description: meta.productDescription,
        image: [`${SITE_URL}/media/bottle.png`, `${SITE_URL}/media/olio-1012.jpg`],
        url: new URL(ROUTES.home[locale], SITE_URL).href,
        brand: { '@type': 'Brand', name: 'Ariella' },
        manufacturer: { '@id': `${SITE_URL}/#organization` },
        category: meta.productCategory,
        countryOfOrigin: 'IT',
    };
}

export function storyJsonLd(locale: Locale) {
    const { meta, nav } = getDictionary(locale);
    const url = `${SITE_URL}${ROUTES.story[locale]}`;
    return {
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': 'AboutPage',
                '@id': `${url}#webpage`,
                url,
                name: `${meta.storyTitle} | ${SITE_NAME}`,
                description: meta.storyDescription,
                inLanguage: meta.langTag,
                isPartOf: { '@id': `${SITE_URL}/#website` },
                about: { '@id': `${SITE_URL}/#organization` },
                primaryImageOfPage: `${SITE_URL}/media/old/GBI05355.jpg`,
            },
            {
                '@type': 'BreadcrumbList',
                itemListElement: [
                    { '@type': 'ListItem', position: 1, name: nav.home, item: new URL(ROUTES.home[locale], SITE_URL).href },
                    { '@type': 'ListItem', position: 2, name: meta.storyTitle, item: url },
                ],
            },
        ],
    };
}
