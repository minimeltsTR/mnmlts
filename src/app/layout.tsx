import type { Metadata, Viewport } from "next";
import { Baloo_2, Nunito } from "next/font/google";
import { SITE } from "@/lib/site";
import { JsonLd } from "@/components/seo/JsonLd";
import { WebMCPTools } from "@/components/sections/WebMCPTools";
import "./globals.css";

const baloo2 = Baloo_2({ subsets: ["latin", "latin-ext"], variable: "--font-baloo2", weight: "800" });
const nunito = Nunito({ subsets: ["latin", "latin-ext"], variable: "--font-nunito" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    template: "%s | minimelts",
    default: "minimelts – Mutluluk Avucunun İçinde",
  },
  description:
    "minimelts rengarenk tatlarıyla her tanesinde bir mutluluk sunuyor. -197°C kriyojenik teknoloji ile üretilen, yapay koruyucu içermeyen doyurucu dondurma deneyimi.",
  keywords: [
    "minimelts", "dondurma", "rengarenk tatlar", "kriyojenik dondurma",
    "franchise", "bayilik", "ankara", "doğal gıda boyası", "tuzsuz"
  ],
  authors: [{ name: "minimelts" }],
  creator: "minimelts",
  publisher: "minimelts Gıda",
  openGraph: {
    title: "minimelts – Mutluluk Avucunun İçinde",
    description:
      "minimelts rengarenk tatlarıyla her tanesinde bir mutluluk sunuyor. -197°C kriyojenik teknoloji ile üretilen, yapay koruyucu içermeyen dondurma deneyimi.",
    type: "website",
    locale: "tr_TR",
    siteName: "minimelts",
    url: SITE.url,
    images: [
      {
        url: `${SITE.url}${SITE.ogImage}`,
        width: 1200,
        height: 630,
        alt: "minimelts rengarenk dondurma tatları",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "minimelts",
    description:
      "minimelts rengarenk tatlarıyla her tanesinde bir mutluluk sunuyor.",
    images: [`${SITE.url}${SITE.ogImage}`],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "32x32", type: "image/x-icon" },
      { url: "/favicon-150x150.webp", sizes: "150x150", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.webp", sizes: "300x300", type: "image/png" },
    ],
  },
  alternates: {
    canonical: "/",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0f172a" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="tr" dir="ltr" className={`${baloo2.variable} ${nunito.variable} h-full antialiased`}>
      <head>
        <link rel="manifest" href="/manifest.webmanifest" />
        <script async src="https://www.googletagmanager.com/gtm.js?id=GTM-K3QHLG3D"></script>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
            `,
          }}
        />
      </head>
      <body className="min-h-dvh flex flex-col overflow-x-hidden">
        <WebMCPTools />
        <JsonLd
          breadcrumbs={[{ name: "Anasayfa", url: "/" }]}
          pageType="HomePage"
        />
        {children}
      </body>
    </html>
  );
}

