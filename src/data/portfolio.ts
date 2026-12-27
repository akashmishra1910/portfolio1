/**
 * Single source of truth for Akash Mishra's portfolio.
 * Update details, links, images, and project data here and every section updates.
 */

export type Palette = { from: string; via: string; to: string; accent: string };

export const profile = {
  fullName: 'Akash Mishra',
  displayName: 'Akash Mishra',
  firstName: 'AKASH',
  seriesTag: 'THE SERIES',
  originalLabel: 'A MISHRA ORIGINAL',
  role: 'Software Developer & AI/ML Student',
  tagline: ['Full-Stack', 'AI / ML', 'Agentic AI'],
  intro:
    'Third-year B.Tech Computer Science (AI & ML) student seeking a Software Developer Intern role. Building user-facing web apps, multi-agent research tools, and applied machine learning systems with a focus on reliability and clean engineering.',
  location: 'Prayagraj, Uttar Pradesh',
  email: 'akashmishra1910@gmail.com',
  phone: '+91 93052 41015',
  links: {
    linkedin: 'https://linkedin.com/in/akashmishra19',
    github: 'https://github.com/akashmishra1910',
    speakmirror: 'https://www.speakmirror.in',
  },
  resumePdf: '/assets/Akash_Mishra_Resume.pdf',
  portrait: {
    src: '/assets/portrait-720.webp',
    srcSet: '/assets/portrait-420.webp 420w, /assets/portrait-720.webp 720w, /assets/portrait-1100.webp 1100w',
    alt: 'Black-and-white portrait of Akash Mishra',
  },
  campusPhoto: {
    src: '/assets/akash/mnnit-campus.jpg',
    alt: 'Akash Mishra at Motilal Nehru National Institute of Technology, Allahabad',
    caption: 'MNNIT Allahabad · AI/ML Summer Internship (May–June 2026)',
  },
  interests: ['Agentic AI', 'Scalable Web Systems', 'Applied Machine Learning'],
};

export const education = [
  {
    school: 'United College of Engineering and Research',
    place: 'Prayagraj',
    degree: 'B.Tech, Computer Science and Engineering (AI & ML)',
    period: '2024 – 2028',
    score: 'CGPA 8.0/10',
  },
  {
    school: "Saint John's Co-Ed School",
    place: 'Naini, Prayagraj',
    degree: 'Class XII – Intermediate',
    period: 'Intermediate',
    score: '8.0/10',
  },
];

export const experience = [
  {
    company: 'Innovation & Incubation Hub, MNNIT Foundation',
    role: 'AI/ML Intern',
    place: 'Prayagraj',
    period: '22 May 2026 – 22 June 2026',
    points: [
      'Developed an Employee Attrition Prediction System using Python, pandas, scikit-learn, SMOTE, and Streamlit.',
      'Contributed to an applied machine learning workflow covering data preparation, model evaluation, and deployment.',
    ],
  },
  {
    company: 'Project Parivartan',
    role: 'Mentor and Program Lead',
    place: 'Prayagraj',
    period: 'Present',
    points: [
      'Lead communication-skills mentoring sessions for students.',
      'Authored a nine-page program guide, mentor guides, and cohort kickoff and activity presentations.',
    ],
  },
];

export type Metric = { value: string; label: string };

export type Project = {
  id: string;
  title: string;
  year: string;
  genre: string;
  logline: string;
  stack: string[];
  build: string[];
  features: string[];
  metrics: Metric[];
  github?: string;
  live?: string;
  image?: string;
  palette: Palette;
  motif: 'agents' | 'voice' | 'metrics';
};

