import type { Metadata, Viewport } from "next";
import { Onest } from "next/font/google";
import { site } from "@/lib/site";
import { ui } from "@/lib/i18n";
import PreloaderLogo from "@/components/PreloaderLogo";
import "../globals.css";

const onest = Onest({ subsets: ["latin", "cyrillic"], variable: "--font-onest", display: "swap" });

const title = "Стоматологія в Полтаві — Sarkisian Dental Clinic";
const description =
  "Стоматологія в Полтаві: лікування карієсу, імплантація, протезування, відбілювання та дитяча стоматологія. Безболісно, з планом і ціною до початку лікування. Запис онлайн.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: "%s | Sarkisian Dental Clinic" },
  description,
  keywords: ["стоматологія Полтава", "стоматолог Полтава", "імплантація зубів Полтава", "лікування карієсу Полтава", "відбілювання зубів Полтава", "дитяча стоматологія Полтава"],
  alternates: {
    canonical: "/uk",
    languages: { "en-US": "/", "uk-UA": "/uk", "fr-FR": "/fr", "de-DE": "/de", "it-IT": "/it", "x-default": "/" },
  },
  openGraph: { type: "website", locale: "uk_UA", alternateLocale: ["en_US", "fr_FR", "de_DE", "it_IT"], url: "/uk", siteName: site.name, title, description, images: [{ url: "/logo.png", width: 512, height: 512, alt: "Sarkisian Dental Clinic" }] },
  twitter: { card: "summary", title, description, images: ["/logo.png"] },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
};

export const viewport: Viewport = { themeColor: "#f4f4f4" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="uk" className={onest.variable} suppressHydrationWarning>
        <head>
            <script
                dangerouslySetInnerHTML={{
                    __html: `try{var d=document.documentElement;var t=localStorage.getItem("theme");if(!t)t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";d.dataset.theme=t}catch(e){}
try{if(!sessionStorage.getItem("sdc_intro")&&!matchMedia("(prefers-reduced-motion: reduce)").matches){d.dataset.intro="1";sessionStorage.setItem("sdc_intro","1")}}catch(e){}`,
                }}
            />
        </head>
        <body>
        <PreloaderLogo subtitle={ui.uk.preloaderSub} />
        {children}
        </body>
        </html>
    );
}
