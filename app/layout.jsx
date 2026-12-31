import "./globals.css";

const SITE = "https://alshihab.ae";
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "AutoPartsStore",
  name: "Al Shihab Used Auto Parts & Trading",
  url: SITE,
  image: `${SITE}/img/shop.jpg`,
  logo: `${SITE}/logo.svg`,
  telephone: "+971506138798",
  foundingDate: "1990",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Plot 50, Mussafah M-23",
    addressLocality: "Abu Dhabi",
    addressCountry: "AE",
  },
  sameAs: [
    "https://www.facebook.com/profile.php?id=100090146112090",
    "https://www.instagram.com/alshihabauto/",
  ],
};

export const metadata = {
  metadataBase: new URL(SITE),
  alternates: { canonical: "/" },
  openGraph: {
    title: "Al Shihab | Used Mitsubishi Pajero Parts in Mussafah, Abu Dhabi",
    description: "Genuine GCC-spec used Pajero parts, Nissan Patrol parts and car trading. Since 1990.",
    url: SITE,
    siteName: "Al Shihab Used Auto Parts",
    images: ["/img/shop.jpg"],
    type: "website",
  },
  title: "Al Shihab | Used Mitsubishi Pajero Parts in Mussafah, Abu Dhabi",
  description:
    "Genuine used Pajero spare parts (2001–2022, GCC spec): ABS units, differentials, engines, transmissions. Mussafah M-23. Wholesale export available.",
};

export default function Layout({ children }) {
  return (
    <html lang="en" data-theme="shihab" className="scroll-smooth scroll-pt-20">
      <body className="bg-base-100 text-base-content font-sans text-[17px] leading-[1.6]">
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
