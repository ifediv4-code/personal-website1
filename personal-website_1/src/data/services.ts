import type { Service } from '@/types';

export const services: Service[] = [
  {
    id: 'landing-pages',
    title: 'Landing Pages',
    description:
      'A focused, high-converting page for a product launch, campaign or waitlist — live in days, not months.',
    icon: 'LayoutTemplate',
    startingPoint: 'Best for a single offer or launch',
  },
  {
    id: 'websites',
    title: 'Websites',
    description:
      'A full multi-page site for your business — home, about, services, contact — built to load fast and rank well.',
    icon: 'Globe',
    startingPoint: 'Best for an established business',
  },
  {
    id: 'ai-automation',
    title: 'AI Automation',
    description:
      'Connecting AI into your everyday workflows: drafting replies, summarizing data, routing tasks — so your team spends less time on busywork.',
    icon: 'Bot',
    startingPoint: 'Best for repetitive manual work',
  },
  {
    id: 'business-ideas',
    title: 'Business Ideas',
    description:
      'A sounding board for turning a rough idea into a validated plan: scope, feasibility, and a realistic first version.',
    icon: 'Lightbulb',
    startingPoint: 'Best for an early-stage concept',
  },
  {
    id: 'ui-design',
    title: 'UI Design',
    description:
      'Interface design that looks considered and feels effortless to use, delivered as ready-to-build screens.',
    icon: 'PenTool',
    startingPoint: 'Best for a product that needs a facelift',
  },
  {
    id: 'web-applications',
    title: 'Web Applications',
    description:
      'Custom tools with real logic behind them — dashboards, internal tools, or products your customers log into.',
    icon: 'AppWindow',
    startingPoint: 'Best for a product with real users',
  },
];
