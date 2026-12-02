import type { Project } from "@/types";

/**
 * Project content. Links set to undefined render as "coming soon" placeholders.
 * Descriptions marked [PLACEHOLDER] need real details.
 */
export const projects: Project[] = [
  {
    slug: "hrd-intelligence",
    title: "HRD Intelligence",
    tagline: "AI-powered management platform",
    description:
      "An AI-powered management platform built on a microservice architecture with centralized identity and access management.",
    details: [
      "Spring Boot microservices for the core business domains.",
      "FastAPI service for the AI features.",
      "Keycloak for authentication and role-based access.",
      "[PLACEHOLDER] Describe your role, the problem solved and key outcomes.",
    ],
    tech: ["Spring Boot", "Microservices", "FastAPI", "Keycloak", "PostgreSQL"],
    accent: "from-green-400/40 via-emerald-500/20 to-transparent",
    preview: "dashboard",
    repoUrl: undefined,
    liveUrl: undefined,
    featured: true,
  },
  {
    slug: "apilens",
    title: "APILens",
    tagline: "KSHRD team project",
    description:
      "A team project at the Korea Software HRD Center, where I worked in the UX/UI design and front-end development team.",
    details: [
      "Collaborated with the team to design the UX/UI and user interfaces.",
      "Implemented data fetching from APIs for the version pages.",
      "Implemented real-time notifications with Knock.",
      "[PLACEHOLDER] Describe what APILens does and the front-end stack used.",
    ],
    tech: ["UX/UI", "REST APIs", "Knock"],
    accent: "from-green-300/35 via-emerald-400/15 to-transparent",
    preview: "dashboard",
    repoUrl: undefined,
    liveUrl: undefined,
  },
  {
    slug: "rag-application",
    title: "RAG Application",
    tagline: "Retrieval-Augmented Generation",
    description:
      "A Retrieval-Augmented Generation application that answers questions grounded in your own documents using a locally hosted LLM.",
    details: [
      "Runs language models locally through Ollama.",
      "Stores and searches document embeddings in ChromaDB.",
      "[PLACEHOLDER] Describe the data sources, pipeline and results.",
    ],
    tech: ["Python", "Ollama", "ChromaDB"],
    accent: "from-emerald-400/40 via-teal-500/15 to-transparent",
    preview: "chat",
    repoUrl: undefined,
    liveUrl: undefined,
  },
  {
    slug: "e-commerce-platform",
    title: "E-commerce Platform",
    tagline: "Full-stack online store",
    description:
      "A full-stack e-commerce application covering the product catalogue, cart and checkout flow.",
    details: [
      "[PLACEHOLDER] List the main features (catalogue, cart, orders, admin…).",
      "[PLACEHOLDER] Add the technologies used.",
    ],
    tech: ["[Tech stack TBD]"],
    accent: "from-lime-400/35 via-green-500/15 to-transparent",
    preview: "store",
    repoUrl: undefined,
    liveUrl: undefined,
    placeholder: true,
  },
  {
    slug: "library-management-system",
    title: "Library Management System",
    tagline: "Desktop application",
    description:
      "A desktop application for managing books, members and lending records, built with C# WinForms and SQL Server.",
    details: [
      "Windows Forms desktop UI.",
      "SQL Server database for books, members and loans.",
      "[PLACEHOLDER] Describe key features and what you learned.",
    ],
    tech: ["C#", "WinForms", "SQL Server"],
    accent: "from-teal-400/30 via-cyan-500/10 to-transparent",
    preview: "desktop",
    repoUrl: undefined,
    liveUrl: undefined,
  },
];
