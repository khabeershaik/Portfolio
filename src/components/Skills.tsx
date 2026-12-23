import { Code2, BarChart3, Globe, Database, Wrench } from 'lucide-react';
import { useReveal } from '@/hooks/useReveal';
import { skillCategories } from '@/data/portfolio';

const iconMap = {
  code: Code2,
  chart: BarChart3,
  globe: Globe,
  database: Database,
  wrench: Wrench,
} as const;

export default function Skills() {
  const ref = useReveal<HTMLElement>();

  return (
    <section id="skills" ref={ref} className="relative py-24 sm:py-28">
      <div
        className="absolute left-1/2 top-0 h-[300px] w-[600px] -translate-x-1/2 rounded-full bg-accent-500/[0.07] blur-[120px]"
        aria-hidden="true"
      />
      <div className="container-section relative">
        <div className="reveal mb-12 text-center">
          <p className="mb-2 font-mono text-sm text-electric-400">02. Skills</p>
          <h2 className="section-title">Technical Skills</h2>
          <p className="mt-3 text-slate-400">Tools and technologies I work with.</p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((cat, i) => {
            const Icon = iconMap[cat.icon];
            return (
              <div
                key={cat.title}
                className={`reveal glass-card glass-card-hover p-6 ${i === 0 ? 'sm:col-span-2 lg:col-span-1' : ''}`}
                style={{ transitionDelay: `${i * 60}ms` }}
              >
                <div className="mb-4 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-accent-500/25 to-electric-500/25 text-accent-300">
                    <Icon size={20} />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-white">{cat.title}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {cat.skills.map((skill) => (
                    <span key={skill} className="tech-badge">{skill}</span>
                  ))}
                </div>
              </div>
            );
          })}

          <div className="reveal glass-card relative overflow-hidden p-6" style={{ transitionDelay: '300ms' }}>
            <div
              className="absolute inset-0 bg-gradient-to-br from-accent-500/15 via-transparent to-electric-500/15"
              aria-hidden="true"
            />
            <div className="relative">
              <p className="font-mono text-xs uppercase tracking-widest text-electric-300">Currently exploring</p>
              <p className="mt-3 leading-relaxed text-slate-300">
                Deepening my knowledge of machine learning workflows and building end-to-end AI applications.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
