import { Boxes, BrainCircuit, Briefcase, GraduationCap, Languages, Layers, MapPin, MonitorSmartphone, Puzzle, User, Workflow } from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { PlaceholderTag } from "@/components/ui/Badge";
import { Terminal } from "@/components/aceternity/terminal";
import { site } from "@/lib/site";
import { projects } from "@/data/projects";

const personalInfo = [
  { icon: User, label: "Name", value: site.name },
  { icon: Briefcase, label: "Focus", value: "Full-Stack · Spring Boot Microservices" },
  {
    icon: GraduationCap,
    label: "Status",
    value: `${site.education.status} at ${site.education.school} (${site.education.schoolShort})`,
  },
  {
    icon: GraduationCap,
    label: "Degree",
    value: `${site.education.degree}, ${site.education.university} (${site.education.universityShort})`,
  },
  { icon: Languages, label: "Languages", value: "Khmer (native) · English" },
  { icon: MapPin, label: "Location", value: site.location },
];

const interests = [
  { icon: Layers, title: "Full-stack web apps", text: "Typed frontends with React & Next.js on top of well-structured APIs." },
  { icon: Workflow, title: "Distributed backends", text: "Spring Boot microservices, messaging with RabbitMQ and SSO with Keycloak." },
  { icon: BrainCircuit, title: "Applied AI", text: "Retrieval-Augmented Generation with local LLMs and vector databases." },
];

const approach = [
  { step: "01", title: "Understand", text: "Start from the real problem and the people who have it." },
  { step: "02", title: "Design", text: "Model the data and define clear API contracts first." },
  { step: "03", title: "Build", text: "Ship small, typed, testable pieces and iterate." },
];

const highlights = [
  { icon: Boxes, label: "Microservice architecture", value: "HRD Intelligence" },
  { icon: BrainCircuit, label: "RAG with local LLMs", value: "Ollama + ChromaDB" },
  { icon: MonitorSmartphone, label: "Desktop → Web", value: "C# to Next.js" },
  { icon: Puzzle, label: "Featured projects", value: String(projects.length) },
];

export function About() {
  return (
    <Section id="about">
      <SectionHeading
        index="01"
        eyebrow="About me"
        title={
          <>
            A developer who enjoys turning{" "}
            <span className="text-fg-muted">ideas into practical software.</span>
          </>
        }
      />

      <div className="grid gap-5 lg:grid-cols-5">
        {/* Bio */}
        <Reveal className="lg:col-span-3">
          <SpotlightCard className="h-full p-7 sm:p-9">
            <div className="flex items-center justify-between gap-4">
              <h3 className="font-mono text-xs tracking-widest text-fg-subtle uppercase">Bio</h3>
              <PlaceholderTag label="draft — review" />
            </div>
            <div className="mt-5 space-y-4 text-[1.05rem] leading-relaxed text-fg-muted">
              <p>
                I&apos;m <span className="text-fg">Morm Puthtik</span>, a full-stack developer and a
                student at the{" "}
                <span className="text-fg">Korea Software HRD Center (KSHRD)</span>. I like working
                across the whole product — the interface people use, the services behind it and the
                data underneath.
              </p>
              <p>
                On the backend I specialise in{" "}
                <span className="text-fg">Spring Boot microservices</span>; my work also spans
                modern web frontends, Python services, and identity, messaging and AI tooling. I care about software that is reliable, readable and
                genuinely useful to the people who depend on it.
              </p>
              <p>
                I&apos;m a fresh graduate with a{" "}
                <span className="text-fg">Bachelor of Computer Science</span> from the Royal
                University of Phnom Penh, looking for a challenging opportunity where I can apply and
                grow my technical skills, collaborate with a professional team and help solve complex
                problems. I&apos;m committed to continuous learning and to making a positive impact in
                the technology field.
              </p>
            </div>

            <h3 className="mt-8 font-mono text-xs tracking-widest text-fg-subtle uppercase">
              Personal info
            </h3>
            <dl className="mt-4 grid gap-3 sm:grid-cols-2">
              {personalInfo.map(({ icon: Icon, label, value }) => (
                <div
                  key={label}
                  className="flex items-start gap-3 rounded-xl border border-border bg-bg/50 p-3.5"
                >
                  <span className="grid size-8 shrink-0 place-items-center rounded-lg border border-accent/20 bg-accent/10 text-accent-soft">
                    <Icon aria-hidden className="size-4" />
                  </span>
                  <div className="min-w-0">
                    <dt className="text-xs text-fg-subtle">{label}</dt>
                    <dd
                      className={`mt-0.5 text-sm ${value.startsWith("[") ? "text-fg-subtle" : "text-fg"}`}
                    >
                      {value}
                    </dd>
                  </div>
                </div>
              ))}
            </dl>
          </SpotlightCard>
        </Reveal>

        {/* Approach — told through a terminal */}
        <Reveal delay={0.1} className="lg:col-span-2">
          <h3 className="sr-only">How I solve problems</h3>
          <Terminal
            className="h-full"
            username="morm@portfolio"
            commands={["whoami", "cat approach.txt", "ls ./interests"]}
            outputs={{
              0: [
                "Morm Puthtik — Full-Stack Developer",
                "Focus: Spring Boot microservices",
                "Student @ KSHRD",
              ],
              1: approach.flatMap((a) => [`[${a.step}] ${a.title}`, `  ${a.text}`]),
              2: ["web-apps/  microservices/  applied-ai/"],
            }}
          />
        </Reveal>
      </div>

      {/* Interests */}
      <Stagger className="mt-5 grid gap-5 md:grid-cols-3">
        {interests.map(({ icon: Icon, title, text }) => (
          <StaggerItem key={title}>
            <SpotlightCard className="h-full p-6">
              <span className="grid size-10 place-items-center rounded-xl border border-accent/20 bg-accent/10 text-accent-soft transition-transform duration-300 group-hover/spot:scale-110 group-hover/spot:-rotate-6">
                <Icon className="size-5" />
              </span>
              <p className="mt-5 font-medium">{title}</p>
              <p className="mt-1.5 text-sm leading-relaxed text-fg-muted">{text}</p>
            </SpotlightCard>
          </StaggerItem>
        ))}
      </Stagger>

      {/* Highlights */}
      <Stagger className="mt-5 grid grid-cols-2 divide-border overflow-hidden rounded-2xl border border-border bg-card/40 lg:grid-cols-4 lg:divide-x">
        {highlights.map(({ icon: Icon, label, value }, idx) => (
          <StaggerItem
            key={label}
            className={`p-6 ${idx % 2 === 0 ? "border-r border-border lg:border-r-0" : ""} ${idx < 2 ? "border-b border-border lg:border-b-0" : ""}`}
          >
            <Icon className="size-4 text-accent-soft" />
            <p className="mt-4 text-lg font-semibold tracking-tight sm:text-xl">{value}</p>
            <p className="mt-1 text-xs text-fg-muted sm:text-sm">{label}</p>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}
