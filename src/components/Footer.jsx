import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { navLinks, siteConfig } from '../config/siteConfig';
import { LeetCodeIcon } from './Icons';

export default function Footer() {
  const links = [
    { label: 'GitHub', href: siteConfig.github, icon: Github },
    { label: 'LinkedIn', href: siteConfig.linkedin, icon: Linkedin },
    { label: 'LeetCode', href: siteConfig.leetcode, icon: LeetCodeIcon },
    { label: 'Email', href: `mailto:${siteConfig.email}`, icon: Mail },
  ];
  return (
    <footer className="border-t border-ink/10">
      <div className="container-x flex flex-col items-center gap-7 py-10 text-center md:flex-row md:justify-between md:text-left">
        <div>
          <p className="font-bold tracking-[0.18em]">{siteConfig.logo}</p>
          <p className="mt-1 text-sm text-muted">{siteConfig.role}</p>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap justify-center gap-x-6 text-sm text-ink/80">
          {navLinks.map((l) => <a key={l.href} href={l.href} className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center hover:text-ink hover:underline">{l.label}</a>)}
        </nav>
        <ul className="flex items-center gap-2">
          {links.map(({ label, href, icon: Icon }) => (
            <li key={label}>
              <a href={href} aria-label={label} {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="grid h-11 w-11 place-items-center rounded-full bg-surface/70 transition hover:bg-ink hover:text-onink">
                <Icon size={18} className="h-[18px] w-[18px]" aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div className="container-x flex items-center justify-between border-t border-ink/10 py-5 text-sm text-muted">
        <p>&copy; {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>
        <a href="#home" className="inline-flex min-h-[44px] items-center gap-1.5 hover:text-ink">
          Back to top <ArrowUp size={14} aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
