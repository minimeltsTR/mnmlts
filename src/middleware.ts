import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { SITE_URL } from "@/lib/site";

const MARKDOWN_HOMEPAGE = `# minimelts

minimelts rengarenk tatlarıyla her tanesinde bir mutluluk sunuyor. -197°C kriyojenik teknoloji ile üretilen, yapay koruyucu içermeyen doyurucu dondurma deneyimi.

## Ana Sayfa
${SITE_URL}/

## Sayfalar
- Ürünler: ${SITE_URL}/urunler
- Hikayemiz: ${SITE_URL}/hikayemiz
- Bayilik: ${SITE_URL}/bayilik
- İletişim: ${SITE_URL}/iletisim
- Hukuki Hususlar: ${SITE_URL}/terms
- Gizlilik Politikasi: ${SITE_URL}/privacy

## Iletisim
- E-posta: info@minimelts.com.tr
- Telefon: (0 312) 473 22 92 / 0 539 653 42 32
- Adres: Ümit Mahallesi 2483. Caddesi, Ümit, Ümitköy - Alacaatlı Köyü Yolu no:59, 06810 Çankaya/Ankara

## Agent Eriisimi
- Markdown icin Accept: text/markdown baslikli istek yapabilirsiniz.
- MCP Server Card: ${SITE_URL}/.well-known/mcp/server-card.json
- llms.txt: ${SITE_URL}/llms.txt
`;

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // --- Goal 5: Link header on homepage ---
  // --- Goal 4: Serve Markdown when Accept: text/markdown ---
  if (pathname === "/") {
    const accept = request.headers.get("accept") || "";
    const wantsMarkdown = accept.includes("text/markdown");

    if (wantsMarkdown) {
      return new NextResponse(MARKDOWN_HOMEPAGE, {
        status: 200,
        headers: {
          "Content-Type": "text/markdown; charset=utf-8",
          "Cache-Control": "public, max-age=3600",
          "Content-Signal": "search=yes, ai-train=no",
          Link: `<${SITE_URL}/llms.txt>; rel="alternate"; type="text/markdown"`,
        },
      });
    }

    const response = NextResponse.next();
    response.headers.set("Content-Signal", "search=yes, ai-train=no");
    response.headers.set(
      "Link",
      `<${SITE_URL}/llms.txt>; rel="alternate"; type="text/markdown"`
    );
    return response;
  }

  // --- Content-Signal for robots.txt ---
  if (pathname === "/robots.txt") {
    const response = NextResponse.next();
    response.headers.set("Content-Signal", "search=yes, ai-train=no");
    return response;
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - images, videos, public assets (except robots.txt)
     */
    "/((?!api|_next/static|_next/image|favicon.ico)(?!.*\\.(?!txt$)).*)",
  ],
};
