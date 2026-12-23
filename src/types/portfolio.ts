export type ProjectCategory = 'fullstack' | 'mobile' | 'backend';

export interface ProjectScreenshot {
  readonly src: string;
  readonly caption: string;
}

export interface ProjectItem {
  id: string;
  name: string;
  type: string;
  category: ProjectCategory;
  year: string;
  featured?: boolean;
  flagship?: boolean;
  description: string;
  story?: string;
  role: string;
  metrics?: readonly { value: string; label: string }[];
  tech: readonly string[];
  features: readonly string[];
  accentColor: string;
  iconBg: string;
  iconText: string;
  github?: string;
  playStore?: string;
  appStore?: string;
  liveUrl?: string;
  apiDocsUrl?: string;
  image?: string;
  banner?: string;
  bannerStyle?: 'portrait' | 'landscape';
  screenshots?: readonly ProjectScreenshot[];
}

export interface ExperienceItem {
  title: string;
  company: string;
  dates: string;
  location: string;
  description: string;
  highlights: readonly string[];
}

export interface SkillGroupItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  items: readonly string[];
}

export interface ProcessItem {
  index: string;
  title: string;
  text: string;
}

export interface NavLinkItem {
  label: string;
  href: string;
}

export type ResumeTrackId = 'flutter' | 'backend';

export interface ResumeItem {
  readonly id: ResumeTrackId;
  readonly badge: string;
  readonly title: string;
  readonly shortTitle: string;
  readonly subtitle: string;
  readonly summary: string;
  readonly highlights: readonly string[];
  readonly pagesLabel: string;
  readonly fileUrl: string;
  readonly downloadName: string;
  readonly accent: 'copper' | 'emerald';
}
