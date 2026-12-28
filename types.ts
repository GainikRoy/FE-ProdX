export interface NavItem {
  label: string;
  href: string;
}

export interface WorkProject {
  name: string;
  sector: string;
  /** Short framing line — the story, not the feature list. */
  headline: string;
  /** How the engagement started. */
  origin: string;
  /** What we actually did. */
  contribution: string[];
  status: string;
  url?: string;
  links?: { label: string; url: string }[];
}

export interface MarketBrand {
  name: string;
  sector: string;
  url?: string;
  logo: string;
  mark: string;
}

export interface DetailedServiceContent {
  id: string;
  title: string;
  heroTitle: string;
  heroSubtitle: string;
  intro: string;
  offerings: {
    title: string;
    description: string;
  }[];
  deliverables: string[];
  cta: string;
}

interface TitledText {
  title: string;
  text: string;
}

/** Long-form sections for a service page, rendered below the core offer. */
export interface ServiceDepth {
  offeringsTitle: string;
  fit: { title: string; items: TitledText[] };
  guide: { title: string; intro: string; items: TitledText[] };
  process: { title: string; steps: TitledText[] };
  proof?: { title: string; text: string; url?: string; urlLabel?: string };
  faqs: { question: string; answer: string }[];
  related: { label: string; href: string }[];
}
