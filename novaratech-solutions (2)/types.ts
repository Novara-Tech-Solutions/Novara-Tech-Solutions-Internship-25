import { ReactNode } from 'react';

export enum Page {
  HOME = 'HOME',
  SERVICES = 'SERVICES',
  SAAS_PROJECTS = 'SAAS_PROJECTS',
  AUTOMATION_PROJECTS = 'AUTOMATION_PROJECTS',
  BLOG = 'BLOG',
  BLOG_POST = 'BLOG_POST',
  ABOUT = 'ABOUT',
  BOOK_CALL = 'BOOK_CALL',
  CONTACT = 'CONTACT'
}

export interface NavItem {
  label: string;
  page: Page;
  primary?: boolean;
}

export interface Feature {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface Metric {
  value: string;
  label: string;
  suffix?: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
}

export interface Project {
  id: string;
  title: string;
  category: string; // 'SaaS' | 'Automation' | etc
  stats: string;
  description: string;
  image: string;
  techStack: string[];
  // Specific to Automation
  problem?: string;
  agent?: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string; // HTML/Markdown content
  author: string;
  date: string;
  readTime: string;
  image: string;
  tags: string[];
}