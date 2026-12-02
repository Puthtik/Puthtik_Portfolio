import { skillCategories } from "@/data/skills";
import { isPlaceholder } from "@/lib/utils";
import { site, siteUrl } from "@/lib/site";

/** schema.org Person data so search engines understand who the site is about. */
export function JsonLd() {
  const sameAs = [site.github, site.linkedin].filter((u) => !isPlaceholder(u));
  const data = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    jobTitle: site.title,
    description: site.description,
    url: siteUrl,
    affiliation: {
      "@type": "EducationalOrganization",
      name: site.education.school,
      alternateName: site.education.schoolShort,
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: site.education.university,
      alternateName: site.education.universityShort,
    },
    address: { "@type": "PostalAddress", addressLocality: "Phnom Penh", addressCountry: "KH" },
    ...(sameAs.length ? { sameAs } : {}),
    knowsAbout: skillCategories.flatMap((c) => c.skills.map((s) => s.name)),
  };
  return (
    <script
      type="application/ld+json"
      // JSON.stringify output escaped against </script> injection
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
