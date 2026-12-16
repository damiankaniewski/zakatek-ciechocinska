import {
  absoluteUrl,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_TITLE,
  SITE_URL,
} from "@/lib/site";

// Dane strukturalne schema.org. Celowo bez cen: strona jest statyczna, więc po
// zmianie ceny w API byłyby nieaktualne aż do kolejnego builda.
const home = absoluteUrl("/");
const id = (name: string) => `${SITE_URL}/#${name}`;

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": id("website"),
      url: home,
      name: SITE_NAME,
      inLanguage: "pl-PL",
      publisher: { "@id": id("agent") },
    },
    {
      "@type": "RealEstateListing",
      "@id": id("webpage"),
      url: home,
      name: SITE_TITLE,
      description: SITE_DESCRIPTION,
      inLanguage: "pl-PL",
      isPartOf: { "@id": id("website") },
      mainEntity: { "@id": id("building") },
    },
    {
      "@type": "ApartmentComplex",
      "@id": id("building"),
      name: SITE_NAME,
      description: SITE_DESCRIPTION,
      url: home,
      image: [
        absoluteUrl("/ciechocinska_front.webp"),
        absoluteUrl("/ciechocinska_ogrod.webp"),
      ],
      address: {
        "@type": "PostalAddress",
        streetAddress: "ul. Ciechocińska",
        addressLocality: "Kraków",
        addressRegion: "małopolskie",
        addressCountry: "PL",
      },
      hasMap:
        "https://www.google.com/maps/search/?api=1&query=Ciechoci%C5%84ska%2C+Krak%C3%B3w",
      numberOfAccommodationUnits: {
        "@type": "QuantitativeValue",
        value: 23,
      },
      amenityFeature: [
        "Garaż podziemny",
        "Komórki lokatorskie",
        "Balkony",
        "Ogródki na parterze",
        "Ogrodzony teren z bramą wjazdową",
      ].map((name) => ({
        "@type": "LocationFeatureSpecification",
        name,
        value: true,
      })),
    },
    {
      "@type": "RealEstateAgent",
      "@id": id("agent"),
      name: "N20 Nieruchomości",
      url: "https://www.n20.pl/",
      logo: absoluteUrl("/n20logoCzarne.png"),
      image: absoluteUrl("/n20logoCzarne.png"),
      telephone: "+48790557503",
      email: "iwona@n20.pl",
      areaServed: { "@type": "City", name: "Kraków" },
      sameAs: [
        "https://www.facebook.com/N20RealEstate",
        "https://www.instagram.com/n20_nieruchomosci",
      ],
    },
  ],
};

export default function JsonLd() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
      }}
    />
  );
}
