import { http } from "../utils/axiosClient.js";
import { TranslationProvider } from "./base.js";

export const LibreTranslateProvider = (endpoint: string): TranslationProvider => ({
  name: "libretranslate",

  async translate(text, from, to) {
    const response = await http.post(`${endpoint}/translate`, {
      q: text,
      source: from,
      target: to,
      format: "text"
    });

    return response.data.translatedText;
  }
});