import { motion } from 'framer-motion';
import { BrainCircuit, Code2, Download, Github, Linkedin, Mail, Puzzle } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { Burst, Sparkle } from './Icons';

const cards = [
  { icon: Code2, tone: 'bg-lavender', title: 'Full Stack Development', text: 'Building interactive and functional web applications.' },
  { icon: BrainCircuit, tone: 'bg-blush', title: 'AI & Machine Learning', text: 'Exploring intelligent systems and computer vision.' },
  { icon: Puzzle, tone: 'bg-sky', title: 'Problem Solving', text: 'Turning ideas into practical solutions.' },
];

const socials = [
  { label: 'GitHub', href: siteConfig.github, icon: Github },
  { label: 'LinkedIn', href: siteConfig.linkedin, icon: Linkedin },
  { label: 'Email', href: `mailto:${siteConfig.email}`, icon: Mail },
];

const ease = [0.22, 1, 0.36, 1];
const item = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease } } };

export default function Hero() {
  return (
    <section id="home" aria-label="Introduction" className="pb-16 pt-6 sm:pt-10 lg:pb-24 lg:pt-14">
      <div className="container-x grid gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-x-10 lg:gap-y-12">
        <motion.div initial="hidden" animate="show" transition={{ staggerChildren: 0.11 }} className="lg:col-start-1 lg:row-start-1">
          <motion.p variants={item} className="text-[0.8rem] font-medium tracking-[0.12em] text-ink sm:text-sm">
            HELLO THERE, NICE TO MEET YOU!
          </motion.p>
          <motion.h1
            variants={item}
            className="mt-5 font-display text-[clamp(4.1rem,13vw,8.75rem)] font-bold leading-[0.95] tracking-tight text-ink"
          >
            Harshitha
          </motion.h1>
          <motion.p variants={item} className="mt-5 font-display text-xl text-ink sm:text-2xl">
            Full Stack Developer &amp; AI/ML Enthusiast
          </motion.p>
          <motion.p variants={item} className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            I&rsquo;m a Computer Science Engineering student passionate about building impactful web applications and
            exploring intelligent solutions through Artificial Intelligence and Machine Learning.
          </motion.p>

          <motion.div variants={item} className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#work" className="btn btn-dark px-7">View My Projects</a>
            <a href={siteConfig.resumeDownloadUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
              <Download size={16} aria-hidden="true" /> Download Resume
            </a>
            <ul className="flex items-center gap-2 sm:ml-1">
              {socials.map(({ label, href, icon: Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    aria-label={label}
                    {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    className="grid h-11 w-11 place-items-center rounded-full bg-surface/70 text-ink shadow-soft transition hover:-translate-y-0.5 hover:bg-ink hover:text-onink"
                  >
                    <Icon size={18} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

        </motion.div>

        {/* Portrait in an organic oval frame */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease, delay: 0.2 }}
          className="relative mx-auto w-[min(72vw,320px)] lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:w-[min(100%,390px)] lg:self-center"
        >
          <div className="relative aspect-[0.68]">
            <motion.div
              aria-hidden="true"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -left-10 top-1/3 h-24 w-24 rounded-full bg-blush"
            />
            <motion.div
              aria-hidden="true"
              animate={{ y: [0, 9, 0] }}
              transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -right-8 bottom-24 h-16 w-16 rounded-full bg-mint"
            />
            <div aria-hidden="true" className="absolute -inset-4 rounded-[999px] border border-ink/80 sm:-inset-5" />
            <div className="absolute inset-0 overflow-hidden rounded-[999px] bg-lavender shadow-lift">
              <img
                src={siteConfig.photo}
                alt="Portrait of Harshitha"
                width="760"
                height="1095"
                fetchpriority="high"
                className="h-full w-full object-cover object-[50%_18%]"
              />
            </div>
            <motion.div aria-hidden="true" animate={{ rotate: [0, 8, 0] }} transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -left-12 -top-2 h-16 w-16 text-ink sm:-left-14 sm:h-20 sm:w-20">
              <Burst className="h-full w-full" />
            </motion.div>
            <motion.div aria-hidden="true" animate={{ y: [0, -8, 0], scale: [1, 1.06, 1] }} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -bottom-8 -right-9 h-20 w-20 text-ink sm:-right-12 sm:h-24 sm:w-24">
              <Sparkle className="h-full w-full" />
            </motion.div>
            <div aria-hidden="true" className="absolute -right-3 top-6 h-5 w-5 rounded-full border border-ink/70" />
          </div>
        </motion.div>
        <motion.ul
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease, delay: 0.55 }}
          className="grid gap-3 sm:grid-cols-3 lg:col-start-1 lg:row-start-2 lg:max-w-[40rem]"
        >
          {cards.map(({ icon: Icon, tone, title, text }) => (
              <li key={title} className="glass rounded-3xl p-4 transition duration-300 hover:-translate-y-1 hover:shadow-soft">
                <span className={`grid h-10 w-10 place-items-center rounded-full ${tone}`}>
                  <Icon size={18} className="text-ink" aria-hidden="true" />
                </span>
                <h2 className="mt-3 text-sm font-semibold text-ink">{title}</h2>
                <p className="mt-1 text-[0.8rem] leading-snug text-muted">{text}</p>
              </li>
            ))}
        </motion.ul>
      </div>
    </section>
  );
}
