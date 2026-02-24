import { Server } from "@modelcontextprotocol/sdk/server";
import { listLanguagesTool } from "./tools/listLanguages.js";
import { listKeysTool } from "./tools/listKeys.js";
import { translateMissingTool } from "./tools/translateMissing.js";
import { updateTranslationTool } from "./tools/updateTranslation.js";
async function main() {
    const server = new Server({
        name: "i18n-mcp-server",
        version: "1.0.0"
    });
    server.tool("listLanguages", listLanguagesTool.schema, listLanguagesTool.handler);
    server.tool("listKeys", listKeysTool.schema, listKeysTool.handler);
    server.tool("translateMissing", translateMissingTool.schema, translateMissingTool.handler);
    server.tool("updateTranslation", updateTranslationTool.schema, updateTranslationTool.handler);
    await server.start();
}
main().catch((err) => {
    console.error("Server failed to start:", err);
    process.exit(1);
});
