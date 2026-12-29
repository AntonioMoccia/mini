import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Geist, Geist_Mono } from "next/font/google";
import "../globals.css";
import { LocaleProvider } from "../context/locale";
import { ROUTES, type Locale } from "../i18n/config";
import { getDictionary } from "../i18n/dictionaries";
import type { Dictionary } from "../i18n/it";
import { CONTACT_EMAIL, LOGO_PNG, OG_IMAGE, SITE_NAME, SITE_URL, SOCIAL_LINKS } from "../lib/site";
import JsonLd from "./JsonLd";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export function rootMetadata(locale: Locale): Metadata {
  const { meta } = getDictionary(locale);
  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: "Oleificio Minichiello",
      template: "%s | Oleificio Minichiello",
    },
    description: meta.siteDescription,
    applicationName: SITE_NAME,
    keywords: meta.keywords,
    authors: [{ name: "Oleificio Minichiello" }],
    creator: "Oleificio Minichiello",
    publisher: "Oleificio Minichiello",
    openGraph: {
      type: "website",
      locale: meta.ogLocale,
      url: ROUTES.home[locale],
      siteName: SITE_NAME,
      title: meta.socialTitle,
      description: meta.siteDescription,
      images: [{ ...OG_IMAGE, alt: meta.ogImageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: meta.socialTitle,
      description: meta.siteDescription,
      images: [OG_IMAGE.url],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, "max-image-preview": "large" },
    },
    appleWebApp: { title: SITE_NAME },
    // Codice di verifica Google Search Console (variabile d'ambiente, opzionale)
    verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
      ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
      : undefined,
    category: "food",
    formatDetection: { telephone: false },
    icons: {
      icon: [
        { url: "/favicon.ico", sizes: "any" },
        { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
        { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
        { url: "/favicon-96x96.png", sizes: "96x96", type: "image/png" },
        { url: "/android-icon-192x192.png", sizes: "192x192", type: "image/png" },
      ],
      apple: [
        { url: "/apple-icon-57x57.png", sizes: "57x57" },
        { url: "/apple-icon-60x60.png", sizes: "60x60" },
        { url: "/apple-icon-72x72.png", sizes: "72x72" },
        { url: "/apple-icon-76x76.png", sizes: "76x76" },
        { url: "/apple-icon-114x114.png", sizes: "114x114" },
        { url: "/apple-icon-120x120.png", sizes: "120x120" },
        { url: "/apple-icon-144x144.png", sizes: "144x144" },
        { url: "/apple-icon-152x152.png", sizes: "152x152" },
        { url: "/apple-icon-180x180.png", sizes: "180x180" },
      ],
    },
    other: {
      "msapplication-TileColor": "#000000",
      "msapplication-TileImage": "/ms-icon-144x144.png",
      "msapplication-config": "/browserconfig.xml",
    },
  };
}

export const rootViewport: Viewport = {
  themeColor: "#000000",
};

const organizationJsonLd = ({ meta }: Dictionary) => {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: "Oleificio Minichiello",
        alternateName: "Ariella",
        description: meta.siteDescription,
        url: SITE_URL,
        logo: {
          "@type": "ImageObject",
          url: `${SITE_URL}${LOGO_PNG.url}`,
          width: LOGO_PNG.width,
          height: LOGO_PNG.height,
        },
        image: `${SITE_URL}${OG_IMAGE.url}`,
        email: CONTACT_EMAIL,
        foundingDate: "1976",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Grottaminarda",
          addressRegion: "AV",
          addressCountry: "IT",
        },
        sameAs: [SOCIAL_LINKS.facebook],
        brand: { "@type": "Brand", name: "Ariella" },
        knowsAbout: meta.knowsAbout,
        areaServed: { "@type": "AdministrativeArea", name: "Irpinia" },
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: SITE_NAME,
        alternateName: "Ariella",
        inLanguage: ["it-IT", "en"],
        publisher: { "@id": `${SITE_URL}/#organization` },
      },
    ],
  };
};

export default function RootDocument({
  locale,
  children,
}: Readonly<{
  locale: Locale;
  children: React.ReactNode;
}>) {
  const t = getDictionary(locale);
  return (
    <html lang={locale}>
      <head>
        {/* iubenda: cookie banner e gestione consenso, caricato prima di ogni altro script */}
        <Script
          id="iubenda-cs"
          src="https://embeds.iubenda.com/widgets/c80d113f-9b05-4004-bca9-9347260ba199.js"
          strategy="beforeInteractive"
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} bg-black antialiased`}
      >
        <JsonLd data={organizationJsonLd(t)} />
        <LocaleProvider locale={locale} t={t}>{children}</LocaleProvider>
      </body>
    </html>
  );
}
