import type { TimelineEntry, SkillItem } from '@/types';

export const timeline: TimelineEntry[] = [
  {
    year: '2022',
    title: 'Wrote the first line of code',
    description:
      'Started with small scripts to automate repetitive tasks at a previous job — the first time code felt genuinely useful rather than academic.',
  },
  {
    year: '2023',
    title: 'Shipped the first real project',
    description:
      'Built and launched a small tool for a local business. It wasn\u2019t polished, but people used it, and that changed everything.',
  },
  {
    year: '2024',
    title: 'Went deep on modern web development',
    description:
      'Focused on React, TypeScript and design systems — moving from "it works" to "it works and feels considered."',
  },
  {
    year: '2025',
    title: 'Started building with AI seriously',
    description:
      'Began integrating language models into real products instead of treating them as a novelty — automation, retrieval, and agentic workflows.',
  },
  {
    year: '2026',
    title: 'Opened up to client work',
    description:
      'Started taking on projects for other people and businesses, turning a personal habit of building into something that helps others too.',
  },
];

export const skills: SkillItem[] = [
  { name: 'TypeScript', category: 'Languages' },
  { name: 'Python', category: 'Languages' },
  { name: 'React & Next.js', category: 'Frameworks' },
  { name: 'Tailwind CSS', category: 'Frameworks' },
  { name: 'LLM App Development', category: 'AI & Automation' },
  { name: 'Prompt & Agent Design', category: 'AI & Automation' },
  { name: 'Workflow Automation', category: 'AI & Automation' },
  { name: 'PostgreSQL', category: 'Tools' },
  { name: 'Git & CI/CD', category: 'Tools' },
  { name: 'Figma', category: 'Tools' },
];
