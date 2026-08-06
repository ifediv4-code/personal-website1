import { Link } from 'react-router-dom';
import { Github, Linkedin, Mail, Twitter } from 'lucide-react';

const columns = [
  {
    heading: 'Site',
    links: [
      { label: 'Home', to: '/' },
      { label: 'About', to: '/about' },
      { label: 'Projects', to: '/projects' },
      { label: 'Services', to: '/services' },
    ],
  },
  {
    heading: 'More',
    links: [
      { label: 'Blog', to: '/blog' },
      { label: 'Contact', to: '/contact' },
    ],
  },
];

const socials = [
  { label: 'GitHub', href: 'https://github.com/', icon: Github },
  { label: 'LinkedIn', href: 'https://linkedin.com/', icon: Linkedin },
  { label: 'X (Twitter)', href: 'https://x.com/', icon: Twitter },
  { label: 'Email', href: 'mailto:hello@steevenxself.dev', icon: Mail },
];

export function Footer() {
  return (
    <footer className="relative border-t border-black/[0.08] mt-32">
      <div className="container-page py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
          <div className="col-span-2">
            <Link to="/" className="font-display font-semibold text-lg text-ink">
              Steeven Xself
            </Link>
            <p className="mt-3 text-sm text-ink-muted max-w-xs leading-relaxed">
              Building useful digital products — websites, automation, and web applications for people who want to
              ship, not just plan.
            </p>
            <div className="mt-6 flex items-center gap-3">
              {socials.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full glass text-ink-muted hover:text-signal hover:border-signal/30 transition-colors duration-300"
                >
                  <Icon size={18} strokeWidth={1.75} />
                </a>
              ))}
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.heading}>
              <h3 className="eyebrow">{col.heading}</h3>
              <ul className="mt-4 space-y-3">
                {col.links.map((link) => (
                  <li key={link.to}>
                    <Link to={link.to} className="text-sm text-ink-muted hover:text-ink transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 pt-8 border-t border-black/[0.06] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-ink-faint font-mono">© {new Date().getFullYear()} Steeven Xself. All rights reserved.</p>
          <p className="text-xs text-ink-faint font-mono">Built with React, TypeScript &amp; Tailwind CSS</p>
        </div>
      </div>
    </footer>
  );
}
