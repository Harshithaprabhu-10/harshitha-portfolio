import { BrainCircuit, Code2, Database, LayoutTemplate, Server, Wrench } from 'lucide-react';
import { skillGroups } from '../data/skills';
import Reveal from './Reveal';

const icons = { Code2, LayoutTemplate, Server, Database, BrainCircuit, Wrench };
const toneClass = { lavender: 'bg-lavender', blush: 'bg-blush', mint: 'bg-mint', sky: 'bg-sky' };

export default function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="section-pad">
      <div className="container-x">
        <Reveal>
          <h2 id="skills-title" className="heading">Technologies I Work With</h2>
          <p className="mt-4 max-w-xl text-lg text-muted">The tools and technologies I have used across my projects.</p>
        </Reveal>

        <Reveal delay={0.08}>
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {skillGroups.map(({ title, icon, tone, items }) => {
              const Icon = icons[icon] ?? Code2;
              return (
                <li
                  key={title}
                  className={`group rounded-[1.75rem] p-6 transition duration-300 hover:-translate-y-1.5 hover:shadow-lift ${toneClass[tone]}`}
                >
                  <div className="flex items-center gap-3">
                    <span className="grid h-11 w-11 place-items-center rounded-full bg-surface/70">
                      <Icon size={20} className="text-ink" aria-hidden="true" />
                    </span>
                    <h3 className="font-display text-xl font-semibold">{title}</h3>
                  </div>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {items.map((s) => (
                      <li key={s} className="chip transition group-hover:bg-surface">{s}</li>
                    ))}
                  </ul>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
