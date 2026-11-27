import { Download, Eye } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { timeline, timelineLabels } from '../data/timeline';
import Reveal from './Reveal';

export default function Education() {
  // Only groups that actually have entries are shown, so there are never empty or placeholder cards.
  const groups = Object.keys(timelineLabels).filter((k) => timeline[k]?.length);

  return (
    <section id="education" aria-labelledby="edu-title" className="section-pad">
      <div className="container-x grid gap-14 lg:grid-cols-[1.2fr_0.8fr] lg:gap-20">
        <Reveal>
          <h2 id="edu-title" className="heading">Education &amp; Experience</h2>
          <div className="mt-10 space-y-10">
            {groups.map((key) => (
              <div key={key}>
                <h3 className="text-sm font-semibold text-muted">{timelineLabels[key]}</h3>
                <ol className="relative mt-4 space-y-6 border-l border-ink/25 pl-8">
                  {timeline[key].map((e) => (
                    <li key={e.title + e.org} className="relative">
                      <span aria-hidden="true" className="absolute -left-[2.45rem] top-2 h-3.5 w-3.5 rounded-full border-2 border-ink bg-lavender" />
                      <div className="glass rounded-3xl p-6 shadow-soft">
                        <p className="text-sm text-muted">{e.period}</p>
                        <h4 className="mt-1 font-display text-xl font-semibold leading-snug">{e.title}</h4>
                        <p className="mt-1 text-ink/80">{e.org}</p>
                        {e.description && <p className="mt-3 leading-relaxed text-ink/80">{e.description}</p>}
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.1} className="self-start">
          <div className="rounded-[2rem] bg-lavender/80 p-8">
            <h3 className="font-display text-2xl font-semibold">My resume</h3>
            <p className="mt-2 leading-relaxed text-ink/80">Always the latest version, opened straight from Google Drive.</p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row lg:flex-col">
              <a href={siteConfig.resumeViewUrl} target="_blank" rel="noopener noreferrer" className="btn btn-dark">
                <Eye size={16} aria-hidden="true" /> View Resume
              </a>
              <a href={siteConfig.resumeDownloadUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
                <Download size={16} aria-hidden="true" /> Download Resume
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
