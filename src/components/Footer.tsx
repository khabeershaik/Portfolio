import { Github, Linkedin, Mail, Heart } from 'lucide-react';
import { profile, navLinks } from '@/data/portfolio';

export default function Footer() {
  return (
    <footer className="relative border-t border-white/10 py-12">
      <div className="container-section">
        <div className="flex flex-col items-center gap-8 md:flex-row md:items-start md:justify-between">
          <div className="text-center md:text-left">
            <a href="#home" className="font-display text-lg font-bold text-white">
              <span className="text-gradient">{'<'}</span>KS<span className="text-gradient">{'/>'}</span>
            </a>
            <p className="mt-2 max-w-xs text-sm text-slate-500">
              AI &amp; ML student and Python developer building practical software.
            </p>
          </div>

          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap justify-center gap-x-5 gap-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-slate-500 transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="rounded-lg p-2 text-slate-500 transition-colors hover:text-white"
            >
              <Github size={18} />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="rounded-lg p-2 text-slate-500 transition-colors hover:text-white"
            >
              <Linkedin size={18} />
            </a>
            <a
              href={`mailto:${profile.email}`}
              aria-label="Send email"
              className="rounded-lg p-2 text-slate-500 transition-colors hover:text-white"
            >
              <Mail size={18} />
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center gap-2 border-t border-white/5 pt-6 text-center sm:flex-row sm:justify-between">
          <p className="text-xs text-slate-600">
            © {new Date().getFullYear()} {profile.name}. All rights reserved.
          </p>
          <p className="flex items-center gap-1.5 text-xs text-slate-600">
            Built with <Heart size={11} className="text-accent-400" fill="currentColor" /> using React &amp; Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}
