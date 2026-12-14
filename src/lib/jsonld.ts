import type { PersonalDetails } from "@/types/portfolio";

export function generatePersonJsonLd(
  person: PersonalDetails,
  sameAs: string[] = [],
  url?: string
) {
  if (!person.name) return null;

  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: person.name,
    jobTitle: person.title,
    description: person.bio,
    email: person.email,
    ...(url ? { url } : {}),
    ...(sameAs.length > 0 ? { sameAs } : {}),
    address: {
      "@type": "PostalAddress",
      addressLocality: person.location,
    },
  };
}
