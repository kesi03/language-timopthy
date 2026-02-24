export interface TranslationProvider {
  /** Unique provider name (e.g., "mymemory", "libretranslate") */
  name: string;

  /**
   * Translate text from one language to another.
   * @param text - The text to translate
   * @param from - Source language code (e.g., "en")
   * @param to - Target language code (e.g., "fr")
   * @returns The translated text
   */
  translate(text: string, from: string, to: string): Promise<string>;
}