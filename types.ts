import React from 'react';

export interface NavItem {
  label: string;
  href: string;
  isExternal?: boolean; // For hash links on home page
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface Feature {
  title: string;
  description: string;
  icon?: React.ReactNode;
}

export interface ServiceColumn {
  id: string; // Added for routing
  title: string;
  description: string;
  details: string[];
}

export interface EngagementOption {
  title: string;
  subtitle: string;
  features: string[];
}

export interface Symptom {
  /** What the founder actually feels — experiential, second person. */
  complaint: string;
  /** The mechanism underneath it. */
  cause: string;
}

export interface Contraindication {
  condition: string;
  advice: string;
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
