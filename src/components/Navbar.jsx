import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download } from 'lucide-react';
import { navLinks, siteConfig } from '../config/siteConfig';
import ThemeToggle from './ThemeToggle';

const sectionIds = ['home', 'about', 'skills', 'work', 'education', 'profiles', 'contact'];

function useActiveSection() {
  const [active, setActive] = useState('home');
  useEffect(() => {
    const els = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return active;
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const active = useActiveSection();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-300 ${
        scrolled || open ? 'border-b border-ink/10 bg-base/80 backdrop-blur-md' : 'border-b border-transparent'
      }`}
    >
      <nav aria-label="Primary" className="container-x flex h-[4.5rem] items-center justify-between gap-4">
        <a href="#home" className="inline-flex min-h-[44px] items-center text-lg font-bold tracking-[0.18em] text-ink" aria-label="Harshitha, back to top">
          {siteConfig.logo}
        </a>

        <ul className="hidden items-center gap-9 lg:flex">
          {navLinks.map((l) => {
            const current = active === l.href.slice(1);
            return (
              <li key={l.href}>
                <a
                  href={l.href}
                  aria-current={current ? 'true' : undefined}
                  className={`relative py-1 text-[0.95rem] transition-colors ${current ? 'font-semibold text-ink' : 'text-ink/70 hover:text-ink'}`}
                >
                  {l.label}
                  {current && (
                    <motion.span layoutId="nav-underline" className="absolute inset-x-0 -bottom-0.5 h-px bg-ink" />
                  )}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <a
            href={siteConfig.resumeDownloadUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline hidden md:inline-flex"
          >
            <Download size={16} aria-hidden="true" /> Download Resume
          </a>
          <button
            type="button"
            className="grid h-11 w-11 place-items-center rounded-full border border-ink/20 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((o) => !o)}
          >
            <span className="relative block h-3.5 w-5" aria-hidden="true">
              <motion.span className="absolute left-0 top-0 h-0.5 w-5 rounded bg-ink" animate={open ? { y: 6, rotate: 45 } : { y: 0, rotate: 0 }} />
              <motion.span className="absolute left-0 top-1.5 h-0.5 w-5 rounded bg-ink" animate={{ opacity: open ? 0 : 1 }} />
              <motion.span className="absolute left-0 top-3 h-0.5 w-5 rounded bg-ink" animate={open ? { y: -6, rotate: -45 } : { y: 0, rotate: 0 }} />
            </span>
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22 }}
            className="container-x pb-6 lg:hidden"
          >
            <ul className="flex flex-col">
              {navLinks.map((l, i) => (
                <motion.li
                  key={l.href}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 * i, duration: 0.25 }}
                  className="border-b border-ink/10"
                >
                  <a href={l.href} onClick={() => setOpen(false)} className="block py-3.5 font-display text-2xl text-ink">
                    {l.label}
                  </a>
                </motion.li>
              ))}
            </ul>
            <a href={siteConfig.resumeDownloadUrl} target="_blank" rel="noopener noreferrer" className="btn btn-dark mt-5 w-full">
              <Download size={16} aria-hidden="true" /> Download Resume
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
