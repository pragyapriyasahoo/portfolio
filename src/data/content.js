/* ============================================================
   SITE CONTENT — single source of truth for all copy.
   Wording here is the approved concept; do not paraphrase.
   ============================================================ */

/* ---------------- identity ---------------- */

export const IDENTITY = {
  name: 'Pragya Priya Sahoo',
  nameLines: ['Pragya', 'Priya Sahoo'],
  nameDisplay: 'PRAGYA PRIYA SAHOO',
  role: 'AI / ML Engineer & Creative Technologist',
  roleDisplay: 'AI / ML ENGINEER & CREATIVE TECHNOLOGIST',
  navRole: 'AI / ML ENGINEER',
  portfolioLabel: 'Creative Portfolio',
  institution: 'PSIT Kanpur',
  institutionDisplay: 'PSIT KANPUR',
  department: 'Computer Science & Engineering',
  departmentDisplay: 'COMPUTER SCIENCE & ENGINEERING',
  statementLines: ['I build intelligent', 'experiences that', 'feel human.'],
  statementDisplay: [
    'I BUILD INTELLIGENT',
    'EXPERIENCES THAT',
    'FEEL HUMAN.',
  ],
  heroNote:
    'Computer Science student and AI/ML builder exploring Generative AI, NLP, RAG and human-centered intelligent systems.',
  scriptNote: 'Build something meaningful.',
  heroPortrait: '/images/pragya-hero.png',
  contactPortrait: '/images/pragya-mono.jpg',
}

/* ---------------- hero (editorial landing) ---------------- */

export const HERO = {
  role: 'AI / ML Engineer',
  disciplines: 'Generative AI • NLP • LLMs',
  folio: 'Selected works',
  titleLines: ['Pragya'],
  nameLabel: 'Pragya Priya',
  degree: 'B.Tech CSE • PSIT Kanpur',
  intro:
    'AI/ML and Generative AI developer building intelligent, human-centered digital experiences.',
  location: 'Based in Kanpur, India',
  period: 'B.Tech CSE • 2024 — Present',
  focusLines: ['LLMs / NLP / RAG', 'Conversational AI', 'Machine Learning'],
  primaryCta: 'View my projects',
  secondaryCta: 'Get in touch',
  scrollCue: 'Scroll / view work',
  portraitAlt: 'Portrait of Pragya Priya, AI / ML engineer',
}

/* ---------------- projects ---------------- */

/* Both builds were covered together in the regional press; the closing line
   of the achievement list explains this association. */
const MEDIA_RECOGNITION = {
  label: 'Media Recognition',
  subjects: 'Voka & VoxLens',
  outlets: ['Dainik Jagran', 'Hindustan', 'Amar Ujala'],
}

export const PROJECTS = [
  {
    id: 'voka',
    index: '01',
    name: 'Voka',
    category: 'AI Companion',
    titleLines: ['AI companion', 'for personalized', 'conversations'],
    stack: ['LLM', 'NLP', 'Python'],
    description:
      'An AI companion designed for natural, personalized conversations using LLM and NLP technologies with distinct character personas.',
    artwork: 'voka',
    recognition: MEDIA_RECOGNITION,
    // No case study exists yet. Add `caseStudy` to turn the CTA into a real
    // link; until then it stays a non-navigating element by design.
    caseStudy: null,
  },
  {
    id: 'nyay-ai',
    index: '02',
    name: 'Nyay AI',
    category: 'RAG Assistant',
    titleLines: ['Vernacular', 'legal-rights', 'RAG assistant'],
    stack: ['LangChain', 'ChromaDB', 'Python'],
    description:
      'A Hindi-language legal-rights assistant using Retrieval-Augmented Generation to help users understand consumer and tenant rights.',
    artwork: 'nyay',
    caseStudy: null,
  },
  {
    id: 'voxlens',
    index: '03',
    name: 'VoxLens',
    category: 'Accessibility',
    titleLines: ['AI-powered', 'smart glasses', 'for accessibility'],
    stack: ['Speech Recognition', 'NLP'],
    description:
      'A low-latency speech-to-text system designed to convert spoken words into visual captions for accessibility.',
    artwork: 'voxlens',
    recognition: MEDIA_RECOGNITION,
    caseStudy: null,
  },
]

export const PROJECTS_HEADING = {
  title: 'Selected Projects',
  meta: 'AI / ML • Generative AI • Human-centered technology',
}

/* ---------------- achievements ---------------- */

export const ACHIEVEMENTS = [
  {
    index: '01',
    title: 'CSE South Zone',
    subtitle: 'Participation',
  },
  {
    index: '02',
    title: 'CBSE South Zone',
    subtitle: 'Judo — Silver Medalist',
  },
  {
    index: '03',
    title: 'Nationals',
    subtitle: 'Judo — Bronze Medalist',
  },
  {
    index: '04',
    title: 'Protech 2K25',
    subtitle: 'Winner',
  },
  {
    index: '05',
    title: 'Tech Expo 2K25',
    subtitle: 'Winner',
  },
  {
    index: '06',
    title: 'Smart India Hackathon 2K25',
    subtitle: 'Waitlist',
  },
  {
    index: '07',
    title: 'Media Recognition',
    subtitle: 'Voka & VoxLens — Dainik Jagran · Hindustan · Amar Ujala',
  },
]

/* ---------------- technology ---------------- */

export const TECHNOLOGY_HEADING = {
  title: 'Technology / Tools',
  centre: 'Pragya',
}

export const TECH_LABELS = [
  'Python',
  'C',
  'C++',
  'SQL',
  'Generative AI',
  'RAG',
  'NLP',
  'Conversational AI',
  'LangChain',
  'ChromaDB',
  'Scikit-learn',
  'NumPy',
  'Pandas',
  'Git',
  'GitHub',
]

/* ---------------- patent ---------------- */

export const PATENT = {
  heading: 'Patent Publication',
  name: 'Voka',
  titleLines: ['Persistent memory &', 'adaptive AI interaction', 'architecture'],
  fieldLabel: 'Application',
  application: '202611024414',
}

/* ---------------- about ---------------- */

export const ABOUT = {
  headingLines: ['I build', 'technology', 'that feels', 'human.'],
  body:
    'Computer Science student and AI/ML builder focused on Generative AI, Retrieval-Augmented Generation, NLP and human-centered intelligent systems.',
  education: {
    degree: 'B.Tech — Computer Science & Engineering',
    institution: 'Pranveer Singh Institute of Technology',
    location: 'Kanpur',
    period: '2024 — Present',
    expected: 'Expected 2028',
    cgpa: 'CGPA 7.9 / 10.0',
  },
}

/* ---------------- contact ---------------- */

export const CONTACT = {
  headingLines: ["Let's build", 'something', 'intelligent.'],
  scriptNote: "Let's make it memorable.",
}
