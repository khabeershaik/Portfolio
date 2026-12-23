# Project memory

## Product intent & audience

- Single-page personal developer portfolio for Khabeer Shaik — 3rd-year B.Tech CSE (AI & ML) student at SRM Institute of Science and Technology, Chennai.
- Primary audience: recruiters and hiring managers; prioritize readability, strong project presentation, professional (not student-template) look.
- Sections: Hero, About, Skills, Projects (flagship AI Resume & Job Description ATS Matcher), Education, Internships/Certifications timeline, Achievements, Contact, Footer.
- No backend or authentication; all links/buttons functional. Do not invent achievements, metrics, project URLs, or certificate names.

## Brand personality & voice

- Professional, minimal, premium; confident but student-appropriate.
- Copy emphasizes practical software building, AI exploration, continuous learning.
- Recruiter-friendly tone; concise feature descriptions per project.

## Visual design & UX direction

- Dark theme: black/navy backgrounds with subtle purple and electric-blue gradients (gradient glow text/orbs).
- Glassmorphism cards with subtle hover effects; animated backgrounds (particle-network canvas reacting to mouse in Hero).
- Premium typography, clean spacing, smooth scrolling and elegant section animations.
- Iconography via lucide-react; glowing vertical timeline for internships/certifications; wide "flagship" card treatment for the top project.
- Fully responsive (desktop/tablet/mobile); accessible navigation; SEO-friendly metadata.

## Decisions, constraints & rationale

- Framework: vite-react with Tailwind CSS, hooks, `@/` path alias (see `.bolt/prompt` for standing global instructions).
- Component-based architecture with a shared data module so content is centralized and editable.
- **Download Resume serves the user's original PDF directly from `/documents/Khabeer_Shaik_Resume.pdf` via a same-origin download link with that filename. The prior client-side PDF generator (lazy-loaded resume-drawing code) was fully removed at the user's explicit request — never generate, rewrite, or modify the resume content.**
- The PDF file was not present in the project filesystem when wired; the deployment must include it at that exact path for the download to work.
- Design, hero, animations, and other components were intentionally untouched in this change.
- Contact includes clickable email (khabeershaik06@gmail.com) with copy-to-clipboard plus social icons.
- Internship: EduSkills AI-ML Virtual Internship, April–June 2026.

## Open questions & assumptions

- Needs verification that `/documents/Khabeer_Shaik_Resume.pdf` is actually deployed; until then the download button may 404.
- Per-project GitHub repo URLs were not provided; project links use the profile URL (https://github.com/khabeershaik) as a placeholder.
- Live demo links for the anomaly analyzer and restaurant system were not provided (none shown).
- Assumed single-page scroll layout with anchored nav sections; navbar behavior on mobile verified only via build.