import { SITE } from "@/lib/site";

export const dynamic = "force-static";

export async function GET() {
  const markdown = `# minimelts

> minimelts rengarenk tatlarıyla her tanesinde bir mutluluk sunuyor. -197°C kriyojenik teknoloji ile üretilen, yapay koruyucu içermeyen doyurucu dondurma deneyimi.

## Site
- [Ana Sayfa](${SITE.url}/)
- [Ürünler](${SITE.url}/urunler)
- [Hikayemiz](${SITE.url}/hikayemiz)
- [Bayilik](${SITE.url}/bayilik)
- [Iletisim](${SITE.url}/iletisim)
- [Hukuki Hususlar](${SITE.url}/terms)
- [Gizlilik Politikasi](${SITE.url}/privacy)

## Iletisim
- E-posta: ${SITE.contact.email}
- Telefon: ${SITE.contact.phone1} / ${SITE.contact.phone2}
- Adres: ${SITE.contact.address}

## Sosyal Medya
- Instagram: ${SITE.social.instagram}
- Twitter: ${SITE.social.twitter}
- YouTube: ${SITE.social.youtube}
- WhatsApp: ${SITE.social.whatsapp}

## Hakkinda
minimelts, -197°C kriyojenik dondurma teknolojisi ile üretilen, yapay koruyucu içermeyen, rengarenk tatli dondurma deneyimi sunar. Turkiye'de Ankara Ümitköy'de faaliyet gosteren marka, 50 ulkede kanitlanmis is modeli ile bayilik aramaktadir.

## Agent Eriisimi
- Bu site agent-dostu yapilandirilmistir.
- Markdown istendiginde Accept: text/markdown baslikli istekler markdown cevap verir.
- MCP Server Card: ${SITE.url}/.well-known/mcp/server-card.json
- WebMCP tools tarayici ortaminda kayitli olarak calisir.
`;

  return new Response(markdown, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, max-age=86400",
    },
  });
}
