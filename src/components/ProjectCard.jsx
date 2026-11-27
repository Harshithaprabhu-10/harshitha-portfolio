import { BrainCircuit, Box, Github, Layers } from 'lucide-react';

const tones = { fullstack: 'from-lavender', aiml: 'from-blush', visualization: 'from-mint' };
const icons = { fullstack: Layers, aiml: BrainCircuit, visualization: Box };

/** Stand-in artwork shown until a real screenshot is added for a project. */
export function ProjectArt({ project, className = '', note = false }) {
  const Icon = icons[project.group] ?? Layers;
  return (
    <div
      role="img"
      aria-label={`${project.title} preview placeholder`}
      className={`relative grid place-items-center overflow-hidden bg-gradient-to-br ${tones[project.group]} via-surface/60 to-sky ${className}`}
    >
      <Icon size={72} strokeWidth={1} className="absolute -bottom-3 -right-3 text-ink/10" aria-hidden="true" />
      <div className="px-4 text-center">
        <p className="font-display text-3xl font-semibold text-ink sm:text-4xl">{project.title}</p>
        {note && <p className="mt-2 text-sm text-muted">Screenshots coming soon</p>}
      </div>
    </div>
  );
}

export default function ProjectCard({ project, onOpen }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[2rem] border border-white/70 bg-surface/60 shadow-soft backdrop-blur-sm transition duration-300 hover:-translate-y-1.5 hover:shadow-lift dark:border-white/10">
      <div className="relative">
        {project.thumbnail ? (
          <img
            src={project.thumbnail}
            alt={`${project.title} screenshot`}
            loading="lazy"
            decoding="async"
            width="1400"
            height="860"
            className="aspect-[16/10] w-full object-cover object-top"
          />
        ) : (
          <ProjectArt project={project} className="aspect-[16/10] w-full" />
        )}
        <span className="chip absolute left-4 top-4 bg-surface/90 backdrop-blur">{project.projectType}</span>
      </div>

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <h3 className="font-display text-2xl font-semibold">{project.title}</h3>
        <p className="mt-1 text-sm text-muted">{project.category}</p>
        <p className="mt-4 line-clamp-2 text-[0.95rem] leading-relaxed text-ink/85">{project.cardDescription}</p>

        <ul className="mt-5 flex flex-wrap gap-2" aria-label={`${project.title} technologies`}>
          {project.cardTech.map((t) => (
            <li key={t} className="chip">{t}</li>
          ))}
        </ul>

        <div className="mt-auto flex items-center justify-between gap-3 pt-7">
          <button type="button" onClick={(e) => onOpen(project, e.currentTarget)} className="btn btn-dark">
            View Project Details
          </button>
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${project.title} on GitHub`}
            className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-ink/20 transition hover:bg-ink hover:text-onink"
          >
            <Github size={18} aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  );
}
