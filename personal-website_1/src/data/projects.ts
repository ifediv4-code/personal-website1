import type { Project } from '@/types';

// ---------------------------------------------------------------------------
// Replace these with your own projects. Each entry only needs the fields
// below — leave liveUrl or githubUrl out entirely if one doesn't apply yet.
// ---------------------------------------------------------------------------
export const projects: Project[] = [
  {
    id: 'orbit-crm',
    title: 'Orbit — Lightweight CRM for solo founders',
    description:
      'A minimal customer-relationship tool that automates follow-ups using AI-drafted email suggestions, built for founders who don\u2019t have time to babysit a pipeline.',
    technologies: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'OpenAI API'],
    status: 'In Progress',
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com/example/orbit',
    accent: 'blue',
    featured: true,
  },
  {
    id: 'flowdesk',
    title: 'FlowDesk — Team task automation',
    description:
      'A Kanban-style workspace with rule-based automations: move a card, and FlowDesk handles the Slack message, the due date, and the handoff.',
    technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Supabase'],
    status: 'Completed',
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com/example/flowdesk',
    accent: 'violet',
    featured: true,
  },
  {
    id: 'signal-notes',
    title: 'Signal — AI meeting notes',
    description:
      'Converts raw meeting transcripts into structured summaries, decisions and action items in seconds, using a lightweight local-first architecture.',
    technologies: ['React', 'Python', 'FastAPI', 'Whisper', 'OpenAI API'],
    status: 'Completed',
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com/example/signal-notes',
    accent: 'teal',
    featured: true,
  },
  {
    id: 'pixel-portfolio',
    title: 'Pixel — Portfolio builder for designers',
    description:
      'A drag-and-drop site builder aimed at designers who want a portfolio that looks hand-coded without touching a line of CSS.',
    technologies: ['Vue', 'TypeScript', 'Tailwind CSS'],
    status: 'In Progress',
    githubUrl: 'https://github.com/example/pixel',
    accent: 'rose',
  },
  {
    id: 'ledgerly',
    title: 'Ledgerly — Freelancer invoicing',
    description:
      'Simple invoicing and expense tracking for freelancers, with automatic currency conversion and one-click PDF exports.',
    technologies: ['React', 'TypeScript', 'Stripe API', 'Node.js'],
    status: 'Completed',
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com/example/ledgerly',
    accent: 'amber',
  },
  {
    id: 'nova-chatbot',
    title: 'Nova — Customer support agent',
    description:
      'A retrieval-augmented chatbot that answers support questions from a company\u2019s own documentation, with graceful handoff to a human.',
    technologies: ['TypeScript', 'LangChain', 'Pinecone', 'OpenAI API'],
    status: 'In Progress',
    githubUrl: 'https://github.com/example/nova',
    accent: 'blue',
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
