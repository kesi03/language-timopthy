import { loadLanguage, saveLanguage } from "../i18n/fileManager.js";
export const updateTranslationTool = {
    schema: {
        type: "object",
        properties: {
            lang: { type: "string" },
            key: { type: "string" },
            value: { type: "string" }
        },
        required: ["lang", "key", "value"]
    },
    handler: async ({ lang, key, value }) => {
        const map = loadLanguage(lang);
        map[key] = value;
        saveLanguage(lang, map);
        return {
            updated: true,
            lang,
            key,
            value
        };
    }
};
