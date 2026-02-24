import { getLanguages } from "../i18n/fileManager.js";

export const listLanguagesTool = {
  schema: {
    type: "object",
    properties: {},
    required: []
  },

  handler: async (args: any) => {
    const languages = getLanguages();
    return { languages };
  }
};