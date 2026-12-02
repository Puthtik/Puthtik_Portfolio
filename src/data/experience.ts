import type { TimelineItem } from "@/types";

/**
 * Timeline entries, sourced from CV v2. Anything in [brackets] is a PLACEHOLDER —
 * replace with real details.
 */
export const timeline: TimelineItem[] = [
  {
    id: "hrd-intelligence",
    kind: "project",
    title: "HRD Intelligence — Full-Stack Development",
    org: "[Team / Organization]",
    period: "[20XX] — Present",
    description:
      "Building an AI-powered management platform with Spring Boot microservices, a FastAPI AI service, Keycloak and PostgreSQL.",
    tags: ["Spring Boot", "FastAPI", "Keycloak"],
  },
  {
    id: "kshrd-advanced",
    kind: "training",
    title: "Advanced Course",
    org: "Korea Software HRD Center (KSHRD)",
    period: "Aug 2026 — Dec 2026",
    description:
      "Spring Boot microservices with Spring Cloud (API Gateway, Service Discovery), Spring Security with Keycloak (OAuth2 / OpenID Connect), RabbitMQ messaging, Next.js and React, Python with FastAPI, RAG with Ollama and ChromaDB, and Docker Compose.",
    tags: ["Microservices", "Spring Cloud", "Keycloak", "RabbitMQ", "FastAPI"],
  },
  {
    id: "apilens",
    kind: "project",
    title: "APILens — UX/UI Design & Front-end Development",
    org: "KSHRD Center, Phnom Penh",
    period: "Apr 2026 — Jun 2026",
    description:
      "Collaborated with the team to design the UX/UI and user interfaces, and implemented API data fetching for the version pages plus real-time notifications with Knock.",
    tags: ["UX/UI", "Front-end", "Knock"],
  },
  {
    id: "kshrd-basic",
    kind: "training",
    title: "Basic Course — 810 hours",
    org: "Korea Software HRD Center (KSHRD)",
    period: "Feb 2026 — Jul 2026",
    description:
      "Java (J2SE, OOP, J2EE with Maven and MVC), web development with HTML, CSS, JavaScript, TypeScript, Tailwind CSS and Next.js, Spring Boot with MyBatis, RESTful web services, Spring Security, JWT and Thymeleaf, data modelling with PostgreSQL, plus Linux, Docker, Git & GitHub and UX/UI.",
    tags: ["Java", "Spring Boot", "Next.js", "PostgreSQL"],
  },
  {
    id: "education",
    kind: "education",
    title: "Bachelor of Computer Science",
    org: "Royal University of Phnom Penh",
    period: "2022 — 2026",
    description:
      "Bachelor's degree in Computer Science. Along the way moved from desktop apps in C# to web development with React, Next.js and TypeScript, then into backend services with Java, Spring Boot and Python.",
    tags: ["Computer Science"],
  },
];
