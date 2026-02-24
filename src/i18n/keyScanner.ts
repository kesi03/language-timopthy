import { loadAllLanguages } from "./fileManager.js";

export interface KeyScanResult {
  allKeys: string[];
  languages: string[];
  maps: Record<string, Record<string, string>>;
}

export function scanAllKeys(): KeyScanResult {
  const maps = loadAllLanguages();
  const languages = Object.keys(maps);

  const keySet = new Set<string>();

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

export function findMissingKeys(
  sourceLang: string,
  targetLang: string
): string[] {
  const maps = loadAllLanguages();

  const source = maps[sourceLang] || {};
  const target = maps[targetLang] || {};

  const missing: string[] = [];

  for (const key of Object.keys(source)) {
    if (!target[key]) {
      missing.push(key);
    }
  }

  return missing;
}