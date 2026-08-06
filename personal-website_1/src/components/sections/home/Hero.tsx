import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Mail } from 'lucide-react';
import { GradientOrb } from '@/components/ui/GradientOrb';
import { useTypewriter } from '@/hooks/useTypewriter';

const rotatingWords = ['AI', 'automation', 'modern web tools', 'real problems'];

export function Hero() {
  const typed = useTypewriter({ words: rotatingWords });

  return (
    <section className="relative overflow-hidden pt-40 pb-28 sm:pt-48 sm:pb-36">
      <GradientOrb className="h-[420px] w-[420px] -top-40 left-1/2 -translate-x-1/2" />
      <GradientOrb className="h-[260px] w-[260px] top-40 right-0 opacity-[0.08]" />

      <div className="container-page relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-signal"
        >
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-pulse-dot rounded-full bg-signal" />
          </span>
          Available for new projects
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="mt-6 max-w-3xl text-5xl sm:text-6xl lg:text-7xl font-semibold leading-[1.05] text-ink"
        >
          Building useful
          <br />
          <span className="text-gradient">digital products.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="mt-6 max-w-xl text-lg text-ink-muted leading-relaxed"
        >
          I'm constantly learning, building projects and solving problems with{' '}
          <span className="text-ink font-medium">
            {typed}
            <span className="inline-block w-[2px] h-[1em] bg-signal ml-0.5 align-middle animate-blink" />
          </span>
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 rounded-full bg-signal-gradient px-7 py-3.5 text-base font-medium text-ink shadow-glow-sm transition-all duration-300 ease-apple hover:shadow-glow hover:-translate-y-0.5"
          >
            View Projects
            <ArrowRight size={18} />
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-full glass px-7 py-3.5 text-base font-medium text-ink transition-all duration-300 ease-apple hover:bg-black/[0.08] hover:-translate-y-0.5"
          >
            <Mail size={18} />
            Contact Me
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
