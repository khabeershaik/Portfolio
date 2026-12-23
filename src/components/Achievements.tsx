import { Trophy, Zap, Github } from 'lucide-react';
import { useReveal } from '@/hooks/useReveal';
import { achievements, profile } from '@/data/portfolio';

const iconMap = {
  trophy: Trophy,
  zap: Zap,
  github: Github,
} as const;

export default function Achievements() {
  const ref = useReveal<HTMLElement>();

  return (
    <section id="achievements" ref={ref} className="relative py-24 sm:py-28">
      <div className="container-section">
        <div className="reveal mb-12 text-center">
          <p className="mb-2 font-mono text-sm text-electric-400">06. Achievements</p>
          <h2 className="section-title">Hackathons &amp; Highlights</h2>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {achievements.map((item, i) => {
            const Icon = iconMap[item.icon];
            return (
              <div
                key={item.title}
                className="reveal glass-card glass-card-hover p-6"
                style={{ transitionDelay: `${i * 70}ms` }}
              >
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-accent-500/25 to-electric-500/25 text-electric-300">
                  <Icon size={20} />
                </div>
                <h3 className="font-display text-lg font-semibold text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{item.description}</p>
              </div>
            );
          })}
        </div>

        <div className="reveal mt-8 text-center">
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
          >
            <Github size={16} /> See my work on GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
