import { Briefcase, Award, CheckCircle2 } from 'lucide-react';
import { useReveal } from '@/hooks/useReveal';
import { certifications, internship } from '@/data/portfolio';

export default function Experience() {
  const ref = useReveal<HTMLElement>();

  return (
    <section id="experience" ref={ref} className="relative py-24 sm:py-28">
      <div
        className="absolute left-[-10%] top-1/3 h-[300px] w-[340px] rounded-full bg-accent-500/[0.07] blur-[120px]"
        aria-hidden="true"
      />
      <div className="container-section relative">
        <div className="reveal mb-12 text-center">
          <p className="mb-2 font-mono text-sm text-electric-400">05. Experience</p>
          <h2 className="section-title">Internships &amp; Certifications</h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <div className="reveal relative pl-8">
            <div className="absolute bottom-2 left-[7px] top-2 w-px bg-gradient-to-b from-accent-400/70 via-electric-400/40 to-transparent" aria-hidden="true" />

            <div className="relative pb-8">
              <span className="absolute -left-8 top-1 flex h-4 w-4 items-center justify-center" aria-hidden="true">
                <span className="absolute h-4 w-4 rounded-full bg-electric-500/25" />
                <span className="relative h-2 w-2 rounded-full bg-gradient-to-r from-accent-400 to-electric-400" />
              </span>
              <div className="glass-card glass-card-hover p-5">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-electric-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-electric-300">
                  <Briefcase size={11} /> Internship
                </span>
                <h3 className="mt-2.5 font-display text-base font-semibold text-white">{internship.title}</h3>
                <p className="mt-1 text-sm text-slate-500">{internship.role} · {internship.period}</p>
                <ul className="mt-4 space-y-2.5">
                  {internship.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2 text-sm leading-relaxed text-slate-400">
                      <CheckCircle2 size={14} className="mt-0.5 shrink-0 text-electric-400" />
                      {bullet}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {certifications.map((item) => (
              <div key={item.title} className="relative pb-8 last:pb-0">
                <span className="absolute -left-8 top-1 flex h-4 w-4 items-center justify-center" aria-hidden="true">
                  <span className="absolute h-4 w-4 rounded-full bg-accent-500/25" />
                  <span className="relative h-2 w-2 rounded-full bg-gradient-to-r from-accent-400 to-electric-400" />
                </span>
                <div className="glass-card glass-card-hover p-5">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-accent-300">
                    <Award size={11} /> Certification
                  </span>
                  <h3 className="mt-2.5 font-display text-base font-semibold text-white">{item.title}</h3>
                  <p className="mt-1 text-sm text-slate-500">{item.issuer} · {item.period}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="reveal glass-card relative flex flex-col justify-center overflow-hidden p-8">
            <div
              className="absolute inset-0 bg-gradient-to-br from-accent-500/10 via-transparent to-electric-500/10"
              aria-hidden="true"
            />
            <div className="relative">
              <p className="font-mono text-xs uppercase tracking-widest text-electric-300">Continuous learning</p>
              <p className="mt-4 leading-relaxed text-slate-300">
                My learning path combines structured coursework with hands-on practice in deep learning,
                backend development, data analysis, and practical AI/ML applications.
              </p>
              <div className="mt-6 grid grid-cols-3 gap-4">
                {[
                  { value: '1', label: 'Virtual Internship' },
                  { value: '5', label: 'Named Certificates' },
                  { value: 'AI/ML', label: 'Core Focus' },
                ].map((stat) => (
                  <div key={stat.label} className="rounded-xl border border-white/10 bg-night-900/60 p-4 text-center">
                    <p className="text-gradient font-display text-2xl font-bold">{stat.value}</p>
                    <p className="mt-1 text-[11px] leading-snug text-slate-500">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
