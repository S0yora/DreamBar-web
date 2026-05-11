import { en, ru } from './lang';

export const languages = {
    en: 'English',
    ru: 'Русский',
};

export const defaultLang = 'en';

export const ui = {
    en,
    ru,
} as const;

export function useTranslations(lang: keyof typeof ui) {
    return function t(key: keyof (typeof ui)[typeof defaultLang]) {
        return ui[lang]?.[key] || ui[defaultLang][key];
    };
}
