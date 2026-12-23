import { GraduationCap, MapPin } from 'lucide-react';
import { useReveal } from '@/hooks/useReveal';
import { education } from '@/data/portfolio';

export default function Education() {
  const ref = useReveal<HTMLElement>();

  return (
    <section id="education" ref={ref} className="relative py-24 sm:py-28">
      <div className="container-section">
        <div className="reveal mb-12 text-center">
          <p className="mb-2 font-mono text-sm text-electric-400">04. Education</p>
          <h2 className="section-title">Academic Background</h2>
        </div>

        <div className="grid gap-5 lg:grid-cols-3">
          {education.map((item, index) => (
            <article
              key={`${item.school}-${item.period}`}
              className={`reveal glass-card glass-card-hover p-6 ${index === 0 ? 'lg:col-span-3' : ''}`}
              style={{ transitionDelay: `${index * 70}ms` }}
            >
              <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-accent-500 to-electric-500 shadow-lg shadow-accent-500/30">
                  <GraduationCap size={26} className="text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="font-display text-lg font-semibold text-white">{item.degree}</h3>
                  <p className="mt-1 text-slate-400">{item.school}</p>
                  <p className="mt-1 flex items-center gap-1.5 text-sm text-slate-500">
                    <MapPin size={13} /> {item.location} · {item.period}
                  </p>
                </div>
                <div className="text-center sm:text-right">
                  <p className="font-mono text-xs uppercase tracking-widest text-slate-500">CGPA</p>
                  <p className="text-gradient font-display text-3xl font-bold">{item.cgpa}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
