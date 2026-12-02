export type NavLink = { label: string; href: `#${string}` };

export type Skill = { name: string; icon?: string };

export type SkillCategory = {
  id: string;
  title: string;
  description: string;
  icon: "frontend" | "backend" | "database" | "tools";
  skills: Skill[];
};

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  /** Longer write-up shown in the details dialog. Placeholder until supplied. */
  details: string[];
  tech: string[];
  /** Tailwind gradient classes used for the generated preview. */
  accent: string;
  preview: "dashboard" | "chat" | "store" | "desktop";
  image?: string;
  repoUrl?: string;
  liveUrl?: string;
  featured?: boolean;
  placeholder?: boolean;
};

export type TimelineItem = {
  id: string;
  kind: "education" | "training" | "project" | "learning";
  title: string;
  org: string;
  period: string;
  description: string;
  tags?: string[];
  placeholder?: boolean;
};
