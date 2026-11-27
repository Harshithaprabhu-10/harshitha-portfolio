import { Github, Linkedin } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { LeetCodeIcon } from './Icons';
import Reveal from './Reveal';

const profiles = [
  { name: 'GitHub', text: 'Browse my repositories and source code.', href: siteConfig.github, icon: Github, tone: 'bg-lavender' },
  { name: 'LinkedIn', text: 'Connect with me professionally.', href: siteConfig.linkedin, icon: Linkedin, tone: 'bg-sky' },
  { name: 'LeetCode', text: 'See my problem-solving profile.', href: siteConfig.leetcode, icon: LeetCodeIcon, tone: 'bg-blush' },
];

export default function CodingProfiles() {
  return (
    <section id="profiles" aria-labelledby="profiles-title" className="section-pad">
      <div className="container-x">
        <Reveal>
          <h2 id="profiles-title" className="heading">My Coding Profiles</h2>
        </Reveal>
        <Reveal delay={0.08}>
          <ul className="mt-12 grid gap-5 md:grid-cols-3">
            {profiles.map(({ name, text, href, icon: Icon, tone }) => (
              <li key={name}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group flex h-full flex-col rounded-[1.75rem] p-7 transition duration-300 hover:-translate-y-1.5 hover:shadow-lift ${tone}`}
                >
                  <span className="grid h-14 w-14 place-items-center rounded-full bg-surface/70 transition group-hover:bg-ink group-hover:text-onink">
                    <Icon size={24} className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <span className="mt-6 font-display text-2xl font-semibold">{name}</span>
                  <span className="mt-1 text-ink/75">{text}</span>
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
