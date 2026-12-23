// Shared clinic data (same for all languages). Translated texts live in lib/content.ts and lib/i18n.ts.
// TODO: replace with real clinic data
export const site = {
  name: "Sarkisian Dental Clinic",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://sarkisian-dental.com.ua",
  phone: "+380 97 067 66 77",
  phoneHref: "tel:+380970676677",
  // Working days for the calendar (0 = Sunday, 1 = Monday … 6 = Saturday)
  workDays: [1, 2, 3, 4, 5, 6],
  mapUrl: "https://maps.google.com/?q=%D0%B2%D1%83%D0%BB.%20%D0%93%D0%B5%D1%80%D0%BE%D1%97%D0%B2%20%D0%90%D0%B7%D0%BE%D0%B2%D0%B0%2C%204%2C%20%D0%9F%D0%BE%D0%BB%D1%82%D0%B0%D0%B2%D0%B0",
  // Google Maps embed: replace q=... with the exact clinic address
  mapEmbed: "https://www.google.com/maps?q=%D0%B2%D1%83%D0%BB.%20%D0%93%D0%B5%D1%80%D0%BE%D1%97%D0%B2%20%D0%90%D0%B7%D0%BE%D0%B2%D0%B0%2C%204%2C%20%D0%9F%D0%BE%D0%BB%D1%82%D0%B0%D0%B2%D0%B0&z=16&output=embed",
  // Hero background video: put the file in public/ and set its path, e.g. "/hero.mp4"
  heroVideo: "",
  instagram: "https://www.instagram.com/sdc_dentistry/",
};
