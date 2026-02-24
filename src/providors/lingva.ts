import { http } from "../utils/axiosClient.js";
import { TranslationProvider } from "./base.js";

export const LingvaProvider = (endpoint: string): TranslationProvider => ({
  name: "lingva",

  async translate(text, from, to) {
    const url = `${endpoint}/api/v1/${from}/${to}/${encodeURIComponent(text)}`;

    const response = await http.get(url);

    return response.data.translation;
  }
});