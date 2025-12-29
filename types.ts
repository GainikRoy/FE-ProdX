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

export interface MarketStat {
  label: string;
  value: string;
  sub?: string;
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