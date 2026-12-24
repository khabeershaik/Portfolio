import { ArrowRight, Download, Github, Linkedin, MapPin, ChevronDown } from 'lucide-react';
import HeroCanvas from '@/components/HeroCanvas';
import { profile } from '@/data/portfolio';

export default function Hero() {
  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden">
      {/* Animated background layers */}
      <div className="absolute inset-0 bg-gradient-to-b from-night-900 via-night-950 to-night-950" aria-hidden="true" />
      <div
        className="absolute -top-32 left-1/2 h-[480px] w-[720px] -translate-x-1/2 rounded-full bg-accent-500/20 blur-[140px]"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-0 right-[-10%] h-[380px] w-[420px] rounded-full bg-electric-500/15 blur-[130px] animate-float-slower"
        aria-hidden="true"
      />
      <div
        className="absolute left-[-8%] top-1/3 h-[300px] w-[300px] rounded-full bg-accent-400/10 blur-[110px] animate-float-slow"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 opacity-[0.15]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(148,163,184,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,0.12) 1px, transparent 1px)',
          backgroundSize: '56px 56px',
          maskImage: 'radial-gradient(ellipse 80% 60% at 50% 40%, black 30%, transparent 75%)',
          WebkitMaskImage: 'radial-gradient(ellipse 80% 60% at 50% 40%, black 30%, transparent 75%)',
        }}
        aria-hidden="true"
      />
      <HeroCanvas />

      <div className="container-section relative z-10 pt-24 pb-20">
        <div className="mx-auto max-w-3xl text-center">
          <p className="reveal is-visible mb-5 inline-flex items-center gap-2 rounded-full border border-accent-400/30 bg-accent-500/10 px-4 py-1.5 text-xs font-medium text-accent-300 sm:text-sm">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            Open to internships &amp; opportunities
          </p>

          <h1 className="reveal is-visible font-display text-5xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-6xl lg:text-7xl">
            Khabeer <span className="text-gradient">Shaik</span>
          </h1>

          <p className="reveal is-visible mt-5 font-mono text-sm text-electric-300 sm:text-base">
            {profile.role}
          </p>

          <p className="reveal is-visible mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg">
            {profile.intro}
          </p>

          <div className="reveal is-visible mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a href="#projects" className="btn-primary w-full sm:w-auto">
              View My Projects <ArrowRight size={16} />
            </a>
            <a
              href="/documents/Khabeer_Shaik_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary w-full sm:w-auto"
            >
              <Download size={16} /> Download Resume
            </a>
          </div>

          <div className="reveal is-visible mt-8 flex items-center justify-center gap-4">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="glass-card glass-card-hover rounded-xl p-3 text-slate-300 hover:text-white"
            >
              <Github size={20} />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="glass-card glass-card-hover rounded-xl p-3 text-slate-300 hover:text-white"
            >
              <Linkedin size={20} />
            </a>
            <span className="hidden items-center gap-1.5 text-sm text-slate-500 sm:inline-flex">
              <MapPin size={14} /> Chennai, India
            </span>
          </div>
        </div>
      </div>

      <a
        href="#about"
        aria-label="Scroll to About section"
        className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 animate-bounce text-slate-500 hover:text-white"
      >
        <ChevronDown size={26} />
      </a>
    </section>
  );
}
