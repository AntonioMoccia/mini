export const LOCALES = ['it', 'en'] as const;
export type Locale = (typeof LOCALES)[number];

// Cookie tecnico con la lingua scelta a mano dal visitatore
export const LOCALE_COOKIE = 'lang';

// Paesi in cui la prima visita resta in italiano (Italia, San Marino, Vaticano)
export const ITALIAN_COUNTRIES = ['IT', 'SM', 'VA'];

// Ogni pagina con il suo indirizzo nelle due lingue
export const ROUTES = {
    home: { it: '/', en: '/en' },
    story: { it: '/storia', en: '/en/story' },
    shop: { it: '/shop', en: '/en/shop' },
} as const;
export type PageKey = keyof typeof ROUTES;

/** Indirizzo della stessa pagina nell'altra lingua, o null se la pagina non è tra quelle tradotte. */
export function translatePath(pathname: string, to: Locale): string | null {
    const route = Object.values(ROUTES).find((r) => r.it === pathname || r.en === pathname);
    return route ? route[to] : null;
}
