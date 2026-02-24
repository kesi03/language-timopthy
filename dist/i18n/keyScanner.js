import { loadAllLanguages } from "./fileManager.js";
export function scanAllKeys() {
    const maps = loadAllLanguages();
    const languages = Object.keys(maps);
    const keySet = new Set();
    for (const lang of languages) {
        const entries = maps[lang];
        Object.keys(entries).forEach((key) => keySet.add(key));
    }
    return {
        allKeys: Array.from(keySet),
        languages,
        maps
    };
}
export function findMissingKeys(sourceLang, targetLang) {
    const maps = loadAllLanguages();
    const source = maps[sourceLang] || {};
    const target = maps[targetLang] || {};
    const missing = [];
    for (const key of Object.keys(source)) {
        if (!target[key]) {
            missing.push(key);
        }
    }
    return missing;
}
