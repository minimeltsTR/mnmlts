import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

export default function serverCard(): MetadataRoute.Sitemap {
  // This file is a JSON endpoint, not a sitemap. Next.js MetadataRoute doesn't
  // fit here; we return a JSON response via Route Handler below.
  return [];
}

// The actual route handler for /.well-known/mcp/server-card.json
export async function GET() {
  const card = {
    name: "minimelts MCP Server",
    version: "1.0.0",
    description: "minimelts.com.tr MCP server for agents",
    endpoint: `${SITE_URL}/.well-known/mcp`,
    protocol: "mcp",
    capabilities: {
      tools: {
        contact_minimelts: {
          description:
            "Send a contact message to minimelts Gıda for franchise inquiries or general questions",
          inputSchema: {
            type: "object",
            properties: {
              name: { type: "string", description: "Sender's full name" },
              email: { type: "string", description: "Sender's email address" },
              message: { type: "string", description: "Message content" },
            },
            required: ["name", "email", "message"],
          },
        },
      },
      resources: [
        {
          uri: `${SITE_URL}/llms.txt`,
          name: "llms.txt",
          mimeType: "text/markdown",
          description: "Site summary and key pages for agents",
        },
        {
          uri: `${SITE_URL}/`,
          name: "Homepage",
          mimeType: "text/html",
          description: "minimelts homepage",
        },
      ],
    },
  };

  return new Response(JSON.stringify(card, null, 2), {
    headers: {
      "Content-Type": "application/json",
      "Cache-Control": "public, max-age=86400",
    },
  });
}