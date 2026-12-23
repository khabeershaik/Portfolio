import { GraduationCap, Sparkles, Target } from 'lucide-react';
import { useReveal } from '@/hooks/useReveal';
import { profile } from '@/data/portfolio';

export default function About() {
  const ref = useReveal<HTMLElement>();

  return (
    <section id="about" ref={ref} className="relative py-24 sm:py-28">
      <div className="container-section">
        <div className="reveal mb-12 text-center">
          <p className="mb-2 font-mono text-sm text-electric-400">01. About</p>
          <h2 className="section-title">About Me</h2>
        </div>

        <div className="grid items-center gap-10 lg:grid-cols-[1fr_auto]">
          <div className="reveal space-y-5">
            {profile.about.map((para) => (
              <p key={para.slice(0, 24)} className="leading-relaxed text-slate-400 sm:text-lg">
                {para}
              </p>
            ))}

            <div className="flex flex-wrap gap-2 pt-2">
              {['Artificial Intelligence', 'Machine Learning', 'Python Development', 'Data Analytics', 'Software Engineering'].map((tag) => (
                <span key={tag} className="tech-badge">{tag}</span>
              ))}
            </div>
          </div>

          <div className="reveal glass-card glass-card-hover w-full max-w-xs justify-self-center p-8 text-center lg:justify-self-end">
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-accent-500 to-electric-500 shadow-lg shadow-accent-500/30">
              <GraduationCap size={30} className="text-white" />
            </div>
            <p className="font-mono text-xs uppercase tracking-widest text-slate-500">Current CGPA</p>
            <p className="text-gradient mt-1 font-display text-5xl font-extrabold">{profile.cgpa}</p>
            <p className="mt-3 flex items-center justify-center gap-1.5 text-sm text-slate-400">
              <Target size={14} className="text-electric-400" /> B.Tech CSE (AI &amp; ML)
            </p>
            <p className="mt-1 flex items-center justify-center gap-1.5 text-sm text-slate-500">
              <Sparkles size={14} className="text-accent-300" /> SRM Institute of Science &amp; Technology
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
