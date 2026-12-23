export const profile = {
  name: 'Khabeer Shaik',
  role: 'AI & ML Student | Aspiring Software Developer | Python Developer',
  intro:
    'Computer Science and Engineering undergraduate specializing in AI & ML with a strong foundation in object-oriented programming, data structures, and algorithms. Experienced in building backend services and REST APIs using Python, FastAPI, and SQL, supported by hands-on development of full-stack and desktop software projects.',
  about: [
    "I'm a Computer Science and Engineering undergraduate specializing in AI & ML at SRM University, Kattankulathur, with a CGPA of 8.66.",
    'I have a strong foundation in object-oriented programming, data structures, algorithms, and software engineering fundamentals.',
    'My hands-on work spans backend services, REST APIs, data analysis, machine learning workflows, full-stack applications, and desktop software projects.',
  ],
  cgpa: '8.66',
  email: 'khabeershaik06@gmail.com',
  phone: '+91-7995542995',
  github: 'https://github.com/khabeershaik',
  linkedin: 'https://www.linkedin.com/in/khabeer-shaik-1757b4349/',
};

export const skillCategories = [
  {
    title: 'Programming Languages',
    icon: 'code' as const,
    skills: ['Python', 'SQL', 'C'],
  },
  {
    title: 'Data Science',
    icon: 'chart' as const,
    skills: ['Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'Data Cleaning', 'EDA', 'Feature Engineering'],
  },
  {
    title: 'Machine Learning',
    icon: 'chart' as const,
    skills: ['Scikit-learn', 'Classification', 'Regression', 'Data Preprocessing', 'Clustering'],
  },
  {
    title: 'Web Development',
    icon: 'globe' as const,
    skills: ['HTML', 'CSS', 'JavaScript', 'REST APIs'],
  },
  {
    title: 'Databases',
    icon: 'database' as const,
    skills: ['Firebase', 'Supabase', 'MySQL'],
  },
  {
    title: 'Tools & Platforms',
    icon: 'wrench' as const,
    skills: ['Git', 'GitHub', 'Jupyter Notebook', 'Google Colab', 'VS Code', 'Microsoft Copilot Studio'],
  },
  {
    title: 'CS Fundamentals',
    icon: 'code' as const,
    skills: ['DSA', 'OS', 'DBMS', 'CN'],
  },
  {
    title: 'Soft Skills',
    icon: 'wrench' as const,
    skills: ['Analytical Thinking', 'Communication', 'Leadership', 'Problem Solving'],
  },
];

export const projects = [
  {
    title: 'Smart Log & CSV Anomaly Analyzer',
    tagline: 'Structured-data anomaly detection',
    description:
      'Engineered a FastAPI REST API for efficient log and CSV parsing, enabling automated anomaly and outlier detection using Pandas. Designed an interactive HTML, CSS, and JavaScript dashboard to inspect and visualize flagged anomaly records in real time.',
    tech: ['Python', 'FastAPI', 'Pandas', 'HTML', 'CSS', 'JavaScript'],
    live: null,
    github: 'https://github.com/khabeershaik',
    featured: false,
  },
  {
    title: 'Japanese Restaurant Management System',
    tagline: 'Desktop management application',
    description:
      'Developed a desktop restaurant management application for table reservation, order processing, inventory tracking, and billing. Architected reliable database interactions with DAO design patterns and integrated dynamic order status management with real-time table tracking.',
    tech: ['Java', 'JavaFX', 'SQL'],
    live: null,
    github: 'https://github.com/khabeershaik',
    featured: false,
  },
  {
    title: 'AI Resume & Job Description ATS Matcher',
    tagline: 'AI-powered resume and job matching',
    description:
      'Engineered a full-stack ATS Resume-JD Compatibility Matcher using Python, FastAPI, and Google Gemini API to evaluate PDF resumes against target job descriptions, compute skill-gap scores, and generate tailored bullet rewrites. Built a responsive split-pane dashboard with score visualization, matched and missing skill tagging, one-click bullet copying, and Markdown report export.',
    tech: ['Python', 'FastAPI', 'Gemini API', 'Pydantic', 'Tailwind CSS'],
    live: 'https://ai-resume-ats-matcher-pi.vercel.app/',
    github: 'https://github.com/khabeershaik',
    featured: true,
  },
];

export const education = [
  {
    degree: 'Bachelor of Technology – Computer Science and Engineering (AI/ML)',
    school: 'SRM University',
    location: 'Kattankulathur, Tamil Nadu',
    cgpa: '8.66',
    period: 'Aug 2024 – Present',
  },
  {
    degree: 'Senior Secondary',
    school: 'Narayana Junior College',
    location: 'Nellore, Andhra Pradesh',
    cgpa: '8.93',
    period: 'Apr 2022 – Mar 2024',
  },
  {
    degree: 'Schooling',
    school: 'Ratnam High School',
    location: 'Nellore, Andhra Pradesh',
    cgpa: '9.52',
    period: 'Apr 2021 – Mar 2022',
  },
];

export const internship = {
  title: 'EduSkills – AI-ML Virtual Internship',
  role: 'AI-ML Virtual Intern',
  issuer: 'EduSkills',
  period: 'Apr 2026 – Jun 2026',
  bullets: [
    'Successfully completed an 8-week virtual internship focused on Artificial Intelligence and Machine Learning.',
    'Gained hands-on exposure to TensorFlow, neural networks, and deep learning applications.',
    'Explored object detection and image classification techniques.',
    'Developed foundational knowledge of deep learning workflows and practical AI/ML applications.',
  ],
};

export const certifications = [
  {
    title: 'NPTEL – Programming in Java (Elite)',
    issuer: 'NPTEL',
    period: 'Jul–Oct 2025',
    kind: 'certification' as const,
  },
  {
    title: 'NPTEL – Fundamentals of Object-Oriented Programming (Elite)',
    issuer: 'NPTEL',
    period: 'Jan–Apr 2025',
    kind: 'certification' as const,
  },
  {
    title: 'NPTEL – Database Management Systems',
    issuer: 'NPTEL',
    period: 'Jan–Mar 2026',
    kind: 'certification' as const,
  },
  {
    title: 'Build Your Own Responsive Website',
    issuer: 'NxtWave',
    period: 'Dec 2025',
    kind: 'certification' as const,
  },
  {
    title: 'Build Your Own Static Website',
    issuer: 'NxtWave',
    period: 'Dec 2025',
    kind: 'certification' as const,
  },
];

export const achievements = [
  {
    title: 'Hybrid Hack – Aarush ’26',
    description: 'Participated in Hybrid Hack, a national-level techno-management fest.',
    period: 'Aug 2026',
    icon: 'trophy' as const,
  },
  {
    title: 'Ossome Hacks 3.0',
    description: 'Participated in the Idea Submission Round of Ossome Hacks 3.0, powered by ArmorIQ and organized by SRM Institute of Science and Technology.',
    period: 'Jul 2026',
    icon: 'zap' as const,
  },
];

export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Experience', href: '#experience' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Contact', href: '#contact' },
];
