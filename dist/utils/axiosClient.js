import axios from "axios";
export const http = axios.create({
    timeout: 8000,
    headers: {
        "User-Agent": "mcp-i18n-server/1.0"
    }
});
// Optional: basic error logging
http.interceptors.response.use((response) => response, (error) => {
    console.warn("HTTP error:", error.message);
    return Promise.reject(error);
});
