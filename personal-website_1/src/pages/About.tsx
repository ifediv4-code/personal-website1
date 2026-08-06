import { Target, Sparkles, BookOpen } from 'lucide-react';
import { usePageMeta } from '@/hooks/usePageMeta';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal } from '@/components/ui/Reveal';
import { GradientOrb } from '@/components/ui/GradientOrb';
import { Timeline } from '@/components/sections/about/Timeline';
import { skills } from '@/data/timeline';

const goals = [
  {
    icon: Target,
    title: 'Ship things that get used',
    description: 'A finished, imperfect project beats a perfect idea that never leaves a notebook.',
  },
  {
    icon: Sparkles,
    title: 'Get useful with AI, not just fast',
    description: 'Using AI to genuinely solve problems for people — not to cut corners on quality.',
  },
  {
    icon: BookOpen,
    title: 'Keep a beginner\u2019s pace of learning',
    description: 'Staying comfortable being a student, even while doing paid client work.',
  },
];

const skillCategories = Array.from(new Set(skills.map((s) => s.category)));

export function About() {
  usePageMeta(
    'About',
    'Who I am, what I\u2019m working toward, and how I approach building digital products.'
  );

  return (
    <>
      {/* Who I am */}
      <section className="relative overflow-hidden pt-40 pb-20 sm:pt-48">
        <GradientOrb className="h-[380px] w-[380px] -top-32 right-0 opacity-[0.1]" />
        <div className="container-page relative">
          <Reveal>
            <span className="eyebrow">Who I am</span>
            <h1 className="mt-3 max-w-2xl text-4xl sm:text-5xl font-semibold text-ink leading-tight">
              A builder who'd rather ship the messy version than perfect the plan.
            </h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-2xl text-lg text-ink-muted leading-relaxed">
              I'm an independent developer who spends most free hours building — sometimes for clients, often
              just to see if an idea works. I care more about whether something is genuinely useful than whether it
              looks impressive on a resume. Along the way I've picked up a habit of treating every project, paid
              or not, as a chance to get a little better at the craft.
            </p>
          </Reveal>
        </div>
      </section>

      {/* My goals */}
      <section className="py-20 sm:py-24">
        <div className="container-page">
          <SectionHeading
            eyebrow="Where I'm headed"
            title="My goals"
            description="A few principles that shape which projects I take on and how I approach them."
          />
          <div className="mt-12 grid sm:grid-cols-3 gap-6">
            {goals.map((goal, i) => (
              <Reveal key={goal.title} delay={i * 0.08}>
                <div className="glass rounded-xl2 p-6 h-full">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-signal/10 text-signal">
                    <goal.icon size={20} strokeWidth={1.75} />
                  </div>
                  <h3 className="mt-4 font-semibold text-ink font-display">{goal.title}</h3>
                  <p className="mt-2 text-sm text-ink-muted leading-relaxed">{goal.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Skills I'm currently learning */}
      <section className="py-20 sm:py-24 bg-surface/30 border-y border-black/[0.06]">
        <div className="container-page">
          <SectionHeading
            eyebrow="Currently sharpening"
            title="Skills I'm learning right now"
            description="What's actively on the workbench — not a résumé of everything I've ever touched."
          />
          <div className="mt-12 space-y-8">
            {skillCategories.map((category, i) => (
              <Reveal key={category} delay={i * 0.06}>
                <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                  <span className="font-mono text-xs uppercase tracking-[0.15em] text-ink-faint w-40 shrink-0">
                    {category}
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {skills
                      .filter((s) => s.category === category)
                      .map((s) => (
                        <span
                          key={s.name}
                          className="rounded-full border border-black/[0.1] bg-black/[0.04] px-3.5 py-1.5 text-sm text-ink"
                        >
                          {s.name}
                        </span>
                      ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* My mindset */}
      <section className="py-20 sm:py-24">
        <div className="container-page">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <Reveal>
              <span className="eyebrow">How I think</span>
              <h2 className="mt-3 text-3xl sm:text-4xl font-semibold text-ink">My mindset</h2>
              <p className="mt-5 text-ink-muted leading-relaxed">
                I treat every project like a rough draft that's allowed to be wrong at first. Momentum matters
                more to me than certainty — it's easier to improve something real than to keep refining
                something theoretical. I'd rather be publicly early and a little unpolished than privately
                "someday."
              </p>
              <p className="mt-4 text-ink-muted leading-relaxed">
                That also means staying honest about what I don't know yet, and treating "in progress" as a
                perfectly respectable status — for projects and for myself.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="glass-strong rounded-xl3 p-8 sm:p-10">
                <p className="font-display text-xl sm:text-2xl text-ink leading-snug">
                  "Ship the version that exists, not the version that would be perfect."
                </p>
                <p className="mt-4 text-sm text-ink-faint font-mono">— a note I keep pinned above my desk</p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 sm:py-24 bg-surface/30 border-y border-black/[0.06]">
        <div className="container-page">
          <SectionHeading
            eyebrow="The record"
            title="Timeline of my journey"
            description="A working log of how this started and where it's gone so far."
          />
          <div className="mt-16">
            <Timeline />
          </div>
        </div>
      </section>
    </>
  );
}
