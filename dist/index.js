import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { ListToolsRequestSchema, CallToolRequestSchema } from "@modelcontextprotocol/sdk/types.js";
import { listLanguagesTool } from "./tools/listLanguages.js";
import { listKeysTool } from "./tools/listKeys.js";
import { translateMissingTool } from "./tools/translateMissing.js";
import { updateTranslationTool } from "./tools/updateTranslation.js";
const server = new Server({
    name: "i18n-mcp-server",
    version: "1.0.0"
}, {
    capabilities: {
        tools: {},
    },
});
const tools = [
    {
        name: "listLanguages",
        description: "List available languages",
        inputSchema: listLanguagesTool.schema,
    },
    {
        name: "listKeys",
        description: "List all translation keys and language maps",
        inputSchema: listKeysTool.schema,
    },
    {
        name: "translateMissing",
        description: "Translate missing keys from one language to another",
        inputSchema: translateMissingTool.schema,
    },
    {
        name: "updateTranslation",
        description: "Update or insert a translation key for a language",
        inputSchema: updateTranslationTool.schema,
    },
];
server.setRequestHandler(ListToolsRequestSchema, async () => {
    return { tools };
});
server.setRequestHandler(CallToolRequestSchema, async (request) => {
    const { name, arguments: args = {} } = request.params;
    switch (name) {
        case "listLanguages":
            return await listLanguagesTool.handler(args);
        case "listKeys":
            return await listKeysTool.handler(args);
        case "translateMissing":
            return await translateMissingTool.handler(args);
        case "updateTranslation":
            return await updateTranslationTool.handler(args);
        default:
            return {
                content: [{ type: "text", text: `Error: Unknown tool: ${name}` }],
                isError: true,
            };
    }
});
const transport = new StdioServerTransport();
await server.connect(transport);
