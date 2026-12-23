import { localeMeta, type Locale } from "@/lib/i18n";
import { content } from "@/lib/content";
import { site } from "@/lib/site";

export default function JsonLd({ locale }: { locale: Locale }) {
  const c = content[locale];
  const meta = localeMeta[locale];
  const lang = locale;
  const data = [
    {
      "@context": "https://schema.org",
      "@type": ["Dentist", "LocalBusiness"],
      "@id": `${site.url}/#clinic`,
      name: site.name,
      url: meta.path === "/" ? site.url : `${site.url}${meta.path}`,
      inLanguage: lang,
      image: `${site.url}/logo.png`,
      logo: `${site.url}/logo.png`,
      telephone: site.phone,
      medicalSpecialty: "Dentistry",
      address: { "@type": "PostalAddress", streetAddress: c.street, addressLocality: c.city, addressRegion: meta.region, addressCountry: "UA" },
      areaServed: { "@type": "City", name: c.city },
      openingHoursSpecification: [{ "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"], opens: "09:00", closes: "19:00" }],
      sameAs: [site.instagram],
      makesOffer: c.services.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "MedicalProcedure", name: s.title } })),
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      inLanguage: lang,
      mainEntity: c.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ];
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
