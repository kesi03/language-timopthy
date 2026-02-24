import { MyMemoryProvider } from "./mymemory.js";
import { LibreTranslateProvider } from "./libretranslate.js";
import { LingvaProvider } from "./lingva.js";
/**
 * List of translation providers in priority order.
 * The first working provider wins.
 */
export const providers = [
    MyMemoryProvider,
    LibreTranslateProvider("https://libretranslate.com"),
    LingvaProvider("https://lingva.ml")
];
/**
 * Attempts translation using each provider in order.
 * Falls back automatically if one fails.
 */
export async function translateWithFallback(text, from, to) {
    for (const provider of providers) {
        try {
            const result = await provider.translate(text, from, to);
            return { provider: provider.name, result };
        }
        catch (err) {
            console.warn(`Provider failed: ${provider.name} — ${err.message}`);
        }
    }
    throw new Error("All translation providers failed");
}
