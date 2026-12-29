import { NextResponse, userAgent, type NextRequest } from 'next/server';
import { ITALIAN_COUNTRIES, LOCALE_COOKIE, translatePath, type Locale } from './app/i18n/config';

const CRAWLER = /bot\b|crawl|spider|lighthouse/i;

/**
 * Sceglie la lingua:
 * 1. la scelta fatta con lo switch (cookie) vince sempre;
 * 2. alla prima visita, chi arriva dall'estero su una pagina italiana passa all'inglese.
 *    Un link diretto a /en resta in inglese anche dall'Italia.
 */
export function proxy(request: NextRequest) {
    // I motori di ricerca visitano quasi sempre dagli USA: senza questa eccezione
    // verrebbero sempre mandati su /en e le pagine italiane uscirebbero da Google.
    const { isBot, ua } = userAgent(request);
    if (isBot || CRAWLER.test(ua)) return NextResponse.next();

    const { pathname } = request.nextUrl;
    const current: Locale = pathname === '/en' || pathname.startsWith('/en/') ? 'en' : 'it';
    const chosen = request.cookies.get(LOCALE_COOKIE)?.value;

    let target: Locale = current;
    if (chosen === 'it' || chosen === 'en') {
        target = chosen;
    } else {
        // Header aggiunto da Vercel; in locale manca e la lingua resta quella dell'indirizzo
        const country = request.headers.get('x-vercel-ip-country');
        if (country && !ITALIAN_COUNTRIES.includes(country)) target = 'en';
    }

    const targetPath = target === current ? null : translatePath(pathname, target);
    if (!targetPath) return NextResponse.next();

    const url = request.nextUrl.clone();
    url.pathname = targetPath;
    const response = NextResponse.redirect(url, 307);
    response.headers.set('Cache-Control', 'private, no-store');
    return response;
}

// Solo le pagine tradotte: vedi ROUTES in app/i18n/config.ts
export const config = {
    matcher: ['/', '/storia', '/shop', '/en', '/en/story', '/en/shop'],
};
