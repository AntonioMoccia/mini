'use client';

import { createContext, useContext } from 'react';
import type { Locale } from '../i18n/config';
import type { Dictionary } from '../i18n/it';

type LocaleContextValue = { locale: Locale; t: Dictionary };

const LocaleContext = createContext<LocaleContextValue | null>(null);

export function LocaleProvider({ locale, t, children }: LocaleContextValue & { children: React.ReactNode }) {
    return <LocaleContext.Provider value={{ locale, t }}>{children}</LocaleContext.Provider>;
}

export function useLocale() {
    const value = useContext(LocaleContext);
    if (!value) throw new Error('useLocale va usato dentro LocaleProvider');
    return value;
}
