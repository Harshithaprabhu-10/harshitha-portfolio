import { GraduationCap, MapPin } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { Sparkle } from './Icons';
import Reveal from './Reveal';

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="section-pad">
      <div className="container-x grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
        <Reveal>
          <h2 id="about-title" className="heading">Get to Know Me</h2>
          <div className="mt-8 max-w-[38rem] space-y-5 text-base leading-[1.75] text-muted sm:text-lg">
            <p>
              I&rsquo;m Harshitha, a Computer Science Engineering student graduating in 2027 with a strong interest in Full Stack
              Development and Artificial Intelligence &amp; Machine Learning.
            </p>
            <p>
              I enjoy turning ideas into practical applications, developing interactive user experiences, designing backend
              systems, and working with databases and APIs.
            </p>
            <p>
              Through my projects, I&rsquo;ve explored mobile application development, full-stack engineering, computer vision,
              machine learning, and database-driven web applications.
            </p>
            <p>
              I&rsquo;m continuously learning, experimenting with new technologies, and looking for opportunities to contribute
              to impactful software and AI-driven projects.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="relative mx-auto w-full max-w-md">
          <div aria-hidden="true" className="absolute -left-3 -top-8 h-40 w-40 sm:-left-6 rounded-full bg-lavender" />
          <div aria-hidden="true" className="absolute -bottom-8 -right-3 h-44 w-44 sm:-right-6 rounded-[999px] border border-ink/60" />
          <Sparkle className="absolute -right-3 -top-10 h-14 w-14 text-ink" />
          <div className="glass relative rounded-[2rem] p-7 shadow-soft sm:p-9">
            <span className="grid h-12 w-12 place-items-center rounded-full bg-mint">
              <GraduationCap size={22} className="text-ink" aria-hidden="true" />
            </span>
            <h3 className="mt-5 font-display text-2xl font-semibold leading-snug">{siteConfig.degree}</h3>
            <p className="mt-2 text-muted">{siteConfig.college}</p>
            <p className="mt-1 flex items-center gap-1.5 text-sm text-muted">
              <MapPin size={14} aria-hidden="true" /> Mangaluru, Karnataka, India
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              <span className="chip">Graduating {siteConfig.graduation}</span>
              <span className="chip">Full Stack Development</span>
              <span className="chip">AI / ML</span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
