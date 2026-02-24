import { http } from "../utils/axiosClient.js";
export const LibreTranslateProvider = (endpoint) => ({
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
