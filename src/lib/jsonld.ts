import { profile } from "@/data/portfolio";

/** schema.org Person data for search engines. */
export function personJsonLd(): string {
  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.role,
    email: `mailto:${profile.email}`,
    url: profile.siteUrl,
    address: { "@type": "PostalAddress", addressLocality: "Mumbai", addressCountry: "IN" },
    alumniOf: "Shah & Anchor Kutchhi Engineering College",
    sameAs: [profile.links.github, profile.links.linkedin],
  }).replace(/</g, "\\u003c");
}
