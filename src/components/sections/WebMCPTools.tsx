"use client";

import { useEffect } from "react";

export function WebMCPTools() {
  useEffect(() => {
    const registerTools = async () => {
      // @ts-ignore - navigator.modelContext is a WebMCP API, may not exist in all browsers
      const modelContext = (navigator as any)?.modelContext;
      if (!modelContext || !modelContext.registerTool) return;

      try {
        await modelContext.registerTool({
          name: "contact_minimelts",
          description:
            "Send a contact message to minimelts Gıda for franchise inquiries or general questions",
          inputSchema: {
            type: "object",
            properties: {
              name: {
                type: "string",
                description: "Sender's full name",
              },
              email: {
                type: "string",
                description: "Sender's email address",
              },
              message: {
                type: "string",
                description: "Message content",
              },
            },
            required: ["name", "email", "message"],
          },
          execute: async ({ name, email, message }: any) => {
            try {
              const response = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                  access_key: "ebc4e6fb-b7d4-470f-8823-f2d15b0e7a5b",
                  name,
                  email,
                  message,
                  subject: "minimelts İletişim Formu (via WebMCP)",
                }),
              });
              const result = await response.json();
              return {
                success: response.ok && result.success,
                message: result.success
                  ? "Mesajınız başarıyla gönderildi."
                  : "Mesaj gönderilirken bir hata oluştu.",
              };
            } catch (err) {
              return {
                success: false,
                message: "İletişim formu çağrısı başarısız oldu.",
              };
            }
          },
        });
      } catch (e) {
        // WebMCP not supported in this browser — silently ignore
        console.debug("WebMCP tools not available in this browser");
      }
    };

    registerTools();
  }, []);

  return null;
}