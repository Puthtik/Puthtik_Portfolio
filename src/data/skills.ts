import type { SkillCategory } from "@/types";

/** What I specialise in — shown above the skill categories. */
export const specializations = [
  {
    id: "full-stack",
    title: "Full-Stack Developer",
    text: "React and Next.js frontends wired to typed, well-structured APIs, end to end.",
    tech: ["React", "Next.js", "TypeScript", "PostgreSQL"],
  },
  {
    id: "microservices",
    title: "Spring Boot Microservices",
    text: "Java services split around clear contracts, secured with Keycloak and connected through RabbitMQ.",
    tech: ["Java", "Spring Boot", "Keycloak", "RabbitMQ", "Docker"],
  },
] as const;

export const skillCategories: SkillCategory[] = [
  {
    id: "frontend",
    title: "Frontend",
    description: "Interfaces that are fast, accessible and typed end to end.",
    icon: "frontend",
    skills: [
      { name: "React" },
      { name: "Next.js" },
      { name: "TypeScript" },
      { name: "JavaScript" },
      { name: "HTML" },
      { name: "CSS" },
      { name: "Tailwind CSS" },
    ],
  },
  {
    id: "backend",
    title: "Backend",
    description: "Spring Boot microservices and APIs designed around clear contracts.",
    icon: "backend",
    skills: [
      { name: "Java" },
      { name: "Spring Boot" },
      { name: "Spring Cloud" },
      { name: "Spring Security" },
      { name: "JWT" },
      { name: "MyBatis" },
      { name: "Thymeleaf" },
      { name: "Python" },
      { name: "FastAPI" },
      { name: "REST APIs" },
    ],
  },
  {
    id: "database",
    title: "Database",
    description: "Relational modelling, queries and data integrity.",
    icon: "database",
    skills: [{ name: "PostgreSQL" }, { name: "MySQL" }, { name: "SQL Server" }],
  },
  {
    id: "tools",
    title: "Tools & Technologies",
    description: "The tooling that ships, secures and connects systems.",
    icon: "tools",
    skills: [
      { name: "Git" },
      { name: "GitHub" },
      { name: "Docker" },
      { name: "Docker Compose" },
      { name: "Linux" },
      { name: "Keycloak" },
      { name: "RabbitMQ" },
      { name: "Ollama" },
      { name: "ChromaDB" },
    ],
  },
];
