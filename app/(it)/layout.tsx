import type { Metadata, Viewport } from "next";
import { Onest } from "next/font/google";
import { site } from "@/lib/site";
import { ui } from "@/lib/i18n";
import PreloaderLogo from "@/components/PreloaderLogo";
import "../globals.css";

const onest = Onest({ subsets: ["latin", "cyrillic"], variable: "--font-onest", display: "swap" });

const title = "Odontoiatria a Poltava — Sarkisian Dental Clinic";
const description =
  "Cure dentali a Poltava: cura della carie, impianti dentali, protesi, sbiancamento e odontoiatria pediatrica. Cure indolori, con piano e prezzo prima di iniziare. Prenota online.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: "%s | Sarkisian Dental Clinic" },
  description,
  keywords: ["dentista Poltava", "clinica dentale Poltava", "impianti dentali Poltava", "cura della carie Poltava", "sbiancamento dentale Poltava", "odontoiatria pediatrica Poltava"],
  alternates: {
    canonical: "/it",
    languages: { "en-US": "/", "uk-UA": "/uk", "fr-FR": "/fr", "de-DE": "/de", "it-IT": "/it", "x-default": "/" },
  },
  openGraph: { type: "website", locale: "it_IT", alternateLocale: ["en_US", "uk_UA", "fr_FR", "de_DE"], url: "/it", siteName: site.name, title, description, images: [{ url: "/logo.png", width: 512, height: 512, alt: "Sarkisian Dental Clinic" }] },
  twitter: { card: "summary", title, description, images: ["/logo.png"] },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
};

export const viewport: Viewport = { themeColor: "#f4f4f4" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="it" className={onest.variable} suppressHydrationWarning>
        <head>
            <script
                dangerouslySetInnerHTML={{
                    __html: `try{var d=document.documentElement;var t=localStorage.getItem("theme");if(!t)t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";d.dataset.theme=t}catch(e){}
try{if(!sessionStorage.getItem("sdc_intro")&&!matchMedia("(prefers-reduced-motion: reduce)").matches){d.dataset.intro="1";sessionStorage.setItem("sdc_intro","1")}}catch(e){}`,
                }}
            />
        </head>
        <body>
        <PreloaderLogo subtitle={ui.it.preloaderSub} />
        {children}
        </body>
        </html>
    );
}
