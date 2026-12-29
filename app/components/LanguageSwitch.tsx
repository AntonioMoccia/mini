'use client';

import { usePathname } from 'next/navigation';
import { useLocale } from '../context/locale';
import { LOCALE_COOKIE, LOCALES, ROUTES, translatePath, type Locale } from '../i18n/config';

const NAMES: Record<Locale, string> = { it: 'Italiano', en: 'English' };

function rememberLocale(locale: Locale) {
    document.cookie = `${LOCALE_COOKIE}=${locale}; path=/; max-age=31536000; samesite=lax`;
}

export default function LanguageSwitch() {
    const { locale, t } = useLocale();
    const pathname = usePathname();

    return (
        <div role="group" aria-label={t.nav.language} className="flex items-center gap-2 text-xs tracking-widest font-light">
            {LOCALES.map((code, i) => (
                <span key={code} className="flex items-center gap-2">
                    {i > 0 && <span aria-hidden className="text-white/30">/</span>}
                    {/* <a> e non <Link>: le due lingue hanno layout radice distinti, la pagina va ricaricata */}
                    <a
                        href={translatePath(pathname, code) ?? ROUTES.home[code]}
                        hrefLang={code}
                        lang={code}
                        aria-label={NAMES[code]}
                        aria-current={code === locale ? 'true' : undefined}
                        onClick={() => rememberLocale(code)}
                        onAuxClick={() => rememberLocale(code)}
                        className={`py-2 uppercase transition-colors duration-300 hover:text-[#D6AB5D] ${code === locale ? 'text-[#D6AB5D]' : 'text-white'}`}
                    >
                        {code}
                    </a>
                </span>
            ))}
        </div>
    );
}
