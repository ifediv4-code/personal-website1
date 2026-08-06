import { useEffect, useState } from 'react';
import { NavLink } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { cn } from '@/lib/utils';

const navItems = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Projects', to: '/projects' },
  { label: 'Services', to: '/services' },
  { label: 'Blog', to: '/blog' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lock body scroll while the mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  return (
    <header
      className={cn(
        'fixed top-0 inset-x-0 z-50 transition-all duration-500 ease-apple',
        scrolled ? 'py-3' : 'py-5'
      )}
    >
      <div className="container-page">
        <nav
          className={cn(
            'flex items-center justify-between rounded-full px-4 py-2 transition-all duration-500 ease-apple',
            scrolled ? 'glass-strong shadow-card' : 'bg-transparent'
          )}
          aria-label="Primary"
        >
          <NavLink to="/" className="flex items-center gap-2 pl-2 pr-3 py-1.5 font-display font-semibold text-ink">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-pulse-dot rounded-full bg-signal" />
            </span>
            Steeven Xself
          </NavLink>

          {/* Desktop nav */}
          <ul className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    cn(
                      'block rounded-full px-4 py-2 text-sm font-medium transition-colors duration-300',
                      isActive ? 'text-ink bg-black/[0.08]' : 'text-ink-muted hover:text-ink hover:bg-black/[0.05]'
                    )
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="hidden md:block">
            <NavLink to="/contact" className="contents">
              {({ isActive }) => (
                <span
                  className={cn(
                    'inline-flex items-center justify-center rounded-full px-5 py-2.5 text-sm font-medium glass transition-all duration-300 ease-apple hover:bg-black/[0.08] hover:-translate-y-0.5',
                    isActive && 'bg-black/[0.08]'
                  )}
                >
                  Contact
                </span>
              )}
            </NavLink>
          </div>

          {/* Mobile menu toggle */}
          <button
            className="md:hidden flex items-center justify-center h-10 w-10 rounded-full text-ink hover:bg-black/[0.06]"
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </nav>
      </div>

      {/* Mobile menu panel */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden container-page mt-2"
          >
            <div className="glass-strong rounded-3xl p-3 flex flex-col gap-1 shadow-card">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  onClick={() => setMenuOpen(false)}
                  className={({ isActive }) =>
                    cn(
                      'rounded-2xl px-4 py-3 text-base font-medium transition-colors',
                      isActive ? 'text-ink bg-black/[0.08]' : 'text-ink-muted hover:text-ink hover:bg-black/[0.05]'
                    )
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <NavLink
                to="/contact"
                onClick={() => setMenuOpen(false)}
                className="mt-1 rounded-2xl px-4 py-3 text-base font-medium text-center bg-signal-gradient text-ink"
              >
                Contact
              </NavLink>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
