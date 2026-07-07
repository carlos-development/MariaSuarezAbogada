import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import type { ReactNode } from "react";

import "./globals.css";

import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { siteConfig } from "@/data/site";

const manrope = Manrope({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-manrope",
});

const title = `${siteConfig.name} | ${siteConfig.role}`;
const description =
  "Orientación jurídica clara y profesional. Acompañamiento documental en derechos de petición, reclamaciones de telecomunicaciones, habeas data, comparendos, fotomultas, derecho laboral y conciliaciones.";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: title,
    template: `%s | ${siteConfig.shortName}`,
  },
  description,
  keywords: [
    "asesoría jurídica",
    "orientación jurídica",
    "derechos de petición",
    "reclamaciones telecomunicaciones",
    "comparendos",
    "fotomultas",
    "derecho laboral",
    "conciliaciones",
    "habeas data",
    "reportes negativos",
    "revisión documental",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "es_CO",
    url: siteConfig.url,
    siteName: title,
    title,
    description,
    images: [
      {
        url: "/maria-jose-suarez.jpg",
        width: 1080,
        height: 1350,
        alt: "María José Suárez Trujillo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/maria-jose-suarez.jpg"],
  },
  icons: {
    icon: "/favicon.svg",
  },
  manifest: "/manifest.webmanifest",
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es" className={manrope.variable}>
      <body className="font-sans antialiased">
        <SiteHeader />
        {children}
        <SiteFooter />
        <WhatsAppButton />
      </body>
    </html>
  );
}
