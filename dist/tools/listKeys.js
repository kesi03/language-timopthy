import { scanAllKeys } from "../i18n/keyScanner.js";
export const listKeysTool = {
    schema: {
        type: "object",
        properties: {},
        required: []
    },
    handler: async (args) => {
        const { allKeys, languages, maps } = scanAllKeys();
        return {
            keys: allKeys,
            languages,
            translations: maps
        };
    }
};
