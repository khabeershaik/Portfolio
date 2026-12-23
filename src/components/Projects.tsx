import { ExternalLink, Github, Sparkles } from 'lucide-react';
import { useReveal } from '@/hooks/useReveal';
import { projects } from '@/data/portfolio';

export default function Projects() {
  const ref = useReveal<HTMLElement>();

  return (
    <section id="projects" ref={ref} className="relative py-24 sm:py-28">
      <div
        className="absolute right-[-10%] top-1/4 h-[320px] w-[380px] rounded-full bg-electric-500/[0.08] blur-[130px]"
        aria-hidden="true"
      />
      <div className="container-section relative">
        <div className="reveal mb-12 text-center">
          <p className="mb-2 font-mono text-sm text-electric-400">03. Projects</p>
          <h2 className="section-title">Featured Projects</h2>
          <p className="mt-3 text-slate-400">Things I've designed and built.</p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {projects.map((project, i) => (
            <article
              key={project.title}
              className={`reveal glass-card glass-card-hover group relative flex flex-col p-7 ${
                project.featured ? 'lg:col-span-3 lg:flex-row lg:items-stretch lg:gap-10' : ''
              }`}
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              {project.featured && (
                <div
                  className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br from-accent-500/[0.08] via-transparent to-electric-500/[0.08]"
                  aria-hidden="true"
                />
              )}

              <div className="relative flex flex-1 flex-col">
                {project.featured && (
                  <span className="mb-4 inline-flex w-fit items-center gap-1.5 rounded-full border border-electric-400/30 bg-electric-500/10 px-3 py-1 text-xs font-semibold text-electric-300">
                    <Sparkles size={12} /> Flagship Project
                  </span>
                )}
                <h3 className="font-display text-xl font-semibold text-white transition-colors group-hover:text-accent-300">
                  {project.title}
                </h3>
                <p className="mt-1 font-mono text-xs text-electric-400">{project.tagline}</p>
                <p className="mt-4 flex-1 leading-relaxed text-slate-400">{project.description}</p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span key={t} className="tech-badge">{t}</span>
                  ))}
                </div>

                <div className="mt-6 flex items-center gap-4">
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-electric-300 transition-colors hover:text-electric-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-electric-400"
                    >
                      <ExternalLink size={15} /> Live Demo
                    </a>
                  )}
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-400 transition-colors hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-400"
                  >
                    <Github size={15} /> Source Code
                  </a>
                </div>
              </div>

              {project.featured && (
                <div className="relative mt-8 hidden w-64 shrink-0 flex-col justify-center rounded-xl border border-white/10 bg-night-900/70 p-6 lg:mt-0 lg:flex">
                  <p className="font-mono text-xs uppercase tracking-widest text-slate-500">At a glance</p>
                  <ul className="mt-4 space-y-3 text-sm text-slate-300">
                    {['Resume PDF extraction', 'JD matching & ATS scoring', 'Matched & missing skills', 'AI improvement suggestions'].map((f) => (
                      <li key={f} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-accent-400 to-electric-400" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
