import { en } from "./dictionaries/en";
import { fr } from "./dictionaries/fr";

const dictionaries = { fr, en };

export type Locale = keyof typeof dictionaries;

export const locales = Object.keys(dictionaries) as Locale[];

export const hasLocale = (value: string): value is Locale => value in dictionaries;

export const getDictionary = async (locale: Locale) => dictionaries[locale];
