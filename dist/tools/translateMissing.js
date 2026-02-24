import { findMissingKeys } from "../i18n/keyScanner.js";
import { loadLanguage, saveLanguage } from "../i18n/fileManager.js";
import { translateWithFallback } from "../providors/index.js";
export const translateMissingTool = {
    schema: {
        type: "object",
        properties: {
            sourceLang: { type: "string" },
            targetLang: { type: "string" }
        },
        required: ["sourceLang", "targetLang"]
    },
    handler: async ({ sourceLang, targetLang }) => {
        const missingKeys = findMissingKeys(sourceLang, targetLang);
        if (missingKeys.length === 0) {
            return {
                translated: [],
                provider: null,
                message: "No missing keys to translate"
            };
        }
        const sourceMap = loadLanguage(sourceLang);
        const targetMap = loadLanguage(targetLang);
        const translated = [];
        for (const key of missingKeys) {
            const text = sourceMap[key];
            const { provider, result } = await translateWithFallback(text, sourceLang, targetLang);
            targetMap[key] = result;
            translated.push({
                key,
                value: result,
                provider
            });
        }
        saveLanguage(targetLang, targetMap);
        return {
            translated,
            provider: translated[0]?.provider ?? null,
            count: translated.length
        };
    }
};
