import { http } from "../utils/axiosClient.js";
import { TranslationProvider } from "./base.js";

export const MyMemoryProvider: TranslationProvider = {
  name: "mymemory",

  async translate(text, from, to) {
    const response = await http.get("https://api.mymemory.translated.net/get", {
      params: {
        q: text,
        langpair: `${from}|${to}`
      }
    });

    return response.data.responseData.translatedText;
  }
};