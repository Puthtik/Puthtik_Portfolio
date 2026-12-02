import type { IconType } from "react-icons";
import { DiMsqlServer } from "react-icons/di";
import { FaJava } from "react-icons/fa";
import {
  SiCss,
  SiDocker,
  SiFastapi,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJsonwebtokens,
  SiJavascript,
  SiKeycloak,
  SiLinux,
  SiMysql,
  SiNextdotjs,
  SiOllama,
  SiPostgresql,
  SiPython,
  SiRabbitmq,
  SiReact,
  SiSpring,
  SiSpringboot,
  SiSpringsecurity,
  SiTailwindcss,
  SiThymeleaf,
  SiTypescript,
} from "react-icons/si";
import { TbApi } from "react-icons/tb";

/** Brand colours + logos for each technology (colour is used for hover accents). */
const meta: Record<string, { color: string; Icon: IconType }> = {
  React: { color: "#61DAFB", Icon: SiReact },
  "Next.js": { color: "#FAFAFA", Icon: SiNextdotjs },
  TypeScript: { color: "#3178C6", Icon: SiTypescript },
  JavaScript: { color: "#F7DF1E", Icon: SiJavascript },
  "Tailwind CSS": { color: "#38BDF8", Icon: SiTailwindcss },
  Java: { color: "#F89820", Icon: FaJava },
  "Spring Boot": { color: "#6DB33F", Icon: SiSpringboot },
  Python: { color: "#FFD43B", Icon: SiPython },
  FastAPI: { color: "#05998B", Icon: SiFastapi },
  "REST APIs": { color: "#86EFAC", Icon: TbApi },
  PostgreSQL: { color: "#699ECA", Icon: SiPostgresql },
  MySQL: { color: "#F29111", Icon: SiMysql },
  "SQL Server": { color: "#CC2927", Icon: DiMsqlServer },
  Git: { color: "#F05032", Icon: SiGit },
  Docker: { color: "#2496ED", Icon: SiDocker },
  "Docker Compose": { color: "#2496ED", Icon: SiDocker },
  Linux: { color: "#FCC624", Icon: SiLinux },
  Keycloak: { color: "#4D9DE0", Icon: SiKeycloak },
  RabbitMQ: { color: "#FF6600", Icon: SiRabbitmq },
  HTML: { color: "#E34F26", Icon: SiHtml5 },
  CSS: { color: "#663399", Icon: SiCss },
  "Spring Security": { color: "#6DB33F", Icon: SiSpringsecurity },
  "Spring Cloud": { color: "#6DB33F", Icon: SiSpring },
  JWT: { color: "#FB015B", Icon: SiJsonwebtokens },
  Thymeleaf: { color: "#005F0F", Icon: SiThymeleaf },
  GitHub: { color: "#FAFAFA", Icon: SiGithub },
  Ollama: { color: "#FAFAFA", Icon: SiOllama },
};

export function techMeta(name: string) {
  return meta[name] ?? { color: "#A1A1AA", Icon: TbApi };
}
