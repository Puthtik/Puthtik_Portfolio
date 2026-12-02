/**
 * Central site / profile config.
 * Values wrapped in [brackets] or "#" links are PLACEHOLDERS awaiting real info.
 */
/** Public URL of the deployed site. Set NEXT_PUBLIC_SITE_URL in production. */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");

export const site = {
  name: "Morm Puthtik",
  shortName: "MP",
  title: "Full-Stack Developer",
  description:
    "Morm Puthtik is a full-stack developer and Spring Boot microservices developer, currently a student at the Korea Software HRD Center (KSHRD), building practical software with React, Next.js, TypeScript, Java, Spring Boot, Python and FastAPI.",
  location: "Phnom Penh, Cambodia",
  /** Current study / training. */
  education: {
    status: "Student",
    degree: "Bachelor of Computer Science",
    university: "Royal University of Phnom Penh",
    universityShort: "RUPP",
    school: "Korea Software HRD Center",
    schoolShort: "KSHRD",
  },
  email: "puthtik324@gmail.com",
  github: "#", // PLACEHOLDER — e.g. https://github.com/<username>
  linkedin: "#", // PLACEHOLDER — e.g. https://www.linkedin.com/in/<username>
  cv: "/resume/Morm-Puthtik-CV.pdf", // PLACEHOLDER — drop the PDF in public/resume/
  available: true, // shows the "Open to opportunities" badge
  copyrightYear: 2026, // static so the page can be fully prerendered
} as const;
