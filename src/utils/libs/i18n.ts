export const i18n = {
    defaultLocale: "id",
    locales: ["id", "en"],
} as const;

export type Locale = (typeof i18n)["locales"][number];

export const getDictionary = async (locale: Locale, dictionaries: any): Promise<Dictionary> =>
    (dictionaries[locale]?.() as Dictionary) ?? (dictionaries.id() as Dictionary);

const dictionaries = {
    id: () => import("@utils/dictionaries/id.json").then((module) => module.default),
    en: () => import("@utils/dictionaries/en.json").then((module) => module.default),
};

export const getGlobalDictionary = async (locale: Locale): Promise<Dictionary> => dictionaries[locale]?.() ?? dictionaries.id();
