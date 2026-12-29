import type { Locale } from './config';
import { en } from './en';
import { it, type Dictionary } from './it';

const dictionaries: Record<Locale, Dictionary> = { it, en };

export const getDictionary = (locale: Locale) => dictionaries[locale];
