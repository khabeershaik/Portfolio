import { useState } from 'react';
import { Mail, Github, Linkedin, Send, Copy, Check, Phone } from 'lucide-react';
import { useReveal } from '@/hooks/useReveal';
import { profile } from '@/data/portfolio';

export default function Contact() {
  const ref = useReveal<HTMLElement>();
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" ref={ref} className="relative py-24 sm:py-28">
      <div
        className="absolute bottom-0 left-1/2 h-[360px] w-[640px] -translate-x-1/2 rounded-full bg-accent-500/10 blur-[130px]"
        aria-hidden="true"
      />
      <div className="container-section relative">
        <div className="reveal mb-12 text-center">
          <p className="mb-2 font-mono text-sm text-electric-400">07. Contact</p>
          <h2 className="section-title">Get In Touch</h2>
          <p className="mx-auto mt-3 max-w-xl text-slate-400">
            I'm open to internships, collaborations, and opportunities where I can contribute and grow.
            My inbox is always open.
          </p>
        </div>

        <div className="reveal glass-card mx-auto max-w-2xl p-8 sm:p-10">
          <div className="flex flex-col items-center gap-6">
            <a
              href={`mailto:${profile.email}`}
              className="group flex w-full flex-col items-center gap-3 rounded-xl border border-white/10 bg-night-900/60 p-6 text-center transition-all duration-300 hover:border-electric-400/40 hover:bg-night-800/60"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-accent-500 to-electric-500 shadow-lg shadow-accent-500/30">
                <Mail size={22} className="text-white" />
              </div>
              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-slate-500">Email me at</p>
                <p className="mt-1 font-medium text-white transition-colors group-hover:text-electric-300">
                  {profile.email}
                </p>
              </div>
            </a>

            <button
              type="button"
              onClick={copyEmail}
              className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-slate-300 transition-colors hover:border-accent-400/40 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-400"
            >
              {copied ? <Check size={15} className="text-emerald-400" /> : <Copy size={15} />}
              {copied ? 'Copied!' : 'Copy email address'}
            </button>

            <div className="grid w-full gap-4 sm:grid-cols-3">
              <a
                href={`tel:${profile.phone}`}
                className="glass-card glass-card-hover flex items-center justify-center gap-2 p-4 text-sm text-slate-300 hover:text-white"
              >
                <Phone size={18} /> Phone
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-card glass-card-hover flex items-center justify-center gap-2 p-4 text-sm text-slate-300 hover:text-white"
              >
                <Github size={18} /> GitHub
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-card glass-card-hover flex items-center justify-center gap-2 p-4 text-sm text-slate-300 hover:text-white"
              >
                <Linkedin size={18} /> LinkedIn
              </a>
            </div>

            <a href={`mailto:${profile.email}`} className="btn-primary w-full sm:w-auto">
              <Send size={16} /> Say Hello
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
