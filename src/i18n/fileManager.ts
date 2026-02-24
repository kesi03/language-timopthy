import fs from "fs";
import path from "path";

export const LOCALES_DIR = path.join(process.cwd(), "locales");

export function getLanguages(): string[] {
  if (!fs.existsSync(LOCALES_DIR)) {
    throw new Error(`Locales directory not found: ${LOCALES_DIR}`);
  }

  return fs
    .readdirSync(LOCALES_DIR)
    .filter((entry) =>
      fs.statSync(path.join(LOCALES_DIR, entry)).isDirectory()
    );
}

export function loadLanguage(lang: string): Record<string, string> {
  const filePath = path.join(LOCALES_DIR, lang, "translation.json");

  if (!fs.existsSync(filePath)) {
    throw new Error(`Translation file not found: ${filePath}`);
  }

  const raw = fs.readFileSync(filePath, "utf8");
  return JSON.parse(raw);
}

export function saveLanguage(lang: string, data: Record<string, string>): void {
  const dirPath = path.join(LOCALES_DIR, lang);
  const filePath = path.join(dirPath, "translation.json");

  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }

  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), "utf8");
}

export function loadAllLanguages(): Record<string, Record<string, string>> {
  const langs = getLanguages();
  const result: Record<string, Record<string, string>> = {};

  for (const lang of langs) {
    result[lang] = loadLanguage(lang);
  }

  return result;
}