export const projects: Project[] = [
  {
    id: 'quorum',
    title: 'Quorum',
    year: '2026',
    genre: 'Agentic AI • Multi-Agent • NLP',
    logline: 'A four-agent research pipeline that turns any topic into a sourced report with an automated critic score.',
    stack: ['Python', 'LangChain', 'Groq API', 'Streamlit'],
    build: [
      'Built a four-agent pipeline (search, reader, writer, critic) that gathers sources, reads content, drafts a structured report, and evaluates quality automatically.',
      'Developed and publicly deployed a Streamlit interface with live agent progress tracking, report, feedback, and raw-research views, plus downloadable reports.',
    ],
    features: [
      'Search, reader, writer, and critic agent pipeline',
      'Live agent progress inside the web UI',
      'Separate report, feedback, and raw-research views',
      'One-click report download',
    ],
    metrics: [
      { value: '4', label: 'specialized AI agents' },
      { value: '3', label: 'inspection views' },
      { value: 'Auto', label: 'critic quality score' },
      { value: 'Live', label: 'Streamlit deployment' },
    ],
    // Add `live` and `github` URLs here once ready to publish.
    palette: { from: '#24070e', via: '#7a1228', to: '#0a070c', accent: '#ff3d5a' },
    motif: 'agents',
  },
  {
    id: 'speakmirror',
    title: 'SpeakMirror',
    year: '2026',
    genre: 'Full-Stack • WebRTC • Computer Vision',
    logline: 'A public-speaking practice platform featuring a guided five-stage workflow and mentor booking.',
    stack: ['Next.js', 'Supabase', 'PostgreSQL', 'MediaPipe'],
    build: [
      'Building a full-stack web application structured around a five-stage practice workflow: Warm-up, Freeform, Reading, Analyzing, and Results.',
      'Diagnosed and fixed five core engineering issues across MediaPipe delegate behavior, duplicate timers, render loops, MediaRecorder race conditions, and re-rendering.',
      'Designed the mentor-booking workflow and normalized PostgreSQL database schema on Supabase.',
    ],
    features: [
      'Five-stage guided speaking workflow',
      'In-browser video/audio capture with MediaPipe',
      'Mentor-booking workflow',
      'PostgreSQL schema hosted on Supabase',
    ],
    metrics: [
      { value: '5', label: 'practice stages' },
      { value: '5', label: 'complex bugs resolved' },
      { value: 'Live', label: 'custom domain' },
      { value: 'SQL', label: 'mentor booking schema' },
    ],
    live: 'https://www.speakmirror.in',
    palette: { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' },
    motif: 'voice',
  },
  {
    id: 'employee-attrition',
    title: 'Employee Attrition Prediction',
    year: '2026',
    genre: 'Machine Learning • Data Science',
    logline: 'An interactive Streamlit ML app built during the MNNIT Foundation internship to predict employee attrition.',
    stack: ['Python', 'pandas', 'scikit-learn', 'SMOTE', 'Streamlit'],
    build: [
      'Trained and compared Logistic Regression, Random Forest, and Decision Tree models on the IBM HR Analytics dataset (1,470 employee records, 35 features).',
      'Applied SMOTE to handle class imbalance and deployed an interactive Streamlit app reaching 78.7% recall on the attrition class.',
    ],
    features: [
      'Multi-model comparison (LR, RF, Decision Tree)',
      'SMOTE class-imbalance handling',
      'Interactive Streamlit prediction interface',
      'End-to-end data prep to deployment',
    ],
    metrics: [
      { value: '78.7%', label: 'attrition class recall' },
      { value: '1,470', label: 'employee records' },
      { value: '35', label: 'dataset features' },
      { value: '3', label: 'ML models compared' },
    ],
    // Add `live` and `github` URLs here once ready to publish.
    palette: { from: '#1a0e02', via: '#7d4406', to: '#0a0806', accent: '#ffb547' },
    motif: 'metrics',
  },
];

export type Achievement = {
  id: string;
  title: string;
  org: string;
  detail: string;
  laurel: string;
  link?: string;
  image?: string;
  imageTitle?: string;
};

export const achievements: Achievement[] = [
  {
    id: 'ieee-upcon-2026',
    title: 'Best Paper Award',
    org: 'IEEE UPCON 2026 · IIT Kanpur',
    detail:
      'Paper ID-159: "AI-ML Based Intelligent Dead Reckoning and 3D Map-Matching System for Seamless Navigation" (co-authored with S. Kesarwani, Suchitra & V.K. Dwivedi), Emerging Technologies track, 19–21 Dec 2026.',
    laurel: 'Best Paper',
    image: '/assets/akash/ieee-upcon-2026-award.jpg',
    imageTitle: 'IEEE UPCON 2026 Best Paper Award Certificate',
  },
  {
    id: 'mnnit-internship',
    title: 'AI/ML Intern',
    org: 'MNNIT Foundation (IIHMF)',
    detail: 'Completed the summer internship in Artificial Intelligence and Machine Learning at MNNIT Allahabad (22 May – 22 June 2026). Certificate Sr. No.: Intern/2026/AIML/155.',
    laurel: 'MNNIT Allahabad',
    image: '/assets/akash/mnnit-internship-cert.jpg',
    imageTitle: 'IIHMF MNNIT Foundation Internship Certificate',
  },
  {
    id: 'google-ambassador',
    title: 'Google Student Ambassador',
    org: 'UCER, Prayagraj',
    detail: 'Selected as campus ambassador to support student engagement around Google technologies and learning initiatives.',
    laurel: 'Campus Lead',
  },
  {
    id: 'project-parivartan',
    title: 'Mentor & Program Lead',
    org: 'Project Parivartan',
    detail: 'Leads communication-skills mentoring sessions and created a nine-page program guide, mentor guides, and kickoff decks.',
    laurel: 'Leadership',
  },
  {
    id: 'gssoc-opensource',
    title: 'Open Source',
    org: 'GSSoC & Hackathons',
    detail: 'Participated in GirlScript Summer of Code (GSSoC) along with other open-source and hackathon programs.',
    laurel: 'Contributor',
  },
];

export type Certification = {
  issuer: string;
  name: string;
  date?: string;
  credentialId?: string;
  link?: string;
  image?: string;
};

export const certifications: Certification[] = [
  {
    issuer: 'IEEE · IIT Kanpur',
    name: 'UPCON 2026 Best Paper Award (Paper ID-159)',
    date: 'Dec 2026',
    image: '/assets/akash/ieee-upcon-2026-award.jpg',
  },
  {
    issuer: 'Oracle University',
    name: 'Agentic AI Certified Foundations Associate',
    date: 'Dec 2026 – Dec 2028',
    credentialId: '334609540AAI26OFA',
    image: '/assets/akash/oracle-agentic-ai-cert.jpg',
  },
  {
    issuer: 'IIHMF · MNNIT',
    name: 'Summer Internship — AI & Machine Learning',
    date: 'May – Jun 2026',
    credentialId: 'Intern/2026/AIML/155',
    image: '/assets/akash/mnnit-internship-cert.jpg',
  },
  {
    issuer: 'IBM SkillsBuild',
    name: 'Machine Learning with Python',
  },
];

export type Skill = { name: string; mono: string; note?: string };
export type SkillCategory = { id: string; title: string; subtitle: string; skills: Skill[] };

export const skillCategories: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Languages',
    subtitle: 'Core programming languages',
    skills: [
      { name: 'Java', mono: 'Jv' },
      { name: 'Python', mono: 'Py' },
      { name: 'JavaScript', mono: 'Js' },
    ],
  },
  {
    id: 'web',
    title: 'Web Development',
    subtitle: 'Full-stack web & APIs',
    skills: [
      { name: 'Next.js', mono: 'Nx' },
      { name: 'React', mono: 'Re' },
      { name: 'Node.js', mono: 'No' },
      { name: 'Express.js', mono: 'Ex' },
      { name: 'Supabase', mono: 'Sb' },
      { name: 'REST APIs', mono: 'Ap' },
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    subtitle: 'Schema design & querying',
    skills: [
      { name: 'PostgreSQL', mono: 'Pg' },
      { name: 'SQL', mono: 'Sq' },
    ],
  },
  {
    id: 'frameworks',
    title: 'Libraries & AI',
    subtitle: 'ML, agents & computer vision',
    skills: [
      { name: 'LangChain', mono: 'Lc' },
      { name: 'MediaPipe', mono: 'Mp' },
      { name: 'scikit-learn', mono: 'Sk' },
      { name: 'pandas', mono: 'Pd' },
      { name: 'Streamlit', mono: 'St' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    subtitle: 'Shipping & model APIs',
    skills: [
      { name: 'Git', mono: 'Gi' },
      { name: 'GitHub', mono: 'Gh' },
      { name: 'Groq API', mono: 'Gq' },
    ],
  },
  {
    id: 'core',
    title: 'Core CS',
    subtitle: 'Problem-solving foundations',
    skills: [
      { name: 'Data Structures & Algorithms', mono: 'Ds' },
      { name: 'Big-O Analysis', mono: 'O' },
    ],
  },
];

export const skillEvidence: Record<string, string[]> = {
  Python: ['Quorum', 'Employee Attrition Prediction', 'IBM SkillsBuild'],
  LangChain: ['Quorum multi-agent pipeline'],
  'Groq API': ['Quorum'],
  Streamlit: ['Quorum', 'Employee Attrition Prediction'],
  'Next.js': ['SpeakMirror'],
  Supabase: ['SpeakMirror'],
  PostgreSQL: ['SpeakMirror mentor-booking schema'],
  MediaPipe: ['SpeakMirror'],
  pandas: ['Employee Attrition Prediction'],
  'scikit-learn': ['Employee Attrition Prediction'],
  GitHub: ['GSSoC & open-source projects'],
  'REST APIs': ['Full-stack web applications'],
};

export type Episode = {
  code: string;
  title: string;
  description: string;
  tags: string[];
  runtime: string;
  palette: Palette;
};

export type Season = {
  number: number;
  title: string;
  period: string;
  synopsis: string;
  episodes: Episode[];
};

const crimson: Palette = { from: '#24060b', via: '#6e0d1d', to: '#09070a', accent: '#ff3d5a' };
const amber: Palette = { from: '#1c1003', via: '#6b3c06', to: '#0a0806', accent: '#ffb547' };
const ocean: Palette = { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' };
const violet: Palette = { from: '#120822', via: '#3d1a6e', to: '#07060c', accent: '#b98bff' };
const jade: Palette = { from: '#03150f', via: '#0d5a40', to: '#050a08', accent: '#46e3a8' };

export const seasons: Season[] = [
  {
    number: 1,
    title: 'Early Chapters',
    period: 'Foundation',
    synopsis: "Building strong fundamentals at Saint John's Co-Ed School, Naini, Prayagraj.",
    episodes: [
      {
        code: 'S01 E01',
        title: 'The Foundation',
        description: "Completed Class XII (Intermediate) at Saint John's Co-Ed School, Naini, Prayagraj with 8.0/10.",
        tags: ['Class XII', '8.0/10'],
        runtime: 'Prayagraj',
        palette: amber,
      },
    ],
  },
  {
    number: 2,
    title: 'Enter: Engineering',
    period: '2024 – 2028',
    synopsis: 'B.Tech in Computer Science & Engineering (AI & ML) at United College of Engineering and Research, Prayagraj.',
    episodes: [
      {
        code: 'S02 E01',
        title: 'The Student Builder',
        description: 'Pursuing B.Tech in CSE (AI & ML) with a CGPA of 8.0/10 while focusing on DSA, full-stack systems, and applied ML.',
        tags: ['B.Tech', 'AI & ML', 'CGPA 8.0/10'],
        runtime: '2024 – 2028',
        palette: violet,
      },
      {
        code: 'S02 E02',
        title: 'Campus Ambassador',
        description: 'Selected as Google Student Ambassador at UCER to support student engagement around Google technologies.',
        tags: ['Google', 'Community', 'Leadership'],
        runtime: 'UCER',
        palette: ocean,
      },
      {
        code: 'S02 E03',
        title: 'Mentoring & Open Source',
        description: 'Program Lead at Project Parivartan (nine-page guide & mentoring sessions) and participant in GSSoC and hackathons.',
        tags: ['Project Parivartan', 'GSSoC'],
        runtime: 'Present',
        palette: jade,
      },
    ],
  },
  {
    number: 3,
    title: 'Shipping & Research',
    period: '2026',
    synopsis: 'An AI/ML internship at MNNIT Foundation, three deployed projects, Oracle Agentic AI certification, and a Best Paper Award at IIT Kanpur.',
    episodes: [
      {
        code: 'S03 E01',
        title: 'The MNNIT Internship',
        description: 'AI/ML Summer Intern at Innovation & Incubation Hub, MNNIT Foundation — built and deployed the Employee Attrition Prediction System (78.7% recall).',
        tags: ['MNNIT Allahabad', 'SMOTE', 'Streamlit'],
        runtime: 'May – Jun 2026',
        palette: amber,
      },
      {
        code: 'S03 E02',
        title: 'Quorum & SpeakMirror',
        description: 'Shipped Quorum (four-agent LangChain + Groq research app) and built SpeakMirror (five-stage public-speaking platform at speakmirror.in).',
        tags: ['LangChain', 'Next.js', 'MediaPipe'],
        runtime: '2026',
        palette: ocean,
      },
      {
        code: 'S03 E03',
        title: 'Best Paper at IIT Kanpur',
        description: 'Won the Best Paper Award at the 13th IEEE UPCON 2026 (Paper ID-159, Emerging Technologies) for AI-ML dead reckoning & 3D map-matching.',
        tags: ['IEEE UPCON 2026', 'IIT Kanpur', 'Best Paper'],
        runtime: '19–21 Dec 2026',
        palette: crimson,
      },
      {
        code: 'S03 E04',
        title: 'Agentic AI Certified',
        description: 'Earned the Oracle Certified Foundations Associate credential in Agentic AI (valid through December 2028).',
        tags: ['Oracle', 'Agentic AI'],
        runtime: '25 Dec 2026',
        palette: violet,
      },
    ],
  },
  {
    number: 4,
    title: "What's Next",
    period: 'Now streaming',
    synopsis: 'Seeking a Software Developer Intern role to build reliable, scalable software and AI-powered systems.',
    episodes: [
      {
        code: 'S04 E01',
        title: 'The Next Role',
        description: 'Open to Software Developer Internship opportunities spanning full-stack web engineering, APIs, databases, and applied AI.',
        tags: ['SDE Intern', 'Full-Stack', 'Agentic AI'],
        runtime: 'Open now',
        palette: crimson,
      },
    ],
  },
];

export type TopPick = { label: string; title: string; detail: string; palette: Palette };

export const topPicks: TopPick[] = [
  { label: 'Research honor', title: 'Best Paper', detail: 'IEEE UPCON 2026 · IIT Kanpur', palette: crimson },
  { label: 'Agentic AI', title: 'Quorum', detail: '4-agent LangChain & Groq pipeline', palette: ocean },
  { label: 'Live platform', title: 'SpeakMirror', detail: 'www.speakmirror.in', palette: violet },
  { label: 'Internship', title: 'MNNIT Foundation', detail: 'AI/ML Intern · May–Jun 2026', palette: amber },
  { label: 'Certification', title: 'Oracle Agentic AI', detail: 'Certified Foundations Associate', palette: crimson },
  { label: 'ML Metric', title: '78.7% Recall', detail: 'Employee Attrition with SMOTE', palette: jade },
  { label: 'Leadership', title: 'Google Ambassador', detail: 'United College of Engg. & Research', palette: ocean },
  { label: 'Mentorship', title: 'Project Parivartan', detail: 'Mentor & Program Lead', palette: amber },
  { label: 'Open Source', title: 'GSSoC', detail: 'Open-source & hackathons', palette: jade },
  { label: 'Also certified', title: 'IBM SkillsBuild', detail: 'Machine Learning with Python', palette: violet },
];

export type IntroSlide = { kicker: string; title: string; lines: string[]; chips?: string[] };

export const introSlides: IntroSlide[] = [
  {
    kicker: 'Education',
    title: 'B.Tech · AI & ML',
    lines: ['United College of Engineering and Research, Prayagraj', '2024 – 2028'],
    chips: ['CGPA 8.0/10'],
  },
  {
    kicker: 'Stack',
    title: 'Code & AI.',
    lines: ['Java, Python, JavaScript · Next.js, React, Node.js', 'PostgreSQL, Supabase, LangChain, MediaPipe, Groq'],
    chips: ['Next.js', 'Python', 'PostgreSQL', 'LangChain', 'MediaPipe'],
  },
  {
    kicker: 'Experience',
    title: 'MNNIT Foundation',
    lines: ['AI/ML Summer Intern · 22 May – 22 June 2026', 'Built Employee Attrition Prediction System (78.7% recall)'],
  },
  {
    kicker: 'Originals',
    title: 'Three Projects',
    lines: ['Quorum — 4-agent research report pipeline', 'SpeakMirror — public-speaking platform (speakmirror.in)', 'Employee Attrition — ML workflow on 1,470 records'],
  },
  {
    kicker: 'Recognition',
    title: 'Best Paper Award',
    lines: ['IEEE UPCON 2026 · IIT Kanpur · Paper ID-159', 'Intelligent Dead Reckoning & 3D Map-Matching'],
  },
  {
    kicker: 'Certified',
    title: 'Agentic AI & ML',
    lines: ['Oracle Certified Foundations Associate — Agentic AI', 'IBM SkillsBuild — Machine Learning with Python'],
  },
  {
    kicker: 'Now',
    title: 'Open to Intern',
    lines: ['Software Developer Intern · Reliable & scalable software'],
  },
];

export type ProfileId = 'akash' | 'recruiter' | 'developer' | 'creative';
export type SectionId = 'about' | 'journey' | 'originals' | 'picks' | 'skills' | 'moments' | 'story';

export const viewerProfiles: {
  id: ProfileId;
  name: string;
  blurb: string;
  color: string;
  order: SectionId[];
}[] = [
  {
    id: 'akash',
    name: 'Akash',
    blurb: 'The full series, in order',
    color: '#e5132b',
    order: ['about', 'journey', 'originals', 'picks', 'skills', 'moments', 'story'],
  },
  {
    id: 'recruiter',
    name: 'Recruiter',
    blurb: 'Resume, awards & skills first',
    color: '#4cc9ff',
    order: ['story', 'moments', 'skills', 'originals', 'about', 'journey', 'picks'],
  },
  {
    id: 'developer',
    name: 'Developer',
    blurb: 'Projects, stack & GitHub first',
    color: '#46e3a8',
    order: ['originals', 'skills', 'journey', 'moments', 'about', 'picks', 'story'],
  },
  {
    id: 'creative',
    name: 'Creative',
    blurb: 'The story arc & highlights first',
    color: '#ffb547',
    order: ['journey', 'picks', 'originals', 'moments', 'about', 'skills', 'story'],
  },
];

export const sectionMeta: Record<SectionId, { nav: string; card: string; meta: string; palette: Palette }> = {
  about: { nav: 'About', card: 'About Me', meta: 'The Pilot • Education & experience', palette: violet },
  journey: { nav: 'Journey', card: 'My Journey', meta: `${seasons.length} Seasons • ${seasons.reduce((n, s) => n + s.episodes.length, 0)} Episodes`, palette: amber },
  originals: { nav: 'Originals', card: 'My Projects', meta: `${projects.length} Originals • 2026`, palette: crimson },
  picks: { nav: 'Top Picks', card: 'Top Picks', meta: 'Top 10 highlights', palette: jade },
  skills: { nav: 'Skills', card: 'My Skills', meta: `${skillCategories.length} Categories`, palette: ocean },
  moments: { nav: 'Moments', card: 'Awards & Certs', meta: `${achievements.length} Moments • ${certifications.length} Credentials`, palette: crimson },
  story: { nav: 'Resume', card: 'The Full Story', meta: 'Resume • View & download', palette: violet },
};
