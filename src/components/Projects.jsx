import { useCallback, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { groups, projects } from '../data/projects';
import ProjectCard from './ProjectCard';
import ProjectModal from './ProjectModal';
import Reveal from './Reveal';

const filters = [
  { key: 'all', label: 'All' },
  { key: 'fullstack', label: 'Full Stack' },
  { key: 'aiml', label: 'AI / ML' },
  { key: 'visualization', label: 'Visualization' },
];

export default function Projects() {
  const [filter, setFilter] = useState('all');
  const [showAll, setShowAll] = useState(false);
  const [selected, setSelected] = useState(null);

  const close = useCallback(() => setSelected(null), []);

  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);
  const visible =
    filter === 'all' ? (showAll ? [...featured, ...rest] : featured) : projects.filter((p) => p.group === filter);

  return (
    <section id="work" aria-labelledby="work-title" className="section-pad">
      <div className="container-x">
        <Reveal className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <h2 id="work-title" className="heading">Featured Projects</h2>
            <p className="mt-4 max-w-xl text-lg text-muted">
              Full-stack builds, AI/ML systems and interactive visualizations. Open any project for the full case study.
            </p>
          </div>
          <div role="group" aria-label="Filter projects by category" className="flex flex-wrap gap-2">
            {filters.map((f) => (
              <button
                key={f.key}
                type="button"
                aria-pressed={filter === f.key}
                title={f.key === 'all' ? undefined : groups[f.key]}
                onClick={() => setFilter(f.key)}
                className={`min-h-[44px] rounded-full border px-5 text-sm font-medium transition ${
                  filter === f.key ? 'border-ink bg-ink text-onink' : 'border-ink/25 text-ink hover:border-ink'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </Reveal>

        <motion.ul
          key={`${filter}-${showAll}`}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mt-12 grid gap-7 md:grid-cols-2"
        >
          {visible.map((p) => (
            <li key={p.id}>
              <ProjectCard project={p} onOpen={(proj) => setSelected(proj)} />
            </li>
          ))}
        </motion.ul>

        {filter === 'all' && rest.length > 0 && (
          <div className="mt-12 flex justify-center">
            <button type="button" onClick={() => setShowAll((s) => !s)} aria-expanded={showAll} className="btn btn-outline px-8">
              {showAll ? 'Show Fewer Projects' : 'View All Projects'}
            </button>
          </div>
        )}
      </div>

      <AnimatePresence>{selected && <ProjectModal key={selected.id} project={selected} onClose={close} />}</AnimatePresence>
    </section>
  );
}
