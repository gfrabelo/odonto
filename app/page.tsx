import { GilvanLanding } from "@/components/gilvan-landing";
import { gilvan, gilvanMapUrl, gilvanServices } from "@/data/gilvan";
import { getSaoPauloYear } from "@/lib/sao-paulo-year";
import { siteUrl } from "@/lib/site-url";

export default function Home() {
  const dentistId = siteUrl ? new URL("#consultorio", siteUrl).href : "#consultorio";
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Dentist",
        "@id": dentistId,
        name: gilvan.name,
        description: `Consultório odontológico no ${gilvan.neighborhood}, em ${gilvan.city}, com atendimento em implantes, próteses, estética dental, periodontia e odontologia preventiva.`,
        ...(siteUrl && {
          url: siteUrl.href,
          image: new URL(gilvan.portrait, siteUrl).href,
        }),
        telephone: gilvan.phone,
        address: {
          "@type": "PostalAddress",
          streetAddress: `${gilvan.street}, ${gilvan.neighborhood}`,
          addressLocality: gilvan.city,
          addressRegion: gilvan.state,
          postalCode: gilvan.postalCode,
          addressCountry: "BR",
        },
        hasMap: gilvanMapUrl,
        openingHours: "Mo-Fr 08:30-19:00",
        areaServed: { "@type": "City", name: gilvan.city },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Tratamentos odontológicos",
          itemListElement: gilvanServices.map(({ name, description }) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name, description },
          })),
        },
      },
      {
        "@type": "Person",
        name: gilvan.name,
        jobTitle: "Cirurgião-dentista",
        description: `Cirurgião-dentista desde ${gilvan.practiceSince}, especialista em ${gilvan.specialties.join(" e ")} e pós-graduado em ${gilvan.postgraduate}.`,
        identifier: {
          "@type": "PropertyValue",
          propertyID: "CRO-SP",
          value: gilvan.cro,
        },
        knowsAbout: [...gilvan.specialties, gilvan.postgraduate],
        sameAs: [gilvan.instagramUrl],
        workLocation: { "@id": dentistId },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
      />
      <GilvanLanding initialYear={getSaoPauloYear()} />
    </>
  );
}
