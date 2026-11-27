import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github, X } from 'lucide-react';
import { ProjectArt } from './ProjectCard';

const FOCUSABLE = 'a[href],button:not([disabled]),[tabindex]:not([tabindex="-1"])';

function Block({ title, children }) {
  return (
    <section className="mt-9 first:mt-0">
      <h3 className="font-display text-2xl font-semibold">{title}</h3>
      <div className="mt-3">{children}</div>
    </section>
  );
}

function List({ items }) {
  return (
    <ul className="space-y-2.5 leading-relaxed text-ink/85">
      {items.map((t) => (
        <li key={t} className="flex gap-3">
          <span aria-hidden="true" className="mt-[0.7rem] h-1.5 w-1.5 shrink-0 rounded-full bg-ink/50" />
          <span>{t}</span>
        </li>
      ))}
    </ul>
  );
}

export default function ProjectModal({ project, onClose }) {
  const panelRef = useRef(null);
  const closeRef = useRef(null);
  const [active, setActive] = useState(0);
  const images = project.images ?? [];

  useEffect(() => {
    const previouslyFocused = document.activeElement;
    const body = document.body;
    const prev = { overflow: body.style.overflow, paddingRight: body.style.paddingRight };
    const scrollbar = window.innerWidth - document.documentElement.clientWidth;
    body.style.overflow = 'hidden';
    if (scrollbar > 0) body.style.paddingRight = `${scrollbar}px`;
    closeRef.current?.focus();

    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
      } else if (e.key === 'Tab' && panelRef.current) {
        const nodes = panelRef.current.querySelectorAll(FOCUSABLE);
        if (!nodes.length) return;
        const first = nodes[0];
        const last = nodes[nodes.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      body.style.overflow = prev.overflow;
      body.style.paddingRight = prev.paddingRight;
      previouslyFocused?.focus?.();
    };
  }, [onClose]);

  return (
    <motion.div
      className="fixed inset-0 z-50 flex justify-center sm:items-center sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
    >
      <div className="absolute inset-0 bg-ink/45 backdrop-blur-sm" onClick={onClose} aria-hidden="true" />

      <motion.div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        initial={{ opacity: 0, y: 28, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20, scale: 0.98 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="relative flex h-full w-full flex-col overflow-hidden bg-base shadow-lift sm:h-auto sm:max-h-[92vh] sm:max-w-5xl sm:rounded-[2rem]"
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="absolute right-4 top-4 z-20 grid h-11 w-11 place-items-center rounded-full bg-ink text-onink shadow-soft transition hover:scale-105"
        >
          <X size={20} aria-hidden="true" />
        </button>

        <div className="overflow-y-auto overscroll-contain">
          {/* Header */}
          <header className="bg-gradient-to-br from-lavender via-surface/40 to-blush px-6 pb-8 pt-16 sm:px-10 sm:pt-12">
            <div className="flex flex-wrap items-center gap-2">
              <span className="chip">{project.projectType}</span>
              <span className="text-sm text-muted">{project.category}</span>
            </div>
            <h2 id="project-modal-title" className="mt-3 max-w-3xl font-display text-3xl font-semibold leading-tight sm:text-4xl">
              {project.fullTitle}
            </h2>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className="btn btn-dark">
                <Github size={17} aria-hidden="true" /> GitHub Repository
              </a>
              {project.liveUrl && (
                <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
                  <ExternalLink size={16} aria-hidden="true" /> Live Demo
                </a>
              )}
            </div>
          </header>

          <div className="px-6 pb-12 pt-8 sm:px-10">
            {/* Gallery */}
            <div>
              {images.length ? (
                <figure>
                  <img
                    key={images[active].src}
                    src={images[active].src}
                    alt={images[active].alt}
                    loading="lazy"
                    decoding="async"
                    className="max-h-[65vh] w-full rounded-2xl border border-ink/10 bg-surface object-contain"
                  />
                  <figcaption className="mt-2 text-sm text-muted">{images[active].caption}</figcaption>
                  {images.length > 1 && (
                    <div className="mt-3 flex gap-3 overflow-x-auto pb-1" role="group" aria-label="Screenshots">
                      {images.map((img, i) => (
                        <button
                          key={img.src}
                          type="button"
                          onClick={() => setActive(i)}
                          aria-label={`Show screenshot ${i + 1}: ${img.caption}`}
                          aria-pressed={i === active}
                          className={`h-16 w-28 shrink-0 overflow-hidden rounded-xl border-2 transition ${i === active ? 'border-ink' : 'border-transparent opacity-70 hover:opacity-100'}`}
                        >
                          <img src={img.src} alt="" loading="lazy" className="h-full w-full object-cover object-top" />
                        </button>
                      ))}
                    </div>
                  )}
                </figure>
              ) : (
                <ProjectArt project={project} note className="aspect-[16/7] w-full rounded-2xl" />
              )}
            </div>

            <div className="mt-10 grid gap-10 lg:grid-cols-[1.7fr_1fr]">
              <div>
                <Block title="About this project"><p className="leading-relaxed text-ink/85">{project.description}</p></Block>
                {project.problem && <Block title="Problem statement"><p className="leading-relaxed text-ink/85">{project.problem}</p></Block>}
                {project.objective && <Block title="Objective"><p className="leading-relaxed text-ink/85">{project.objective}</p></Block>}
                <Block title="Key features"><List items={project.features} /></Block>
                <Block title="Technical implementation"><List items={project.implementation} /></Block>
                <Block title="My contributions">
                  {project.teamNote && <p className="mb-3 rounded-2xl bg-lavender/70 px-4 py-3 text-[0.95rem] leading-relaxed">{project.teamNote}</p>}
                  <List items={project.contributions} />
                </Block>
                {project.challenges?.length > 0 && (
                  <Block title="Challenges and solutions">
                    <ul className="space-y-3">
                      {project.challenges.map((c) => (
                        <li key={c.challenge} className="rounded-2xl border border-ink/10 bg-surface/60 p-4">
                          <p className="font-semibold">{c.challenge}</p>
                          <p className="mt-1 leading-relaxed text-ink/85">{c.solution}</p>
                        </li>
                      ))}
                    </ul>
                  </Block>
                )}
                {project.outcome?.length > 0 && <Block title="Project outcome"><List items={project.outcome} /></Block>}
              </div>

              <aside className="space-y-8 lg:pt-1">
                <div className="rounded-3xl bg-mint/70 p-6">
                  <h3 className="font-display text-xl font-semibold">Technology stack</h3>
                  <dl className="mt-4 space-y-4">
                    {project.techStack.map((g) => (
                      <div key={g.label}>
                        <dt className="text-sm font-semibold">{g.label}</dt>
                        <dd className="mt-1.5 flex flex-wrap gap-1.5">
                          {g.items.map((t) => <span key={t} className="chip">{t}</span>)}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </aside>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
